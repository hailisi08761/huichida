import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  AccountProfileId,
  BankInfo,
  IncotermType,
  PaymentPlanType,
  PiLanguage,
  ProductItem,
  ProformaInvoiceData,
  QuotationDocAction,
  QuotationRecord,
  SellerInfo,
  ShipmentModeKey,
} from '../types/pi';

const LOCAL_HISTORY_KEY = 'huichida_quote_history_v1';
const COLLECTION_NAME = 'quotations';

function clampStr(val: unknown, maxLen: number, fallback = ''): string {
  const s = typeof val === 'string' ? val : val == null ? fallback : String(val);
  return s.slice(0, maxLen);
}

function clampNum(val: unknown, min: number, max: number, fallback = 0): number {
  const n = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function generateRecordId(): string {
  const rand = Math.random().toString(36).slice(2, 8).replace(/[^a-zA-Z0-9]/g, '0');
  return `qt_${Date.now()}_${rand || '001'}`;
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 128);
  return cleaned || generateRecordId();
}

const VALID_LANGS: PiLanguage[] = ['en', 'fr', 'es'];
const VALID_ACCOUNTS: AccountProfileId[] = ['zhixun', 'zhituoda', 'yitong'];
const VALID_INCOTERMS: IncotermType[] = ['FOB', 'CIF', 'CFR', 'EXW', 'DAP'];
const VALID_MODES: ShipmentModeKey[] = ['sea', 'land', 'rail', 'air', 'multimodal'];
const VALID_PLANS: PaymentPlanType[] = ['full_100', 'deposit_30_70', 'custom_split'];

function buildSanitizedPayload(params: {
  piData: ProformaInvoiceData;
  seller: SellerInfo;
  bank: BankInfo;
  docAction: QuotationDocAction;
  previousExportedDocs?: ('pi' | 'sc')[];
}) {
  const { piData, seller, bank, docAction, previousExportedDocs = [] } = params;

  const language: PiLanguage = VALID_LANGS.includes(piData.language) ? piData.language : 'en';
  const accountId: AccountProfileId = VALID_ACCOUNTS.includes(piData.accountId)
    ? piData.accountId
    : 'zhixun';

  const sanitizedProducts: ProductItem[] = (piData.products || []).slice(0, 20).map((item, idx) => ({
    id: clampStr(item.id || `item_${idx + 1}`, 100, `item_${idx + 1}`) || `item_${idx + 1}`,
    model: clampStr(item.model, 160),
    description: clampStr(item.description, 600),
    quantity: clampNum(item.quantity, 0, 100000, 0),
    unitPrice: clampNum(item.unitPrice, 0, 100000000, 0),
  }));

  if (sanitizedProducts.length === 0) {
    sanitizedProducts.push({
      id: `item_${Date.now()}`,
      model: '',
      description: '',
      quantity: 1,
      unitPrice: 0,
    });
  }

  const totalAmount = sanitizedProducts.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const totalQuantity = sanitizedProducts.reduce((sum, item) => sum + item.quantity, 0);

  const exportedSet = new Set<'pi' | 'sc'>(previousExportedDocs);
  if (docAction === 'pi') exportedSet.add('pi');
  if (docAction === 'sc') exportedSet.add('sc');
  if (docAction === 'both') {
    exportedSet.add('pi');
    exportedSet.add('sc');
  }
  const exportedDocs = Array.from(exportedSet).slice(0, 2);

  const shippingTerms: IncotermType = VALID_INCOTERMS.includes(piData.shipping?.shippingTerms)
    ? piData.shipping.shippingTerms
    : 'FOB';
  const modeKey: ShipmentModeKey = VALID_MODES.includes(piData.shipping?.modeKey)
    ? piData.shipping.modeKey
    : 'sea';
  const paymentPlan: PaymentPlanType = VALID_PLANS.includes(piData.shipping?.paymentPlan)
    ? piData.shipping.paymentPlan
    : 'full_100';

  const partialShipment: 'ALLOWED' | 'NOT ALLOWED' =
    piData.shipping?.partialShipment === 'NOT ALLOWED' ? 'NOT ALLOWED' : 'ALLOWED';
  const transshipment: 'ALLOWED' | 'NOT ALLOWED' =
    piData.shipping?.transshipment === 'NOT ALLOWED' ? 'NOT ALLOWED' : 'ALLOWED';

  return {
    piNumber: clampStr(piData.piNumber.trim() || 'HYZY-YT-DRAFT', 80, 'HYZY-YT-DRAFT'),
    date: clampStr(piData.date.trim() || new Date().toISOString().slice(0, 10), 40),
    language,
    accountId,
    buyer: {
      name: clampStr(piData.buyer?.name, 200),
      address: clampStr(piData.buyer?.address, 600),
      tel: clampStr(piData.buyer?.tel, 80),
    },
    products: sanitizedProducts,
    shipping: {
      originPort: clampStr(piData.shipping?.originPort, 200),
      destinationPort: clampStr(piData.shipping?.destinationPort, 200),
      shippingTerms,
      transportationInsurance: clampStr(piData.shipping?.transportationInsurance, 300),
      transportRoute: clampStr(piData.shipping?.transportRoute, 400),
      modeKey,
      modeOfShipment: clampStr(piData.shipping?.modeOfShipment, 200),
      timeOfShipment: clampStr(piData.shipping?.timeOfShipment, 600),
      partialShipment,
      transshipment,
      piValidityDays: Math.round(clampNum(piData.shipping?.piValidityDays, 1, 365, 5)),
      paymentPlan,
      paymentPercent: Math.round(clampNum(piData.shipping?.paymentPercent, 1, 100, 100)),
      paymentMethod: clampStr(piData.shipping?.paymentMethod, 80, 'T/T'),
      paymentDaysText: clampStr(piData.shipping?.paymentDaysText, 120, 'two calendar days'),
    },
    autoMatchShipping: Boolean(piData.autoMatchShipping),
    showSeal: Boolean(piData.showSeal),
    totalAmount: clampNum(Number(totalAmount.toFixed(2)), 0, 10000000000, 0),
    totalQuantity: clampNum(totalQuantity, 0, 1000000, 0),
    exportedDocs,
    lastDocType: docAction,
    sellerName: clampStr(bank.beneficiaryName?.trim() || seller.name, 200),
    bankAccountNumber: clampStr(bank.beneficiaryAccountNumber, 80),
  };
}

function timestampToMs(ts: unknown, fallback: number): number {
  if (ts instanceof Timestamp) return ts.toMillis();
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as Timestamp).toMillis === 'function') {
    return (ts as Timestamp).toMillis();
  }
  if (typeof ts === 'number' && Number.isFinite(ts)) return ts;
  return fallback;
}

export async function listCloudQuotations(uid: string): Promise<QuotationRecord[]> {
  try {
    const q = query(collection(db, COLLECTION_NAME), where('ownerId', '==', uid), limit(100));
    const snap = await getDocs(q);
    const now = Date.now();
    const list: QuotationRecord[] = snap.docs.map((docSnap) => {
      const d = docSnap.data() as Record<string, unknown>;
      const createdAtMs = timestampToMs(d.createdAt, now);
      const updatedAtMs = timestampToMs(d.updatedAt, createdAtMs);
      return {
        id: docSnap.id,
        ownerId: String(d.ownerId || uid),
        piNumber: String(d.piNumber || ''),
        date: String(d.date || ''),
        language: VALID_LANGS.includes(d.language as PiLanguage) ? (d.language as PiLanguage) : 'en',
        accountId: VALID_ACCOUNTS.includes(d.accountId as AccountProfileId)
          ? (d.accountId as AccountProfileId)
          : 'zhixun',
        buyer: (d.buyer as QuotationRecord['buyer']) || { name: '', address: '', tel: '' },
        products: Array.isArray(d.products) ? (d.products as ProductItem[]) : [],
        shipping: d.shipping as QuotationRecord['shipping'],
        autoMatchShipping: Boolean(d.autoMatchShipping),
        showSeal: Boolean(d.showSeal),
        totalAmount: Number(d.totalAmount) || 0,
        totalQuantity: Number(d.totalQuantity) || 0,
        exportedDocs: Array.isArray(d.exportedDocs)
          ? (d.exportedDocs as ('pi' | 'sc')[])
          : [],
        lastDocType: (d.lastDocType as QuotationDocAction) || 'draft',
        sellerName: String(d.sellerName || ''),
        bankAccountNumber: String(d.bankAccountNumber || ''),
        createdAtMs,
        updatedAtMs,
        storageSource: 'cloud',
      };
    });
    return list.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
  }
}

export async function saveCloudQuotation(params: {
  uid: string;
  existingRecord?: QuotationRecord | null;
  piData: ProformaInvoiceData;
  seller: SellerInfo;
  bank: BankInfo;
  docAction: QuotationDocAction;
}): Promise<QuotationRecord> {
  const { uid, existingRecord, piData, seller, bank, docAction } = params;
  const isUpdatingCloud = Boolean(
    existingRecord && existingRecord.storageSource === 'cloud' && existingRecord.ownerId === uid
  );
  const recordId = isUpdatingCloud
    ? sanitizeId(existingRecord!.id)
    : generateRecordId();
  const docPath = `${COLLECTION_NAME}/${recordId}`;
  const docRef = doc(db, COLLECTION_NAME, recordId);

  const payload = buildSanitizedPayload({
    piData,
    seller,
    bank,
    docAction,
    previousExportedDocs: existingRecord?.exportedDocs || [],
  });

  const now = Date.now();

  try {
    if (isUpdatingCloud) {
      await updateDoc(docRef, {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ownerId: uid,
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    return {
      id: recordId,
      ownerId: uid,
      ...payload,
      createdAtMs: isUpdatingCloud ? existingRecord!.createdAtMs : now,
      updatedAtMs: now,
      storageSource: 'cloud',
    };
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdatingCloud ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function deleteCloudQuotation(recordId: string): Promise<void> {
  const safeId = sanitizeId(recordId);
  const docPath = `${COLLECTION_NAME}/${safeId}`;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export function listLocalQuotations(): QuotationRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as QuotationRecord[])
      .map((item) => ({ ...item, storageSource: 'local' as const }))
      .sort((a, b) => (b.updatedAtMs || 0) - (a.updatedAtMs || 0));
  } catch {
    return [];
  }
}

function writeLocalQuotations(records: QuotationRecord[]): void {
  try {
    localStorage.setItem(LOCAL_HISTORY_KEY, JSON.stringify(records.slice(0, 100)));
  } catch {
    // ignore storage quota errors
  }
}

export function saveLocalQuotation(params: {
  existingRecord?: QuotationRecord | null;
  piData: ProformaInvoiceData;
  seller: SellerInfo;
  bank: BankInfo;
  docAction: QuotationDocAction;
}): QuotationRecord {
  const { existingRecord, piData, seller, bank, docAction } = params;
  const current = listLocalQuotations();
  const now = Date.now();
  const isUpdatingLocal = Boolean(
    existingRecord && existingRecord.storageSource === 'local'
  );
  const recordId = isUpdatingLocal ? existingRecord!.id : generateRecordId();

  const payload = buildSanitizedPayload({
    piData,
    seller,
    bank,
    docAction,
    previousExportedDocs: existingRecord?.exportedDocs || [],
  });

  const saved: QuotationRecord = {
    id: recordId,
    ownerId: 'local',
    ...payload,
    createdAtMs: isUpdatingLocal ? existingRecord!.createdAtMs : now,
    updatedAtMs: now,
    storageSource: 'local',
  };

  const next = [saved, ...current.filter((r) => r.id !== recordId)].sort(
    (a, b) => b.updatedAtMs - a.updatedAtMs
  );
  writeLocalQuotations(next);
  return saved;
}

export function deleteLocalQuotation(recordId: string): QuotationRecord[] {
  const next = listLocalQuotations().filter((r) => r.id !== recordId);
  writeLocalQuotations(next);
  return next;
}

export function clearLocalQuotations(): void {
  try {
    localStorage.removeItem(LOCAL_HISTORY_KEY);
  } catch {
    // ignore
  }
}

export async function migrateLocalQuotationsToCloud(uid: string): Promise<number> {
  const locals = listLocalQuotations();
  if (locals.length === 0) return 0;

  let uploaded = 0;
  for (const rec of locals.slice(0, 50)) {
    const recordId = generateRecordId();
    const docPath = `${COLLECTION_NAME}/${recordId}`;
    const payload = buildSanitizedPayload({
      piData: {
        language: rec.language,
        accountId: rec.accountId,
        piNumber: rec.piNumber,
        date: rec.date,
        buyer: rec.buyer,
        products: rec.products,
        shipping: rec.shipping,
        autoMatchShipping: rec.autoMatchShipping,
        showSeal: rec.showSeal,
      },
      seller: {
        name: rec.sellerName,
        address: '',
        tel: '',
        signedAt: '',
      },
      bank: {
        beneficiaryName: rec.sellerName,
        beneficiaryAccountNumber: rec.bankAccountNumber,
        swiftCode: '',
        countryRegion: '',
        beneficiaryAddress: '',
        beneficiaryBank: '',
        beneficiaryBankAddress: '',
        bankCode: '',
        branchCode: '',
      },
      docAction: rec.lastDocType,
      previousExportedDocs: rec.exportedDocs,
    });

    try {
      await setDoc(doc(db, COLLECTION_NAME, recordId), {
        ownerId: uid,
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      uploaded += 1;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    }
  }

  clearLocalQuotations();
  return uploaded;
}

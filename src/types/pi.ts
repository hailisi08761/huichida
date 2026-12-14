export type PiLanguage = 'en' | 'fr' | 'es';

export type DocumentType = 'pi' | 'sc';

export type AccountProfileId = 'zhixun' | 'zhituoda' | 'yitong';

export type PaymentPlanType = 'full_100' | 'deposit_30_70' | 'custom_split';

export type IncotermType = 'FOB' | 'CIF' | 'CFR' | 'EXW' | 'DAP';

export interface BuyerInfo {
  name: string;
  address: string;
  tel: string;
}

export interface SellerInfo {
  name: string;
  address: string;
  tel: string;
  signedAt: string;
}

export interface BankInfo {
  beneficiaryName: string;
  beneficiaryAccountNumber: string;
  swiftCode: string;
  countryRegion: string;
  beneficiaryAddress: string;
  beneficiaryBank: string;
  beneficiaryBankAddress: string;
  bankCode: string;
  branchCode: string;
  attention?: string;
}

export interface ProductItem {
  id: string;
  model: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export type ShipmentModeKey = 'sea' | 'land' | 'rail' | 'air' | 'multimodal';

export interface ShippingTerms {
  originPort: string;
  destinationPort: string;
  shippingTerms: IncotermType;
  transportationInsurance: string;
  transportRoute: string;
  modeKey: ShipmentModeKey;
  modeOfShipment: string;
  timeOfShipment: string;
  partialShipment: 'ALLOWED' | 'NOT ALLOWED';
  transshipment: 'ALLOWED' | 'NOT ALLOWED';
  piValidityDays: number;
  paymentPlan: PaymentPlanType;
  paymentPercent: number;
  paymentMethod: string;
  paymentDaysText: string;
}

export interface ProformaInvoiceData {
  language: PiLanguage;
  accountId: AccountProfileId;
  piNumber: string;
  date: string;
  buyer: BuyerInfo;
  products: ProductItem[];
  shipping: ShippingTerms;
  autoMatchShipping: boolean;
  showSeal: boolean;
}

export type QuotationDocAction = 'pi' | 'sc' | 'both' | 'draft';

export interface QuotationRecord {
  id: string;
  ownerId: string;
  piNumber: string;
  date: string;
  language: PiLanguage;
  accountId: AccountProfileId;
  buyer: BuyerInfo;
  products: ProductItem[];
  shipping: ShippingTerms;
  autoMatchShipping: boolean;
  showSeal: boolean;
  totalAmount: number;
  totalQuantity: number;
  exportedDocs: ('pi' | 'sc')[];
  lastDocType: QuotationDocAction;
  sellerName: string;
  bankAccountNumber: string;
  createdAtMs: number;
  updatedAtMs: number;
  storageSource: 'cloud' | 'local';
}

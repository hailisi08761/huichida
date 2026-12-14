import { AccountProfileId, BankInfo, ProformaInvoiceData, SellerInfo } from '../types/pi';

export const DEFAULT_SELLER_INFO: SellerInfo = {
  name: 'Hangzhou Zhixun Automotive Import and Export Trading Co., Ltd.',
  address:
    'No. 202-3, 2nd Floor, Unit 1, Building 7, Yuexiu Hanyang Xinghui Yunjin, 333 Qingchuan Avenue, Hanyang District, Wuhan City, Hubei Province',
  tel: '+8616602736559',
  signedAt: 'Wuhan, China',
};

export interface AccountProfile {
  id: AccountProfileId;
  shortName: string;
  displayLabel: string;
  sealUrl: string;
  sealAlt: string;
  sealCheckboxLabel: string;
  bank: BankInfo;
}

export const ACCOUNT_ORDER: AccountProfileId[] = ['zhixun', 'zhituoda', 'yitong'];

export const ACCOUNT_PROFILES: Record<AccountProfileId, AccountProfile> = {
  zhixun: {
    id: 'zhixun',
    shortName: '杭州智寻',
    displayLabel: '杭州智寻 (63003934898)',
    sealUrl: '/assets/aistudio/image_0300526f.png',
    sealAlt: '杭州智寻汽车进出口贸易有限公司公章',
    sealCheckboxLabel: '加盖杭州智寻红色公章',
    bank: {
      beneficiaryName: 'Hangzhou Zhixun Automotive Import and Export Trading Co., Ltd.',
      beneficiaryAccountNumber: '63003934898',
      swiftCode: 'CHASHKHH or CHASHKHHXXX',
      countryRegion: 'HongKong',
      beneficiaryAddress:
        '26/F., TOWER ONE, TIMES SQUARE 1 MATHESON STREET CAUSEWAY BAY HK',
      beneficiaryBank: 'JPMorgan Chase Bank, N.A., Hong Kong Branch',
      beneficiaryBankAddress:
        'The Quayside, 18/F Tower 1, 77 Hoi Bun Road, Kwun Tong, Hong Kong',
      bankCode: '007',
      branchCode: '863',
      attention: '',
    },
  },
  zhituoda: {
    id: 'zhituoda',
    shortName: '香港智拓达',
    displayLabel: '香港智拓达 (63003936352)',
    sealUrl: '/assets/aistudio/image_e1b85fcc.png',
    sealAlt: '香港智拓達國際貿易有限公司公章',
    sealCheckboxLabel: '加盖香港智拓达公章',
    bank: {
      beneficiaryName: 'HK Zhituoda International Trade Co., Limited',
      beneficiaryAccountNumber: '63003936352',
      swiftCode: 'CHASHKHH or CHASHKHHXXX',
      countryRegion: 'HongKong',
      beneficiaryAddress:
        '26/F., TOWER ONE, TIMES SQUARE 1 MATHESON STREET CAUSEWAY BAY HK',
      beneficiaryBank: 'JPMorgan Chase Bank, N.A., Hong Kong Branch',
      beneficiaryBankAddress:
        'The Quayside, 18/F Tower 1, 77 Hoi Bun Road, Kwun Tong, Hong Kong',
      bankCode: '007',
      branchCode: '863',
      attention: '',
    },
  },
  yitong: {
    id: 'yitong',
    shortName: '湖北易通',
    displayLabel: '湖北易通 (3996000879031)',
    sealUrl: '/assets/aistudio/image_f7b9f8c3.png',
    sealAlt: '湖北易通汽车进出口贸易有限公司公章',
    sealCheckboxLabel: '加盖湖北易通红色公章',
    bank: {
      beneficiaryName: 'Hubei Yitong Automobile Import And Export Trading Co., Ltd.',
      beneficiaryAccountNumber: '3996000879031',
      swiftCode: 'CITIHKHX or CITIHKHXXXX',
      countryRegion: 'HongKong',
      beneficiaryAddress:
        '26/F., TOWER ONE, TIME SQUARE 1 MATHESON STREET CAUSEWAY BAY HK',
      beneficiaryBank: 'CITIBANK, N.A., HONG KONG BRANCH',
      beneficiaryBankAddress: 'Champion Tower, Three Garden Road, Central, Hong Kong',
      bankCode: '006',
      branchCode: '391',
      attention: '',
    },
  },
};

export const DEFAULT_BANK_INFO: BankInfo = ACCOUNT_PROFILES.zhixun.bank;

export const DEFAULT_BANKS_BY_ACCOUNT: Record<AccountProfileId, BankInfo> = {
  zhixun: { ...ACCOUNT_PROFILES.zhixun.bank },
  zhituoda: { ...ACCOUNT_PROFILES.zhituoda.bank },
  yitong: { ...ACCOUNT_PROFILES.yitong.bank },
};

export function formatPiDate(dateObj = new Date()): string {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}/${month}/${day}`;
}

export function generatePiNumber(dateObj = new Date()): string {
  const yy = String(dateObj.getFullYear()).slice(-2);
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const dd = String(dateObj.getDate()).padStart(2, '0');
  return `HYZY-YT-${yy}${mm}${dd}`;
}

export function createBlankPi(): ProformaInvoiceData {
  const now = new Date();
  return {
    language: 'en',
    accountId: 'zhixun',
    piNumber: generatePiNumber(now),
    date: formatPiDate(now),
    buyer: {
      name: '',
      address: '',
      tel: '',
    },
    products: [
      {
        id: `item-${Date.now()}`,
        model: '',
        description: '',
        quantity: 1,
        unitPrice: 0,
      },
    ],
    shipping: {
      originPort: 'Nansha Port, Guangzhou, China',
      destinationPort: '',
      shippingTerms: 'FOB',
      transportationInsurance: '',
      transportRoute: 'Nansha Port, Guangzhou, China to Buyer Designated Destination Port',
      modeKey: 'sea',
      modeOfShipment: 'By Sea海路运输',
      timeOfShipment:
        'THE FREIGHT FORWARDER INFORMATION IS PROVIDED BY THE BUYER, AND THE LATEST SHIPMENT DATE IS TWO MONTHS AFTER THE COMPLETION OF DELIVERY',
      partialShipment: 'ALLOWED',
      transshipment: 'ALLOWED',
      piValidityDays: 5,
      paymentPlan: 'full_100',
      paymentPercent: 100,
      paymentMethod: 'T/T',
      paymentDaysText: 'two calendar days',
    },
    autoMatchShipping: true,
    showSeal: true,
  };
}

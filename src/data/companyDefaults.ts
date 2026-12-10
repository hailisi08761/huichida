import { BankInfo, ProformaInvoiceData, SellerInfo } from '../types/pi';

export const DEFAULT_SELLER_INFO: SellerInfo = {
  name: 'Hubei Yitong Automobile Import And Export Trading Co., Ltd.',
  address:
    'No. 202-3, 2nd Floor, Unit 1, Building 7, Yuexiu Hanyang Xinghui Yunjin, 333 Qingchuan Avenue, Hanyang District, Wuhan City, Hubei Province',
  tel: '+8616602736559',
  signedAt: 'Wuhan, China',
};

export const DEFAULT_BANK_INFO: BankInfo = {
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

import React from 'react';
import { ACCOUNT_PROFILES } from '../data/companyDefaults';
import { BankInfo, ProformaInvoiceData, SellerInfo } from '../types/pi';
import {
  calculateSplitAmounts,
  formatContractUsd,
  formatUsd,
  numberToUsdWords,
} from '../utils/numberToWords';
import { PI_TRANSLATIONS } from '../utils/piTranslations';
import { SC_TRANSLATIONS } from '../utils/scTranslations';
import { CompanySeal } from './CompanySeal';

interface SalesContractSheetProps {
  data: ProformaInvoiceData;
  seller: SellerInfo;
  bank: BankInfo;
  page1Ref?: React.RefObject<HTMLDivElement | null>;
  page2Ref?: React.RefObject<HTMLDivElement | null>;
}

const A4_PAGE_STYLE: React.CSSProperties = {
  width: '210mm',
  minHeight: '297mm',
  padding: '15mm 18mm 14mm 18mm',
  boxSizing: 'border-box',
  fontSize: '9.5pt',
  lineHeight: 1.4,
  position: 'relative',
};

export const SalesContractSheet: React.FC<SalesContractSheetProps> = ({
  data,
  seller,
  bank,
  page1Ref,
  page2Ref,
}) => {
  const lang = data.language || 'en';
  const sc = SC_TRANSLATIONS[lang];
  const piCopy = PI_TRANSLATIONS[lang];
  const accountProfile = ACCOUNT_PROFILES[data.accountId || 'zhixun'] || ACCOUNT_PROFILES.zhixun;

  const totalAmount = data.products.reduce((sum, item) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.unitPrice) || 0;
    return sum + qty * price;
  }, 0);

  const totalInWords = numberToUsdWords(totalAmount, lang);

  const effectiveDepositPct =
    data.shipping.paymentPlan === 'full_100'
      ? 100
      : data.shipping.paymentPlan === 'deposit_30_70'
        ? 30
        : data.shipping.paymentPercent;

  const { depositAmount, balanceAmount, depositPercent, balancePercent } = calculateSplitAmounts(
    totalAmount,
    effectiveDepositPct
  );

  const clause2Text =
    data.shipping.paymentPlan === 'full_100'
      ? piCopy.buildFullPaymentClause({
          percent: 100,
          totalStr: formatContractUsd(totalAmount),
          payAmountStr: formatContractUsd(totalAmount),
          method: data.shipping.paymentMethod,
          daysText: data.shipping.paymentDaysText,
        })
      : piCopy.buildSplitPaymentClause({
          depositPct: depositPercent,
          balancePct: balancePercent,
          totalStr: formatContractUsd(totalAmount),
          depositStr: formatContractUsd(depositAmount),
          balanceStr: formatContractUsd(balanceAmount),
          method: data.shipping.paymentMethod,
          daysText: data.shipping.paymentDaysText,
        });

  const partialShipmentText =
    data.shipping.partialShipment === 'ALLOWED' ? sc.allowedText : sc.notAllowedText;
  const transshipmentText =
    data.shipping.transshipment === 'ALLOWED' ? sc.allowedText : sc.notAllowedText;

  const incoterm = data.shipping.shippingTerms || 'FOB';
  const scCompanyName = bank.beneficiaryName?.trim() || seller.name;

  return (
    <div className="flex flex-col gap-6 items-center">
      {/* ==================== PAGE 1 ==================== */}
      <div
        ref={page1Ref}
        className="print-only-sheet sc-print-page pi-document-font bg-[#ffffff] text-[#000000] select-text shadow-[0_6px_28px_rgba(15,23,42,0.12)] print:shadow-none"
        style={A4_PAGE_STYLE}
      >
        {/* Top Seller Company Banner (synced with receiving account) */}
        <h1
          style={{
            textAlign: 'center',
            fontSize: '15.5pt',
            fontWeight: 700,
            marginBottom: '6px',
            color: '#000000',
          }}
        >
          {scCompanyName}
        </h1>

        {/* Contract Title */}
        <div
          style={{
            textAlign: 'center',
            fontWeight: 700,
            fontSize: '11.5pt',
            lineHeight: 1.35,
            marginBottom: '12px',
          }}
        >
          <div>{sc.titleZh}</div>
          <div style={{ letterSpacing: '0.03em' }}>{sc.titleMain}</div>
        </div>

        {/* Metadata & Bank Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.08fr 0.92fr',
            columnGap: '14px',
            alignItems: 'start',
            marginBottom: '10px',
            fontSize: '9.1pt',
            lineHeight: 1.36,
          }}
        >
          {/* Left: Buyer & Seller */}
          <div>
            <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
              <colgroup>
                <col style={{ width: lang === 'en' ? '72px' : '96px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '8px', verticalAlign: 'top' }}>
                    {sc.buyerLabel}
                  </td>
                  <td style={{ paddingBottom: '8px', verticalAlign: 'top', wordBreak: 'break-word' }}>
                    {data.buyer.name || '—'}
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '8px', verticalAlign: 'top' }}>
                    {sc.addressLabel}
                  </td>
                  <td
                    style={{
                      paddingBottom: '8px',
                      verticalAlign: 'top',
                      whiteSpace: 'pre-line',
                      wordBreak: 'break-word',
                    }}
                  >
                    {data.buyer.address || '—'}
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '10px', verticalAlign: 'top' }}>
                    {sc.telLabel}
                  </td>
                  <td style={{ paddingBottom: '10px', verticalAlign: 'top' }}>
                    {data.buyer.tel || '—'}
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '8px', verticalAlign: 'top' }}>
                    {sc.sellerLabel}
                  </td>
                  <td style={{ paddingBottom: '8px', verticalAlign: 'top', wordBreak: 'break-word' }}>
                    {scCompanyName}
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '8px', verticalAlign: 'top' }}>
                    {sc.addressLabel}
                  </td>
                  <td style={{ paddingBottom: '8px', verticalAlign: 'top', wordBreak: 'break-word' }}>
                    {seller.address}
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '4px', verticalAlign: 'top' }}>
                    {sc.telLabel}
                  </td>
                  <td style={{ paddingBottom: '4px', verticalAlign: 'top' }}>{seller.tel}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Right: No, Date, Signed At & Boxed Bank */}
          <div>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                marginBottom: '8px',
                tableLayout: 'fixed',
              }}
            >
              <colgroup>
                <col style={{ width: lang === 'en' ? '104px' : '118px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '8px', verticalAlign: 'top' }}>
                    {sc.noLabel}
                  </td>
                  <td style={{ paddingBottom: '8px', verticalAlign: 'top', wordBreak: 'break-word' }}>
                    {data.piNumber}
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '8px', verticalAlign: 'top' }}>
                    {sc.dateLabel}
                  </td>
                  <td style={{ paddingBottom: '8px', verticalAlign: 'top' }}>{data.date}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, paddingBottom: '2px', verticalAlign: 'top' }}>
                    {sc.signedAtLabel}
                  </td>
                  <td style={{ paddingBottom: '2px', verticalAlign: 'top' }}>{seller.signedAt}</td>
                </tr>
              </tbody>
            </table>

            <div
              style={{
                border: '1px solid #000000',
                padding: '6px 7px',
                fontSize: '8.5pt',
                lineHeight: 1.32,
                wordBreak: 'break-word',
              }}
            >
              <div>
                {sc.beneficiaryName}
                {bank.beneficiaryName}
              </div>
              <div>
                {sc.beneficiaryAccount}
                {bank.beneficiaryAccountNumber}
              </div>
              <div>
                {sc.swiftCode}
                {bank.swiftCode}
              </div>
              <div>
                {sc.countryRegion}
                {bank.countryRegion}
              </div>
              <div>
                {sc.beneficiaryAddress}
                {bank.beneficiaryAddress}
              </div>
              <div>
                {sc.beneficiaryBank}
                {bank.beneficiaryBank}
              </div>
              <div>
                {sc.beneficiaryBankAddress}
                {bank.beneficiaryBankAddress}
              </div>
              <div>
                {sc.bankCode}
                {bank.bankCode}
              </div>
              <div>
                {sc.branchCode}
                {bank.branchCode}
              </div>
              {bank.attention && (
                <div
                  style={{
                    marginTop: '3px',
                    fontSize: '7.2pt',
                    lineHeight: 1.22,
                  }}
                >
                  Attention: {bank.attention}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Intro Text */}
        <div style={{ fontSize: '9pt', lineHeight: 1.38, marginBottom: '4px', paddingLeft: '14px' }}>
          <div>{sc.introZh}</div>
          <div>{sc.introMain}</div>
        </div>

        {/* Clause 1 Product Table + Port/Shipping Terms + Total Words + Clause 2.1 */}
        <div style={{ display: 'flex', alignItems: 'stretch', width: '100%' }}>
          <div
            style={{
              width: '14px',
              flexShrink: 0,
              fontSize: '9pt',
              fontWeight: 700,
              paddingTop: '2px',
            }}
          >
            1
          </div>

          <div style={{ flex: 1 }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                tableLayout: 'fixed',
                fontSize: '8.9pt',
                border: '1px solid #000000',
              }}
            >
              <colgroup>
                <col style={{ width: '14%' }} />
                <col style={{ width: '43%' }} />
                <col style={{ width: '11%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '18%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th
                    style={{
                      border: '1px solid #000000',
                      padding: '6px 4px',
                      textAlign: 'center',
                      fontWeight: 700,
                    }}
                  >
                    <div>{sc.colModelZh}</div>
                    <div style={{ fontWeight: 400 }}>{sc.colModelMain}</div>
                  </th>
                  <th
                    style={{
                      border: '1px solid #000000',
                      padding: '6px 4px',
                      textAlign: 'center',
                      fontWeight: 700,
                    }}
                  >
                    <div>{sc.colDescZh}</div>
                    <div style={{ fontWeight: 400 }}>{sc.colDescMain}</div>
                  </th>
                  <th
                    style={{
                      border: '1px solid #000000',
                      padding: '6px 4px',
                      textAlign: 'center',
                      fontWeight: 700,
                    }}
                  >
                    <div>{sc.colQtyZh}</div>
                    <div style={{ fontWeight: 400 }}>{sc.colQtyMain}</div>
                  </th>
                  <th
                    style={{
                      border: '1px solid #000000',
                      padding: '6px 4px',
                      textAlign: 'center',
                      fontWeight: 700,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    <div>{sc.colUnitZh}</div>
                    <div style={{ fontWeight: 400 }}>{sc.colUnitMain}</div>
                  </th>
                  <th
                    style={{
                      border: '1px solid #000000',
                      padding: '6px 4px',
                      textAlign: 'center',
                      fontWeight: 700,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    <div>{sc.colTotalZh}</div>
                    <div style={{ fontWeight: 400 }}>{sc.colTotalMain}</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.products.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        border: '1px solid #000000',
                        padding: '14px 8px',
                        textAlign: 'center',
                        color: '#666666',
                      }}
                    >
                      {piCopy.noGoods}
                    </td>
                  </tr>
                ) : (
                  data.products.map((item) => {
                    const qty = Number(item.quantity) || 0;
                    const unit = Number(item.unitPrice) || 0;
                    const lineTotal = qty * unit;
                    return (
                      <tr key={item.id}>
                        <td
                          style={{
                            border: '1px solid #000000',
                            padding: '8px 5px',
                            textAlign: 'center',
                            verticalAlign: 'middle',
                            wordBreak: 'break-word',
                          }}
                        >
                          {item.model || '—'}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000000',
                            padding: '8px 6px',
                            textAlign: 'center',
                            verticalAlign: 'middle',
                            whiteSpace: 'pre-line',
                            wordBreak: 'break-word',
                          }}
                        >
                          {item.description || '—'}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000000',
                            padding: '8px 4px',
                            textAlign: 'center',
                            verticalAlign: 'middle',
                          }}
                        >
                          {qty}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000000',
                            padding: '8px 4px',
                            textAlign: 'center',
                            verticalAlign: 'middle',
                          }}
                        >
                          {formatUsd(unit)}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000000',
                            padding: '8px 4px',
                            textAlign: 'center',
                            verticalAlign: 'middle',
                          }}
                        >
                          {formatUsd(lineTotal)}
                        </td>
                      </tr>
                    );
                  })
                )}

                {/* Blank spacer row matching template */}
                <tr>
                  <td style={{ border: '1px solid #000000', height: '20px' }}>&nbsp;</td>
                  <td style={{ border: '1px solid #000000', height: '20px' }}>&nbsp;</td>
                  <td style={{ border: '1px solid #000000', height: '20px' }}>&nbsp;</td>
                  <td style={{ border: '1px solid #000000', height: '20px' }}>&nbsp;</td>
                  <td style={{ border: '1px solid #000000', height: '20px' }}>&nbsp;</td>
                </tr>

                {/* Port of Loading / Final Destination / Shipping Terms + Total Row */}
                <tr>
                  <td
                    colSpan={2}
                    style={{
                      border: '1px solid #000000',
                      padding: '8px 6px',
                      verticalAlign: 'middle',
                      lineHeight: 1.42,
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      {sc.portOfLoadingLabel}
                      {data.shipping.originPort || '—'}
                    </div>
                    <div>
                      {sc.finalDestinationLabel}
                      {data.shipping.destinationPort || '—'}
                    </div>
                    <div>
                      {sc.shippingTermsLabel}
                      {incoterm}
                    </div>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000000',
                      padding: '6px 4px',
                      textAlign: 'center',
                      verticalAlign: 'middle',
                      fontWeight: 700,
                    }}
                  >
                    {incoterm}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000000',
                      padding: '6px 4px',
                      textAlign: 'center',
                      verticalAlign: 'middle',
                    }}
                  >
                    TOTAL:
                  </td>
                  <td
                    style={{
                      border: '1px solid #000000',
                      padding: '6px 4px',
                      textAlign: 'center',
                      verticalAlign: 'middle',
                    }}
                  >
                    {formatUsd(totalAmount)}
                  </td>
                </tr>

                {/* Blank spacer row matching template */}
                <tr>
                  <td style={{ border: '1px solid #000000', height: '18px' }}>&nbsp;</td>
                  <td style={{ border: '1px solid #000000', height: '18px' }}>&nbsp;</td>
                  <td style={{ border: '1px solid #000000', height: '18px' }}>&nbsp;</td>
                  <td style={{ border: '1px solid #000000', height: '18px' }}>&nbsp;</td>
                  <td style={{ border: '1px solid #000000', height: '18px' }}>&nbsp;</td>
                </tr>

                {/* Total in Words Row */}
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      border: '1px solid #000000',
                      padding: '7px 8px',
                      fontWeight: 700,
                      fontSize: '9.2pt',
                      textAlign: 'left',
                      wordBreak: 'break-word',
                    }}
                  >
                    {sc.totalPrefixWords} {totalInWords}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Clause 2.1 Payment Box */}
            <div style={{ display: 'flex', alignItems: 'stretch', marginLeft: '-14px', marginTop: '6px' }}>
              <div
                style={{
                  width: '14px',
                  flexShrink: 0,
                  fontSize: '8.8pt',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                2.1
              </div>
              <div
                style={{
                  flex: 1,
                  padding: '6px 6px',
                  fontSize: '9pt',
                  fontWeight: 700,
                  lineHeight: 1.38,
                }}
              >
                {clause2Text}
              </div>
            </div>
          </div>
        </div>

        {/* Clauses 3.1 - 4.2 */}
        <div
          style={{
            marginTop: '10px',
            paddingLeft: '4px',
            fontSize: '9pt',
            lineHeight: 1.52,
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <colgroup>
              <col style={{ width: '28px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '4px' }}>3.1</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '4px' }}>
                  <strong>{sc.transportRouteLabel}</strong> {data.shipping.transportRoute}
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '4px' }}>3.2</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '4px' }}>
                  <strong>{sc.modeOfShipmentLabel}</strong>
                  {data.shipping.modeOfShipment}
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '4px' }}>3.3</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '4px' }}>
                  <strong>{sc.timeOfShipmentLabel}</strong> {data.shipping.timeOfShipment}
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '4px' }}>3.4</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '4px' }}>
                  <strong>{sc.partialShipmentLabel}</strong> {partialShipmentText}
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '4px' }}>3.5</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '4px' }}>
                  <strong>{sc.transshipmentLabel}</strong> {transshipmentText}
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingTop: '2px' }}>4</td>
                <td style={{ verticalAlign: 'top', paddingTop: '2px' }}>
                  <div>
                    <strong>{sc.insuranceLabelZh}</strong>
                  </div>
                  <div>
                    <strong>{sc.insuranceLabelMain}</strong>{' '}
                    {data.shipping.transportationInsurance || ''}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ==================== PAGE 2 ==================== */}
      <div
        ref={page2Ref}
        className="print-only-sheet sc-print-page pi-document-font bg-[#ffffff] text-[#000000] select-text shadow-[0_6px_28px_rgba(15,23,42,0.12)] print:shadow-none"
        style={A4_PAGE_STYLE}
      >
        <div style={{ fontSize: '8.7pt', lineHeight: 1.38 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <colgroup>
              <col style={{ width: '20px' }} />
              <col />
            </colgroup>
            <tbody>
              {/* Clause 5 */}
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '8px' }}>5</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '8px' }}>
                  <div style={{ fontWeight: 700 }}>{sc.clause5Title}</div>
                  <div>{sc.clause5BodyZh}</div>
                  <div>{sc.clause5BodyMain}</div>
                </td>
              </tr>

              {/* Clause 6 */}
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '10px' }}>6</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '10px' }}>
                  <div style={{ fontWeight: 700 }}>{sc.clause6Title}</div>
                  <div>{sc.clause6BodyZh}</div>
                  <div>{sc.clause6BodyMain}</div>
                </td>
              </tr>

              {/* Clause 7 */}
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '10px' }}>7</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '10px' }}>
                  <div style={{ fontWeight: 700, marginBottom: '2px' }}>{sc.clause7Title}</div>
                  <div style={{ whiteSpace: 'pre-line', marginBottom: '2px' }}>{sc.clause7AZh}</div>
                  <div style={{ marginBottom: '6px' }}>{sc.clause7AMain1}</div>
                  <div style={{ marginBottom: '8px' }}>{sc.clause7AMain2}</div>
                  <div style={{ marginBottom: '2px' }}>{sc.clause7BZh}</div>
                  <div>{sc.clause7BMain}</div>
                </td>
              </tr>

              {/* Clause 8 */}
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '8px' }}>8</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '8px' }}>
                  <div style={{ fontWeight: 700 }}>{sc.clause8Title}</div>
                  <div>{sc.clause8BodyZh}</div>
                  <div>{sc.clause8BodyMain}</div>
                </td>
              </tr>

              {/* Clause 9 */}
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '8px' }}>9</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '8px' }}>
                  <div style={{ fontWeight: 700 }}>{sc.clause9Title}</div>
                  <div>{sc.clause9BodyZh}</div>
                  <div>{sc.clause9BodyMain}</div>
                </td>
              </tr>

              {/* Clause 10 */}
              <tr>
                <td style={{ fontWeight: 700, verticalAlign: 'top', paddingBottom: '16px' }}>10</td>
                <td style={{ verticalAlign: 'top', paddingBottom: '16px' }}>
                  <div style={{ fontWeight: 700 }}>{sc.clause10BodyZh}</div>
                  <div>{sc.clause10BodyMain}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Signatures + Official Red Seal */}
        <div
          style={{
            position: 'relative',
            marginTop: '32px',
            paddingTop: '14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '9.3pt',
            fontWeight: 700,
          }}
        >
          <div>
            {sc.buyerSignLabel} <span style={{ display: 'inline-block', width: '130px', borderBottom: '1px solid #000' }} />
          </div>
          <div style={{ paddingRight: '8px' }}>
            {sc.sellerSignLabel}{' '}
            <span style={{ display: 'inline-block', width: '145px', borderBottom: '1px solid #000' }} />
          </div>

          {data.showSeal && (
            <div
              style={{
                position: 'absolute',
                right: '36px',
                top: '-64px',
                width: '132px',
                height: '132px',
                pointerEvents: 'none',
              }}
            >
              <CompanySeal
                className="w-full h-full"
                sealUrl={accountProfile.sealUrl}
                alt={accountProfile.sealAlt}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

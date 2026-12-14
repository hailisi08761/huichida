import React, { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { AccountProfileId, BankInfo, SellerInfo } from '../types/pi';
import {
  ACCOUNT_ORDER,
  ACCOUNT_PROFILES,
  DEFAULT_BANKS_BY_ACCOUNT,
  DEFAULT_SELLER_INFO,
} from '../data/companyDefaults';

interface CompanyInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  seller: SellerInfo;
  banksByAccount: Record<AccountProfileId, BankInfo>;
  activeAccountId: AccountProfileId;
  onSave: (
    seller: SellerInfo,
    banks: Record<AccountProfileId, BankInfo>,
    selectedAccountId: AccountProfileId
  ) => void;
}

export const CompanyInfoModal: React.FC<CompanyInfoModalProps> = ({
  isOpen,
  onClose,
  seller,
  banksByAccount,
  activeAccountId,
  onSave,
}) => {
  const [draftSeller, setDraftSeller] = useState<SellerInfo>(seller);
  const [draftBanks, setDraftBanks] = useState<Record<AccountProfileId, BankInfo>>({
    zhixun: { ...banksByAccount.zhixun },
    zhituoda: { ...banksByAccount.zhituoda },
    yitong: { ...banksByAccount.yitong },
  });
  const [editingAccountId, setEditingAccountId] = useState<AccountProfileId>(activeAccountId);

  if (!isOpen) return null;

  const currentBank = draftBanks[editingAccountId] || DEFAULT_BANKS_BY_ACCOUNT[editingAccountId];

  const updateCurrentBank = (patch: Partial<BankInfo>) => {
    setDraftBanks((prev) => ({
      ...prev,
      [editingAccountId]: {
        ...prev[editingAccountId],
        ...patch,
      },
    }));
  };

  const handleRestoreDefaults = () => {
    setDraftSeller(DEFAULT_SELLER_INFO);
    setDraftBanks({
      zhixun: { ...DEFAULT_BANKS_BY_ACCOUNT.zhixun },
      zhituoda: { ...DEFAULT_BANKS_BY_ACCOUNT.zhituoda },
      yitong: { ...DEFAULT_BANKS_BY_ACCOUNT.yitong },
    });
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draftSeller, draftBanks, editingAccountId);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="company-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 id="company-modal-title" className="text-base font-semibold text-slate-900">
              卖方公司与收款账户信息 (Seller &amp; Bank)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              已内置「杭州智寻」「香港智拓达」「湖北易通」三套收款账户与对应公章，可按需切换或修改
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 transition-colors"
            aria-label="关闭窗口"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleApply} className="overflow-y-auto px-6 py-5 space-y-6">
          {/* Seller Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-500 tracking-wide">
              卖方信息 (Seller)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Seller Name
                </label>
                <input
                  type="text"
                  value={draftSeller.name}
                  onChange={(e) => setDraftSeller({ ...draftSeller, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Seller Address
                </label>
                <textarea
                  rows={2}
                  value={draftSeller.address}
                  onChange={(e) => setDraftSeller({ ...draftSeller, address: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Tel</label>
                <input
                  type="text"
                  value={draftSeller.tel}
                  onChange={(e) => setDraftSeller({ ...draftSeller, tel: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono-tabular border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Signed at
                </label>
                <input
                  type="text"
                  value={draftSeller.signedAt}
                  onChange={(e) => setDraftSeller({ ...draftSeller, signedAt: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* Bank Section with Dual-Account Switcher */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-slate-500 tracking-wide">
                开户行信息 (Bank Account)
              </h3>
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md">
                {ACCOUNT_ORDER.map((id) => {
                  const prof = ACCOUNT_PROFILES[id];
                  const active = editingAccountId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setEditingAccountId(id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {prof.displayLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Beneficiary Name
                </label>
                <input
                  type="text"
                  value={currentBank.beneficiaryName}
                  onChange={(e) => updateCurrentBank({ beneficiaryName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Beneficiary Account Number
                </label>
                <input
                  type="text"
                  value={currentBank.beneficiaryAccountNumber}
                  onChange={(e) =>
                    updateCurrentBank({ beneficiaryAccountNumber: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm font-mono-tabular border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Swift Code
                </label>
                <input
                  type="text"
                  value={currentBank.swiftCode}
                  onChange={(e) => updateCurrentBank({ swiftCode: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono-tabular border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Country/Region
                </label>
                <input
                  type="text"
                  value={currentBank.countryRegion}
                  onChange={(e) => updateCurrentBank({ countryRegion: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Bank Code
                  </label>
                  <input
                    type="text"
                    value={currentBank.bankCode}
                    onChange={(e) => updateCurrentBank({ bankCode: e.target.value })}
                    className="w-full px-3 py-2 text-sm font-mono-tabular border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Branch Code
                  </label>
                  <input
                    type="text"
                    value={currentBank.branchCode}
                    onChange={(e) => updateCurrentBank({ branchCode: e.target.value })}
                    className="w-full px-3 py-2 text-sm font-mono-tabular border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Beneficiary Address
                </label>
                <input
                  type="text"
                  value={currentBank.beneficiaryAddress}
                  onChange={(e) => updateCurrentBank({ beneficiaryAddress: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Beneficiary Bank
                </label>
                <input
                  type="text"
                  value={currentBank.beneficiaryBank}
                  onChange={(e) => updateCurrentBank({ beneficiaryBank: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Beneficiary Bank Address
                </label>
                <input
                  type="text"
                  value={currentBank.beneficiaryBankAddress}
                  onChange={(e) =>
                    updateCurrentBank({ beneficiaryBankAddress: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Attention（收款及中转行备注，留空则不在单据中显示）
                </label>
                <textarea
                  rows={2}
                  value={currentBank.attention || ''}
                  onChange={(e) => updateCurrentBank({ attention: e.target.value })}
                  className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              恢复默认方案信息
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                保存并使用当前账户
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

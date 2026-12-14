import React, { useMemo, useState } from 'react';
import {
  Cloud,
  CopyPlus,
  FileCheck2,
  FolderOpen,
  LogIn,
  LogOut,
  Search,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { ACCOUNT_PROFILES } from '../data/companyDefaults';
import { AccountProfileId, QuotationRecord } from '../types/pi';
import { formatUsd } from '../utils/numberToWords';

interface HistoryDrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
  records: QuotationRecord[];
  activeRecordId: string | null;
  isLoading: boolean;
  errorMessage: string | null;
  user: User | null;
  localPendingCount: number;
  isSyncingLocal: boolean;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSyncLocalToCloud: () => Promise<void>;
  onSaveCurrentNow: () => Promise<void>;
  onLoadRecord: (record: QuotationRecord) => void;
  onDuplicateRecord: (record: QuotationRecord) => void;
  onDeleteRecord: (record: QuotationRecord) => Promise<void>;
}

type DocFilter = 'all' | 'pi' | 'sc' | 'both';
type AccountFilter = 'all' | AccountProfileId;

function formatDateTime(ms: number): string {
  if (!ms) return '—';
  const d = new Date(ms);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

function formatExportedLabel(record: QuotationRecord): string {
  const hasPi = record.exportedDocs.includes('pi');
  const hasSc = record.exportedDocs.includes('sc');
  if (hasPi && hasSc) return '已导出 PI + SC';
  if (hasPi) return '已导出 PI';
  if (hasSc) return '已导出 SC';
  return '已保存草稿';
}

function formatPaymentLabel(record: QuotationRecord): string {
  if (record.shipping?.paymentPlan === 'full_100') return '100% 全款';
  if (record.shipping?.paymentPlan === 'deposit_30_70') return '30% + 70%';
  const pct = record.shipping?.paymentPercent ?? 30;
  return `${pct}% + ${100 - pct}%`;
}

export const HistoryDrawerModal: React.FC<HistoryDrawerModalProps> = ({
  isOpen,
  onClose,
  records,
  activeRecordId,
  isLoading,
  errorMessage,
  user,
  localPendingCount,
  isSyncingLocal,
  onSignIn,
  onSignOut,
  onSyncLocalToCloud,
  onSaveCurrentNow,
  onLoadRecord,
  onDuplicateRecord,
  onDeleteRecord,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [docFilter, setDocFilter] = useState<DocFilter>('all');
  const [accountFilter, setAccountFilter] = useState<AccountFilter>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (accountFilter !== 'all' && rec.accountId !== accountFilter) return false;
      if (docFilter === 'pi' && !rec.exportedDocs.includes('pi')) return false;
      if (docFilter === 'sc' && !rec.exportedDocs.includes('sc')) return false;
      if (
        docFilter === 'both' &&
        !(rec.exportedDocs.includes('pi') && rec.exportedDocs.includes('sc'))
      ) {
        return false;
      }

      if (!q) return true;
      const productText = rec.products
        .map((p) => `${p.model} ${p.description}`)
        .join(' ')
        .toLowerCase();
      return (
        rec.piNumber.toLowerCase().includes(q) ||
        (rec.buyer?.name || '').toLowerCase().includes(q) ||
        (rec.shipping?.destinationPort || '').toLowerCase().includes(q) ||
        productText.includes(q)
      );
    });
  }, [records, searchQuery, docFilter, accountFilter]);

  if (!isOpen) return null;

  const handleLoginClick = async () => {
    setIsSigningIn(true);
    try {
      await onSignIn();
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleDeleteConfirm = async (record: QuotationRecord) => {
    setDeletingId(record.id);
    try {
      await onDeleteRecord(record);
      setConfirmDeleteId(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h2 id="history-modal-title" className="text-base font-semibold text-slate-900">
              报价历史记录 ({records.length})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              每次导出 PDF、打印或手动保存的 PI / SC 报价记录都会留档，支持一键载入复查或复制新建
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void onSaveCurrentNow()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              保存当前报价
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="关闭历史记录"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cloud Auth / Sync Bar */}
        <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          {user ? (
            <div className="flex items-center gap-2 text-slate-700">
              <Cloud className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              <span>云端数据库已同步</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-mono-tabular text-slate-500">{user.email}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-slate-600">
              <span>当前记录保存在本机浏览器</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>登录 Google 账号可跨设备云端持久化保存</span>
            </div>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {user && localPendingCount > 0 && (
              <button
                type="button"
                onClick={() => void onSyncLocalToCloud()}
                disabled={isSyncingLocal}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded hover:bg-slate-100 disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                {isSyncingLocal
                  ? '正在同步...'
                  : `同步本地 ${localPendingCount} 条记录到云端`}
              </button>
            )}

            {user ? (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 rounded hover:bg-slate-200/60 transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                退出登录
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleLoginClick()}
                disabled={isSigningIn}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-900 bg-white border border-slate-300 rounded hover:bg-slate-100 disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                {isSigningIn ? '登录中...' : 'Google 登录开启云同步'}
              </button>
            )}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="px-6 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索单号、客户名称、车型或目的港..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-slate-900"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md text-xs">
              {(
                [
                  { id: 'all', label: '全部单据' },
                  { id: 'pi', label: '含 PI' },
                  { id: 'sc', label: '含 SC' },
                  { id: 'both', label: 'PI + SC' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDocFilter(tab.id)}
                  className={`px-2.5 py-1 font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    docFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md text-xs">
              {(
                [
                  { id: 'all', label: '全部账户' },
                  { id: 'zhixun', label: '杭州智寻' },
                  { id: 'zhituoda', label: '香港智拓达' },
                  { id: 'yitong', label: '湖北易通' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAccountFilter(tab.id)}
                  className={`px-2.5 py-1 font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    accountFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Records List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {errorMessage && (
            <div className="mb-3 px-3.5 py-2.5 bg-red-50 border border-red-200 rounded-md text-xs text-red-700">
              {errorMessage}
            </div>
          )}

          {isLoading ? (
            <div className="space-y-2.5">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-20 bg-slate-50 border border-slate-200 rounded-md animate-pulse"
                />
              ))}
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm font-medium text-slate-700">
                {records.length === 0 ? '暂无历史报价记录' : '没有符合筛选条件的报价记录'}
              </p>
              <p className="text-xs text-slate-500">
                {records.length === 0
                  ? '点击「保存当前报价」或导出 PI / SC PDF，系统会自动归档到此处'
                  : '可尝试清空搜索关键词或切换筛选条件'}
              </p>
              {records.length === 0 && (
                <button
                  type="button"
                  onClick={() => void onSaveCurrentNow()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  保存当前报价为首条记录
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
              {filteredRecords.map((rec) => {
                const isCurrent = rec.id === activeRecordId;
                const accountProfile =
                  ACCOUNT_PROFILES[rec.accountId || 'zhixun'] || ACCOUNT_PROFILES.zhixun;
                const firstProduct = rec.products[0];
                const productSummary =
                  rec.products.length > 1
                    ? `${firstProduct?.model || firstProduct?.description || '车辆'} 等 ${rec.products.length} 项`
                    : firstProduct?.model || firstProduct?.description || '未填写产品';

                return (
                  <div
                    key={rec.id}
                    className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      isCurrent ? 'bg-slate-50/90' : 'bg-white hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="text-sm font-semibold text-slate-900 truncate">
                          {rec.buyer?.name?.trim() || '未填写客户名称'}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="text-xs font-mono-tabular text-slate-700">
                          {rec.piNumber}
                        </span>
                        {isCurrent && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span className="text-xs font-medium text-emerald-700">
                              当前编辑中
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="truncate max-w-[260px] text-slate-700">
                          {productSummary}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{rec.totalQuantity} 台</span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.shipping?.destinationPort || '目的港待定'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{accountProfile.shortName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.language.toUpperCase()}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatExportedLabel(rec)}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-slate-400">
                        <span className="font-mono-tabular">单据日期 {rec.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">
                          保存于 {formatDateTime(rec.updatedAtMs)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.storageSource === 'cloud' ? '云端' : '本地'}</span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col sm:items-end justify-between gap-2 shrink-0">
                      <div className="text-left sm:text-right">
                        <div className="text-sm font-bold font-mono-tabular text-slate-900">
                          {formatUsd(rec.totalAmount)}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono-tabular">
                          {rec.shipping?.shippingTerms || 'FOB'} · {formatPaymentLabel(rec)}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onLoadRecord(rec);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white bg-slate-900 rounded hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <FolderOpen className="w-3 h-3" />
                          载入查看
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDuplicateRecord(rec);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
                          title="复制客户与配置为一份新单据"
                        >
                          <CopyPlus className="w-3 h-3" />
                          复制新建
                        </button>

                        {confirmDeleteId === rec.id ? (
                          <button
                            type="button"
                            onClick={() => void handleDeleteConfirm(rec)}
                            disabled={deletingId === rec.id}
                            className="px-2.5 py-1.5 text-xs font-medium text-white bg-red-600 rounded hover:bg-red-700 disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {deletingId === rec.id ? '删除中' : '确认删除'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(rec.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 transition-colors cursor-pointer"
                            aria-label={`删除 ${rec.piNumber}`}
                            title="删除记录"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

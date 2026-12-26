import React, { useState, useEffect } from 'react';
import { X, Lock, ShieldCheck, KeyRound } from 'lucide-react';
import { playDetent } from '../utils/soundEngine';

interface ReviewGateModalProps {
  open: boolean;
  onClose: () => void;
}

export const ReviewGateModal: React.FC<ReviewGateModalProps> = ({ open, onClose }) => {
  const [passcode, setPasscode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim().toUpperCase() === 'JIUPAI-V6') {
      playDetent('switch');
      setUnlocked(true);
      setError('');
    } else {
      setError('演示口令校验未通过；公开展示版不内置真实财务底账，评估演示可输入 JIUPAI-V6。');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="九派公开展示版与审议层门禁说明"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0B08]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl border border-[#FBF9F5]/18 bg-[#14110D] p-6 text-[#FBF9F5] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#FBF9F5]/12 pb-4">
          <div className="flex items-center gap-2.5">
            {unlocked ? (
              <ShieldCheck className="h-5 w-5 text-[#8FC7A9]" aria-hidden="true" />
            ) : (
              <Lock className="h-5 w-5 text-[#D8A75E]" aria-hidden="true" />
            )}
            <div>
              <p className="font-mono-tabular text-[11px] tracking-widest text-[#8FC7A9]">
                P10–P12 · REVIEW & GOVERNANCE GATE
              </p>
              <h2 className="mt-0.5 font-serif-editorial text-xl font-semibold">
                {unlocked ? '审议层方法论与口径摘要（演示授权）' : '九派公开展示版 · 物理隔离声明'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭审议门禁窗口"
            className="p-1 text-[#A8A295] hover:text-[#FBF9F5] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!unlocked ? (
          <div className="mt-5 space-y-5">
            <p className="text-sm leading-relaxed text-[#DFDBD2]">
              当前站点为<strong className="text-[#FBF9F5]">九派公开展示版</strong>
              （已物理剥离敏感财务测算、BOM 采购单价与 2,523 条 L0 原子底账），保障国企形象与对外商务交流零泄密。
            </p>
            <p className="text-xs leading-relaxed text-[#A8A295]">
              投委会、国企评估团队及源裕兴运营团队请通过授权专网访问完整版审议工作台；如需预览 P10–P11 方法论框架与模型假设摘要，可输入演示口令解锁：
            </p>

            <form onSubmit={handleUnlock} className="space-y-3">
              <div className="flex gap-2">
                <label htmlFor="review-passcode" className="sr-only">输入审议层演示口令</label>
                <div className="relative flex-1">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9A9386]" />
                  <input
                    id="review-passcode"
                    type="text"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="输入授权口令（演示口令：JIUPAI-V6）"
                    className="w-full border border-[#FBF9F5]/20 bg-[#0D0B08] py-2 pl-9 pr-3 font-mono-tabular text-xs text-[#FBF9F5] placeholder:text-[#787166] focus:border-[#8FC7A9] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#2C4A3B] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#3A614D] cursor-pointer whitespace-nowrap"
                >
                  验证进入
                </button>
              </div>
              {error && <p role="alert" className="text-xs text-[#E05A47]">{error}</p>}
            </form>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-xs">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="border border-[#FBF9F5]/12 bg-[#0D0B08] p-3.5">
                <p className="font-mono-tabular text-[#8FC7A9]">P10 · DCF 模型口径复核基准</p>
                <p className="mt-1.5 leading-relaxed text-[#C8C1B4]">
                  采用高新技术企业 <span className="font-mono-tabular text-[#FBF9F5]">15%</span> 所得税率假设，并计入运营期末{' '}
                  <span className="font-mono-tabular text-[#FBF9F5]">2044 年</span> 固定资产残值与营运资金回收；G0b 甜高粱止损机制可有效保护基准线现金流下限。
                </p>
              </div>
              <div className="border border-[#FBF9F5]/12 bg-[#0D0B08] p-3.5">
                <p className="font-mono-tabular text-[#8FC7A9]">P11 · 证据分级与 L0 原子追踪</p>
                <p className="mt-1.5 leading-relaxed text-[#C8C1B4]">
                  全书数据实行 E1（合同/检测实测）→ E2（工程设计冻结）→ E3（市场敏感性推演）三级标识，授权版关联{' '}
                  <span className="font-mono-tabular text-[#FBF9F5]">2,523</span> 条 L0 原子账本与 5 组圆桌会诊情景。
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[#FBF9F5]/12 pt-4">
              <span className="text-[#9A9386]">
                完整底账与单价明细分存于物理隔离授权专网。
              </span>
              <button
                type="button"
                onClick={onClose}
                className="border border-[#FBF9F5]/20 px-4 py-1.5 text-xs hover:border-[#8FC7A9] cursor-pointer"
              >
                返回公开典籍
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

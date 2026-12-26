import React, { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, Lock, ArrowUpRight, Crosshair } from 'lucide-react';
import type {
  CorridorNode,
  ProcessUnit,
  SpecimenItem,
  FeaturedRole,
} from '../data/jiupaiData';
import { SpecimenSvgArt } from './SpecimenSvgArt';
import { playDetent } from '../utils/soundEngine';

export type DrawerPayload =
  | { kind: 'corridor'; data: CorridorNode }
  | { kind: 'unit'; data: ProcessUnit }
  | { kind: 'specimen'; data: SpecimenItem }
  | { kind: 'role'; data: FeaturedRole }
  | null;

interface DetailDrawerProps {
  payload: DrawerPayload;
  onClose: () => void;
  onFocusFlowNode: (code: string) => void;
  onTeleportStation: (anchor: string, name: string) => void;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({
  payload,
  onClose,
  onFocusFlowNode,
  onTeleportStation,
}) => {
  const [zoomed2x, setZoomed2x] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setZoomed2x(false);
    setImgError(false);
  }, [payload]);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [payload, onClose]);

  if (!payload) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="九派档案详情抽屉"
      className="fixed inset-0 z-50 flex justify-end bg-[#0D0B08]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#1A1713]/15 bg-[#F8F7F4] text-[#1A1713] shadow-2xl dark:border-[#FBF9F5]/14 dark:bg-[#12100C] dark:text-[#FBF9F5]"
      >
        {/* Top Drawer Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#1A1713]/10 bg-[#F8F7F4]/95 px-6 py-4 backdrop-blur-sm dark:border-[#FBF9F5]/12 dark:bg-[#12100C]/95">
          <span className="font-mono-tabular text-xs tracking-wider text-[#2C4A3B] dark:text-[#8FC7A9]">
            {payload.kind === 'specimen'
              ? `ACCESSION · ${payload.data.code}`
              : payload.kind === 'unit'
                ? `PROCESS UNIT · ${payload.data.code}`
                : payload.kind === 'corridor'
                  ? `CORRIDOR NODE · ${payload.data.id}`
                  : `ROLE DOSSIER · ${payload.data.code}`}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭档案抽屉"
            className="p-1.5 text-[#534E46] hover:text-[#1A1713] dark:text-[#A8A295] dark:hover:text-[#FBF9F5] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 p-6">
          {payload.kind === 'specimen' && (
            <>
              <div className="space-y-2">
                <div className="relative overflow-hidden border border-[#1A1713]/12 bg-[#EFECE5] dark:border-[#FBF9F5]/12 dark:bg-[#1A1713]">
                  <div
                    className={`transition-transform duration-500 ease-out ${
                      zoomed2x ? 'scale-[2] origin-center cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                    }`}
                    onClick={() => {
                      playDetent('zoom');
                      setZoomed2x((prev) => !prev);
                    }}
                  >
                    {payload.data.image && !imgError ? (
                      <img
                        src={payload.data.image}
                        alt={payload.data.name}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ) : (
                      <div className="aspect-[4/3] w-full">
                        <SpecimenSvgArt variant={payload.data.svgVariant ?? 'boiler'} />
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playDetent('zoom');
                      setZoomed2x((prev) => !prev);
                    }}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#0D0B08]/85 px-3 py-1.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#2C4A3B] cursor-pointer"
                  >
                    {zoomed2x ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                    <span>{zoomed2x ? '还原 1×' : '放大两倍 2×'}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#787166] dark:text-[#9A9386]">
                  {payload.data.hallLabel} · {payload.data.unitLabel}
                </p>
              </div>

              <div>
                <h2 className="font-serif-editorial text-2xl font-semibold">{payload.data.name}</h2>
                <p className="mt-1 text-sm text-[#534E46] dark:text-[#C8C1B4]">
                  {payload.data.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                  {payload.data.summary}
                </p>
              </div>

              <dl className="divide-y divide-[#1A1713]/10 border-y border-[#1A1713]/10 text-xs dark:divide-[#FBF9F5]/10 dark:border-[#FBF9F5]/10">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#787166] dark:text-[#9A9386]">配置数量 / 产能</dt>
                  <dd className="font-mono-tabular font-semibold">{payload.data.quantityText}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#787166] dark:text-[#9A9386]">装机功率</dt>
                  <dd className="font-mono-tabular font-semibold">
                    {payload.data.powerKw !== null ? `${payload.data.powerKw} kW` : '非动力终端标本'}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#787166] dark:text-[#9A9386]">执行标准与认证</dt>
                  <dd className="text-right font-medium">{payload.data.standard}</dd>
                </div>
              </dl>

              <div className="flex items-start gap-2.5 border border-[#2C4A3B]/25 bg-[#2C4A3B]/6 p-3.5 text-xs text-[#2C4A3B] dark:border-[#8FC7A9]/25 dark:bg-[#2C4A3B]/20 dark:text-[#8FC7A9]">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{payload.data.confidentialNote}</span>
              </div>
            </>
          )}

          {payload.kind === 'unit' && (
            <>
              <div>
                <p className="font-mono-tabular text-xs text-[#787166] dark:text-[#9A9386]">
                  Phase {payload.data.phase} · {payload.data.stageGate}
                </p>
                <h2 className="mt-1.5 font-serif-editorial text-2xl font-semibold">
                  {payload.data.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                  {payload.data.summary}
                </p>
              </div>

              <dl className="divide-y divide-[#1A1713]/10 border-y border-[#1A1713]/10 text-xs dark:divide-[#FBF9F5]/10 dark:border-[#FBF9F5]/10">
                {payload.data.specs.map((sp) => (
                  <div key={sp.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#787166] dark:text-[#9A9386]">{sp.label}</dt>
                    <dd className="text-right font-mono-tabular font-medium">{sp.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#787166] dark:text-[#9A9386]">安全与环保红线</dt>
                  <dd className="text-right font-medium text-[#B83B2A] dark:text-[#E05A47]">
                    {payload.data.safetyNote}
                  </dd>
                </div>
              </dl>

              {payload.data.flowCol !== undefined && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onFocusFlowNode(payload.data.code);
                  }}
                  className="inline-flex items-center gap-2 bg-[#2C4A3B] px-5 py-2.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#1A1713] cursor-pointer"
                >
                  <span>在 P05 五流耦合拓扑中聚光聚焦 {payload.data.code}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </>
          )}

          {payload.kind === 'corridor' && (
            <>
              <div>
                <p className="font-mono-tabular text-xs text-[#787166] dark:text-[#9A9386]">
                  {payload.data.enName} · {payload.data.roleLabel}
                </p>
                <h2 className="mt-1.5 font-serif-editorial text-2xl font-semibold">
                  {payload.data.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                  {payload.data.summary}
                </p>
              </div>
              <dl className="divide-y divide-[#1A1713]/10 border-y border-[#1A1713]/10 text-xs dark:divide-[#FBF9F5]/10 dark:border-[#FBF9F5]/10">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#787166] dark:text-[#9A9386]">{payload.data.metricLabel}</dt>
                  <dd className="font-mono-tabular font-semibold">{payload.data.metricValue}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[#787166] dark:text-[#9A9386]">江海联运航线说明</dt>
                  <dd className="mt-1 leading-relaxed">{payload.data.routeDetail}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[#787166] dark:text-[#9A9386]">国际认证与合规门槛</dt>
                  <dd className="mt-1 font-medium text-[#2C4A3B] dark:text-[#8FC7A9]">
                    {payload.data.compliance}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#787166] dark:text-[#9A9386]">驻场责任岗系</dt>
                  <dd className="text-right font-medium">{payload.data.linkedRole}</dd>
                </div>
              </dl>
            </>
          )}

          {payload.kind === 'role' && (
            <>
              <div>
                <p className="font-mono-tabular text-xs text-[#787166] dark:text-[#9A9386]">
                  {payload.data.department} · {payload.data.headcountNote}
                </p>
                <h2 className="mt-1.5 font-serif-editorial text-2xl font-semibold">
                  {payload.data.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                  {payload.data.duty}
                </p>
              </div>
              <div className="border-y border-[#1A1713]/10 py-4 text-xs dark:border-[#FBF9F5]/10">
                <p className="text-[#787166] dark:text-[#9A9386]">关键执业与认证对接项</p>
                <ul className="mt-2 space-y-1.5">
                  {payload.data.standards.map((st) => (
                    <li key={st} className="font-medium">
                      · {st}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTeleportStation(payload.data.stationAnchor, payload.data.stationName);
                }}
                className="inline-flex items-center gap-2 bg-[#2C4A3B] px-5 py-2.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#1A1713] cursor-pointer"
              >
                <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
                <span>瞬移至驻守现场：{payload.data.stationName}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

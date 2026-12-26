import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Globe, ArrowRight, Film } from 'lucide-react';
import { HERO_ACTS, type LangCode } from '../data/jiupaiData';
import { computeGlobalCarbonBaseline } from '../utils/monographLogic';
import { YuanyuxingHanziMark, SinotaoWordmark, YuanyuxingBrandLockup } from './YuanyuxingWordmark';
import { playDetent } from '../utils/soundEngine';

interface HeroCoverProps {
  soundOn: boolean;
  bootReplayNonce: number;
  onToggleSound: () => void;
  onEnterDirectory: () => void;
  onNavigate: (anchor: string) => void;
  onJumpInternational: (lang: LangCode) => void;
}

const TOTAL_DURATION_SEC = 28.4;

const CINEMATIC_ACTS = [
  {
    t0: 0,
    t1: 4.5,
    shortLabel: '00:00 农林源头',
    tag: 'ACT 01 / 农林源头',
    caption: '江汉—赣北甜高粱万亩源头，林木农余与糖醇联产第一公里',
    image: HERO_ACTS[0].image,
    targetAnchor: '#/corridors',
  },
  {
    t0: 4.5,
    t1: 8.5,
    shortLabel: '00:05 县域网络',
    tag: 'ACT 02 / 县域网络',
    caption: '十三座县域代工厂谷电错峰协同，卧式环模精准造粒',
    image: HERO_ACTS[1].image,
    targetAnchor: '#/basin',
  },
  {
    t0: 8.5,
    t1: 18.5,
    shortLabel: '00:09 九江主厂区',
    tag: 'ACT 03 / 九江主厂区',
    caption: '九江城西深水港主厂区沙盘，全要素质量平衡干基零残差',
    image: HERO_ACTS[2].image,
    targetAnchor: '#/campus',
  },
  {
    t0: 18.5,
    t1: 22.5,
    shortLabel: '00:19 终端走廊',
    tag: 'ACT 04 / 终端走廊',
    caption: '九江港江海联运出海，直抵东京与鹿特丹合规清洁能源走廊',
    image: HERO_ACTS[3].image,
    targetAnchor: '#/process',
  },
  {
    t0: 22.5,
    t1: TOTAL_DURATION_SEC,
    shortLabel: '00:23 负碳闭环',
    tag: 'ACT 05 / 负碳闭环',
    caption: 'ENplus A1 颗粒、71°Bx 糖浆与生物炭物理活化全链闭环',
    image: HERO_ACTS[4].image,
    targetAnchor: '#/specimens',
  },
];

export const HeroCover: React.FC<HeroCoverProps> = ({
  soundOn,
  bootReplayNonce,
  onToggleSound,
  onEnterDirectory,
  onNavigate,
  onJumpInternational,
}) => {
  const [veilVisible, setVeilVisible] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });
  const [heroReady, setHeroReady] = useState(false);
  const [heroTime, setHeroTime] = useState(0);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [carbon, setCarbon] = useState(() => computeGlobalCarbonBaseline());

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const lastTsRef = useRef<number>(0);

  // Stage 0: Full-Screen STE Pine-Green Boot Veil lift
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVeilVisible(false);
      setHeroReady(true);
      return;
    }
    setVeilVisible(true);
    setHeroReady(false);
    const t = window.setTimeout(() => {
      setVeilVisible(false);
      setHeroReady(true);
    }, 700);
    return () => window.clearTimeout(t);
  }, [bootReplayNonce]);

  // Global Carbon Real-Time Linear Extrapolation (1 Hz)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setCarbon(computeGlobalCarbonBaseline());
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // 28.4s 5-Act Cinematic Timeline Loop (rAF synced to local 4K video if loaded)
  useEffect(() => {
    let rafId = 0;
    lastTsRef.current = 0;

    const tick = (ts: number) => {
      if (!document.hidden) {
        if (!lastTsRef.current) lastTsRef.current = ts;
        const dt = Math.min(0.25, (ts - lastTsRef.current) / 1000);
        lastTsRef.current = ts;

        const vid = videoRef.current;
        if (videoUrl && vid && !vid.paused && !Number.isNaN(vid.currentTime)) {
          setHeroTime(vid.currentTime % TOTAL_DURATION_SEC);
        } else {
          setHeroTime((prev) => (prev + dt) % TOTAL_DURATION_SEC);
        }
      } else {
        lastTsRef.current = 0;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [videoUrl]);

  // Keep local 4K video audio muted state aligned with soundOn
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !soundOn;
    }
  }, [soundOn]);

  // Cleanup blob URL on unmount or video replacement
  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
    };
  }, [videoUrl]);

  const handleLoadLocalMp4 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    const nextUrl = URL.createObjectURL(file);
    setVideoUrl(nextUrl);
    setHeroTime(0);
    playDetent('switch');
  };

  const handleSeekAct = (idx: number) => {
    const target = CINEMATIC_ACTS[idx].t0 + 0.05;
    playDetent('zoom');
    setHeroTime(target);
    if (videoRef.current && videoUrl) {
      videoRef.current.currentTime = target;
      videoRef.current.play().catch(() => {});
    }
  };

  let activeActIdx = 0;
  for (let i = 0; i < CINEMATIC_ACTS.length; i++) {
    if (heroTime >= CINEMATIC_ACTS[i].t0) activeActIdx = i;
  }
  const activeAct = CINEMATIC_ACTS[activeActIdx];
  const secStr = String(Math.floor(heroTime)).padStart(2, '0');

  return (
    <>
      {/* =====================================================================
          STAGE 0: STE PINE-GREEN FULL-SCREEN BOOT VEIL
          ===================================================================== */}
      <div
        id="boot-veil"
        onClick={() => {
          setVeilVisible(false);
          setHeroReady(true);
        }}
        aria-hidden={!veilVisible}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-3.5 bg-[#1D372A] text-[#FBF9F5] transition-all duration-[650ms] ease-[cubic-bezier(0.33,0,0.12,1)] cursor-pointer ${
          veilVisible ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 -translate-y-2.5'
        }`}
      >
        <YuanyuxingHanziMark className="h-9 sm:h-10 w-auto text-[#FBF9F5]" />
        <SinotaoWordmark className="h-3.5 w-auto text-[#FBF9F5]/85" />
        <p className="mt-1 font-mono-tabular text-[11px] tracking-[0.22em] text-[#C2E2D0]">
          守正 · 开物 · 共生
        </p>
      </div>

      {/* =====================================================================
          STAGE 1: COFACTR-FAITHFUL ARCHITECTURAL OPENING SCREEN
          ===================================================================== */}
      <section
        id="cover"
        data-surface="dark"
        aria-label="源裕兴开机首屏"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0D0B08] text-[#FBF9F5]"
      >
        {/* Full-Bleed Ken Burns 5-Act Stage + Optional Local 4K MP4 Video */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              autoPlay
              loop
              muted={!soundOn}
              playsInline
              className="h-full w-full object-cover opacity-82"
            />
          ) : (
            CINEMATIC_ACTS.map((act, idx) => (
              <img
                key={act.tag}
                src={act.image}
                alt={act.caption}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-900 ease-[cubic-bezier(0.33,0,0.12,1)] ${
                  idx === activeActIdx ? 'opacity-72 hero-ken-burns' : 'opacity-0'
                }`}
              />
            ))
          )}

          {/* Measured atmospheric scrim for crisp 4.5:1+ editorial legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(13,11,8,0.58) 0%, rgba(13,11,8,0.34) 42%, rgba(13,11,8,0.82) 100%)',
            }}
          />
        </div>

        {/* Minimalist Floating Opening Top Bar: Official Yuanyuxing Wordmark + Sound/EN */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-6 py-5 sm:px-10 lg:px-12">
          <div className="inline-flex h-10 items-center border border-[#FBF9F5]/24 bg-[#131009]/85 px-4 text-[#FBF9F5] backdrop-blur-sm">
            <YuanyuxingBrandLockup compact />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                playDetent('tick');
                onJumpInternational('en');
              }}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 border border-[#FBF9F5]/28 bg-[#0D0B08]/50 px-3.5 text-xs text-[#FBF9F5]/90 transition-colors hover:border-[#FBF9F5] hover:bg-[#FBF9F5]/12 cursor-pointer whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5 text-[#C2E2D0]" aria-hidden="true" />
              <span>EN / 日本語</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? '关闭声景' : '开启声景'}
              className="inline-flex h-9 items-center gap-2 border border-[#FBF9F5]/36 bg-[#0D0B08]/55 px-3.5 text-xs text-[#FBF9F5] transition-colors hover:border-[#FBF9F5] hover:bg-[#FBF9F5]/14 cursor-pointer whitespace-nowrap"
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5 text-[#8FC7A9]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#C8C1B4]" aria-hidden="true" />
              )}
              <span>{soundOn ? '声景已开启' : '静音（点击开启声景）'}</span>
            </button>
          </div>
        </div>

        {/* Center 3-Column Cofactr Architectural Band + Full-Width 1px Hairline */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-6 py-8 sm:px-10 lg:px-12">
          {/* Row Above the Hairline */}
          <div className="grid grid-cols-1 items-end gap-8 pb-6 lg:grid-cols-[1fr_1.25fr_0.95fr] lg:gap-10">
            {/* Left Column: Investment Entity & Co-operator */}
            <div
              className={`space-y-3 transition-all duration-600 ease-[cubic-bezier(0.33,0,0.12,1)] ${
                heroReady ? 'opacity-100 translate-y-0 delay-75' : 'opacity-0 translate-y-2'
              }`}
            >
              <div>
                <p className="font-mono-tabular text-[10px] tracking-[0.12em] text-[#C2E2D0]">
                  PROJECT INVESTOR · 项目投资主体
                </p>
                <p className="mt-1 font-serif-editorial text-base font-semibold tracking-wide text-[#FBF9F5]">
                  九江市九派城乡发展集团
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-[10px] tracking-[0.12em] text-[#C2E2D0]">
                  OPERATING PARTNER · 合作运营方
                </p>
                <p className="mt-1 font-serif-editorial text-base font-semibold tracking-wide text-[#FBF9F5]">
                  源裕兴能源 STE
                </p>
              </div>
            </div>

            {/* Center Column: Primary Motto Title (CN Above, EN Below) */}
            <div
              className={`transition-all duration-600 ease-[cubic-bezier(0.33,0,0.12,1)] ${
                heroReady ? 'opacity-100 translate-y-0 delay-200' : 'opacity-0 translate-y-2'
              }`}
            >
              <h1 className="font-serif-editorial text-4xl font-semibold leading-[1.15] tracking-[0.08em] text-[#FBF9F5] sm:text-5xl xl:text-[3.35rem]">
                守正·开物·共生
              </h1>
              <p className="mt-2.5 font-mono-tabular text-xs font-medium tracking-[0.22em] text-[#FBF9F5]/80 sm:text-sm">
                INTEGRITY · CRAFT · SYMBIOSIS
              </p>
            </div>

            {/* Right Column: Intentional Architectural Negative Space Above Hairline */}
            <div aria-hidden="true" className="hidden lg:block" />
          </div>

          {/* Crisp Full-Width 1px White Horizontal Hairline */}
          <div
            className={`h-px w-full bg-[#FBF9F5]/65 transition-opacity duration-600 ${
              heroReady ? 'opacity-100 delay-200' : 'opacity-0'
            }`}
          />

          {/* Row Below the Hairline */}
          <div className="grid grid-cols-1 items-start gap-8 pt-6 lg:grid-cols-[1fr_1.25fr_0.95fr] lg:gap-10">
            {/* Left Column: Poetic Bilingual Subtitle */}
            <div
              className={`transition-all duration-600 ease-[cubic-bezier(0.33,0,0.12,1)] ${
                heroReady ? 'opacity-100 translate-y-0 delay-300' : 'opacity-0 translate-y-2'
              }`}
            >
              <p className="font-serif-editorial text-lg font-medium leading-snug tracking-wide text-[#FBF9F5] sm:text-xl">
                碳文明的东方道路与持续未来
              </p>
              <p className="mt-2 text-xs leading-relaxed tracking-wide text-[#FBF9F5]/75">
                The Eastern Path of Carbon Civilization and a Sustainable Future
              </p>
            </div>

            {/* Center Column: Summary + Solid Ivory "开启征程 →" Primary Action */}
            <div
              className={`transition-all duration-600 ease-[cubic-bezier(0.33,0,0.12,1)] ${
                heroReady ? 'opacity-100 translate-y-0 delay-300' : 'opacity-0 translate-y-2'
              }`}
            >
              <p className="max-w-[40ch] text-sm leading-[1.7] text-[#FBF9F5]/88">
                立足长江中下游九江城西深水枢纽，贯通甜高粱糖醇联产、13 座县域代工协同与日欧韩全球合规零碳走廊。
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => {
                    playDetent('switch');
                    onEnterDirectory();
                  }}
                  className="inline-flex h-10 items-center gap-2.5 bg-[#FBF9F5] px-7 text-sm font-semibold tracking-[0.1em] text-[#0D0B08] transition-colors hover:bg-[#C2E2D0] cursor-pointer whitespace-nowrap"
                >
                  <span>开启征程</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    onNavigate(activeAct.targetAnchor);
                  }}
                  className="border-b border-[#FBF9F5]/45 pb-0.5 text-xs tracking-wider text-[#FBF9F5]/85 transition-colors hover:border-[#C2E2D0] hover:text-[#C2E2D0] cursor-pointer whitespace-nowrap"
                >
                  直入本幕展厅
                </button>
              </div>
            </div>

            {/* Right Column: Global Carbon Real-Time Telemetry + Public-Safe Scope Anchor */}
            <div
              className={`transition-all duration-600 ease-[cubic-bezier(0.33,0,0.12,1)] ${
                heroReady ? 'opacity-100 translate-y-0 delay-500' : 'opacity-0 translate-y-2'
              }`}
            >
              <div
                aria-label="全球碳排放实时推算基准"
                className="mb-3 border-b border-[#FBF9F5]/18 pb-3"
              >
                <p className="font-mono-tabular text-[10px] tracking-[0.1em] text-[#C2E2D0]">
                  GLOBAL CARBON BASELINE · 全球碳排实时推算
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <div>
                    <span className="block text-[10px] text-[#FBF9F5]/62">
                      大气 CO₂ 浓度 (Mauna Loa)
                    </span>
                    <span className="font-mono-tabular text-sm font-semibold text-[#C2E2D0]">
                      {carbon.maunaLoaPpm.toFixed(2)} ppm
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#FBF9F5]/62">
                      本年全球累计排放 (推算)
                    </span>
                    <span className="font-mono-tabular text-sm font-semibold text-[#FFFFFF]">
                      {carbon.formattedTonnes}
                    </span>
                  </div>
                </div>
                <p className="mt-1.5 font-mono-tabular text-[10px] text-[#FBF9F5]/54">
                  {carbon.sourceLabel}
                </p>
              </div>

              <p className="text-xs leading-[1.7] text-[#FBF9F5]/82">
                191,693.4 t/yr 湿基闭环与干基 0.0 残差校验，13 座县域代工厂与 562 人全链编制，覆盖日欧韩三大清洁能源合规走廊。
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Minimal 5-Act Cinematic Timeline Scrubber */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-4 px-6 pb-6 pt-3 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-12">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-[11px] text-[#C8A14D]">
              <span>00:{secStr} / 00:28</span>
              <span aria-hidden="true">·</span>
              <span>{activeAct.tag}</span>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="载入本地 4K 宣传片（仅在浏览器本地播放）"
                className="ml-1 inline-flex items-center gap-1 border border-[#FBF9F5]/28 px-2 py-0.5 text-[10px] text-[#FBF9F5]/78 transition-colors hover:border-[#FBF9F5] hover:text-[#FBF9F5] cursor-pointer whitespace-nowrap"
              >
                <Film className="h-3 w-3" aria-hidden="true" />
                <span>{videoUrl ? '更换本地 4K 原片' : '载入 4K 原片'}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/*"
                onChange={handleLoadLocalMp4}
                className="sr-only"
              />
            </div>
            <p className="text-xs sm:text-sm text-[#FBF9F5]/90">{activeAct.caption}</p>
          </div>

          <div
            role="tablist"
            aria-label="开机五幕时间轴"
            className="grid w-full grid-cols-5 gap-2 lg:w-auto lg:grid-cols-5"
          >
            {CINEMATIC_ACTS.map((act, idx) => {
              const isActive = idx === activeActIdx;
              const pct =
                heroTime >= act.t1
                  ? 100
                  : heroTime <= act.t0
                    ? 0
                    : ((heroTime - act.t0) / (act.t1 - act.t0)) * 100;
              return (
                <button
                  key={act.tag}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSeekAct(idx)}
                  className="group flex flex-col gap-1.5 text-left cursor-pointer lg:w-[110px]"
                >
                  <div className="h-[2px] w-full overflow-hidden bg-[#FBF9F5]/22">
                    <div
                      className="h-full bg-[#C2E2D0] transition-[width] duration-100 ease-linear"
                      style={{ width: `${pct.toFixed(1)}%` }}
                    />
                  </div>
                  <span
                    className={`truncate font-mono-tabular text-[10px] transition-colors ${
                      isActive
                        ? 'text-[#FBF9F5] font-medium'
                        : 'text-[#FBF9F5]/55 group-hover:text-[#FBF9F5]/85'
                    }`}
                  >
                    {act.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

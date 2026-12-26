import { useState, useEffect, useCallback } from 'react';
import { Lock, Globe, Compass, Crosshair } from 'lucide-react';
import {
  PROCESS_UNITS,
  type LangCode,
  type ThemeMode,
} from './data/jiupaiData';
import {
  parseRouteFromHash,
  resolveTargetToPage,
  getPageMeta,
  type PageId,
} from './utils/routes';
import { TopNavBar } from './components/TopNavBar';
import { SpatialDepthRail } from './components/SpatialDepthRail';
import { CuratorialNavigator } from './components/CuratorialNavigator';
import { HeroCover } from './components/HeroCover';
import { HomeDirectorySection } from './components/HomeDirectorySection';
import { SpatialCorridorsSection } from './components/SpatialCorridorsSection';
import { ProcessStageGatesSection } from './components/ProcessStageGatesSection';
import { MaterialFlowSection } from './components/MaterialFlowSection';
import { SpecimenGallerySection } from './components/SpecimenGallerySection';
import { OrganizationSection } from './components/OrganizationSection';
import { InternationalAndAboutSection } from './components/InternationalAndAboutSection';
import { ExhibitionWingFooter } from './components/ExhibitionWingFooter';
import { DetailDrawer, type DrawerPayload } from './components/DetailDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ReviewGateModal } from './components/ReviewGateModal';
import { YuanyuxingBrandLockup } from './components/YuanyuxingWordmark';
import { setSoundEnabled, playDetent } from './utils/soundEngine';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parseRouteFromHash(window.location.hash),
  );

  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('jiupai_theme_mode_v6');
      if (saved === 'auto' || saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'auto';
  });

  // Default International Portal language to English per P09 review prescription
  const [lang, setLang] = useState<LangCode>('en');
  const [soundOn, setSoundOn] = useState(false);
  const [bootReplayNonce, setBootReplayNonce] = useState(0);

  // On Home (P00), track whether the dark opening screen or light directory is in view
  const [homeHeroInView, setHomeHeroInView] = useState(true);

  const [selectedFlowNode, setSelectedFlowNode] = useState<string | null>('U05');
  const [drawerPayload, setDrawerPayload] = useState<DrawerPayload>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);

  const [highlightedStation, setHighlightedStation] = useState<string | null>(null);
  const [teleportToast, setTeleportToast] = useState<string | null>(null);

  const pageMeta = getPageMeta(currentPage);

  // Sync browser Back/Forward hash changes
  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setCurrentPage(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync themeMode with <html class="dark">
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('jiupai_theme_mode_v6', themeMode);
    } catch {
      // ignore
    }
  }, [themeMode]);

  // Global ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Adaptive header contrast on P00 Home as user scrolls from dark Atrium into light Directory
  useEffect(() => {
    if (currentPage !== 'home') {
      setHomeHeroInView(false);
      return;
    }
    setHomeHeroInView(true);
    const heroEl = document.getElementById('cover');
    if (!heroEl) return;
    const obs = new IntersectionObserver(
      ([entry]) => setHomeHeroInView(entry.isIntersecting),
      { rootMargin: '-64px 0px 0px 0px', threshold: 0.05 },
    );
    obs.observe(heroEl);
    return () => obs.disconnect();
  }, [currentPage]);

  const pageUsesDarkSurface =
    currentPage === 'home' ? homeHeroInView : pageMeta.surface === 'dark';

  const isDarkHeader =
    themeMode === 'dark' ? true : themeMode === 'light' ? false : pageUsesDarkSurface;

  const navigateToPage = useCallback((page: PageId) => {
    const meta = getPageMeta(page);
    if (window.location.hash !== meta.hashPath) {
      window.history.pushState(null, '', meta.hashPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Accepts both multi-page hash routes (#/campus) and legacy section anchors (#level-L3, #flow)
  const handleNavigate = useCallback(
    (target: string) => {
      const targetPage = resolveTargetToPage(target);
      navigateToPage(targetPage);
    },
    [navigateToPage],
  );

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      return next;
    });
  }, []);

  const handleJumpInternational = useCallback(
    (targetLang: LangCode) => {
      setLang(targetLang);
      navigateToPage('international');
    },
    [navigateToPage],
  );

  const handleEnterDirectory = useCallback(() => {
    const dir = document.getElementById('home-directory');
    if (dir) {
      dir.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigateToPage('corridors');
    }
  }, [navigateToPage]);

  const handleReplayBoot = useCallback(() => {
    navigateToPage('home');
    setBootReplayNonce((n) => n + 1);
  }, [navigateToPage]);

  const handleSelectUnitCode = useCallback((code: string) => {
    const found = PROCESS_UNITS.find((u) => u.code === code);
    if (found) {
      setDrawerPayload({ kind: 'unit', data: found });
    }
  }, []);

  const handleFocusFlowNode = useCallback(
    (code: string) => {
      setSelectedFlowNode(code);
      navigateToPage('flow');
    },
    [navigateToPage],
  );

  const handleTeleportStation = useCallback(
    (anchor: string, stationName: string) => {
      const targetPage = resolveTargetToPage(anchor);
      navigateToPage(targetPage);
      setHighlightedStation(targetPage);
      setTeleportToast(`已跨页瞬移至驻守现场：${stationName}`);
      window.setTimeout(() => setHighlightedStation(null), 2400);
      window.setTimeout(() => setTeleportToast(null), 3200);
    },
    [navigateToPage],
  );

  const activeLevel =
    currentPage === 'corridors'
      ? 'L1'
      : currentPage === 'basin'
        ? 'L2'
        : currentPage === 'campus'
          ? 'L3'
          : currentPage === 'process' || currentPage === 'flow'
            ? 'L4'
            : currentPage === 'home'
              ? 'L1'
              : 'L5';

  const showTopNav = !(currentPage === 'home' && homeHeroInView);

  return (
    <div
      data-current-page={currentPage}
      className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1A1713] dark:bg-[#0D0B08] dark:text-[#FBF9F5]"
    >
      <TopNavBar
        activeSection={pageMeta.navGroup}
        isDarkHeader={isDarkHeader}
        overlayMode={currentPage === 'home'}
        hidden={!showTopNav}
        onOpenCommand={() => setCommandOpen(true)}
        onNavigate={handleNavigate}
      />

      {showTopNav && (
        <SpatialDepthRail
          activeLevel={activeLevel}
          isDarkSurface={isDarkHeader}
          onNavigate={handleNavigate}
        />
      )}

      <main data-current-page={currentPage} className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroCover
              soundOn={soundOn}
              bootReplayNonce={bootReplayNonce}
              onToggleSound={handleToggleSound}
              onEnterDirectory={handleEnterDirectory}
              onNavigate={handleNavigate}
              onJumpInternational={handleJumpInternational}
            />
            <HomeDirectorySection
              onNavigatePage={navigateToPage}
              onJumpInternational={handleJumpInternational}
              onNavigateLegacy={handleNavigate}
              onReplayBoot={handleReplayBoot}
            />
          </>
        )}

        {(currentPage === 'corridors' ||
          currentPage === 'basin' ||
          currentPage === 'campus') && (
          <SpatialCorridorsSection
            wing={currentPage}
            highlightedStation={highlightedStation}
            onInspectNode={(node) => setDrawerPayload({ kind: 'corridor', data: node })}
            onSelectUnit={handleSelectUnitCode}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'process' && (
          <ProcessStageGatesSection
            highlightedStation={highlightedStation}
            onInspectUnit={(unit) => setDrawerPayload({ kind: 'unit', data: unit })}
            onInspectSpecimen={(specimen) => setDrawerPayload({ kind: 'specimen', data: specimen })}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'flow' && (
          <MaterialFlowSection
            highlightedStation={highlightedStation}
            selectedNodeCode={selectedFlowNode}
            onSelectNodeCode={setSelectedFlowNode}
            onInspectUnit={(unit) => setDrawerPayload({ kind: 'unit', data: unit })}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'specimens' && (
          <SpecimenGallerySection
            highlightedStation={highlightedStation}
            onInspectSpecimen={(specimen) => setDrawerPayload({ kind: 'specimen', data: specimen })}
          />
        )}

        {currentPage === 'organization' && (
          <OrganizationSection
            onTeleportStation={handleTeleportStation}
            onInspectRole={(role) => setDrawerPayload({ kind: 'role', data: role })}
            onNavigate={handleNavigate}
          />
        )}

        {(currentPage === 'about' || currentPage === 'international') && (
          <InternationalAndAboutSection
            wing={currentPage}
            lang={lang}
            onChangeLang={setLang}
            onNavigate={handleNavigate}
            onOpenReviewGate={() => setReviewOpen(true)}
          />
        )}

        {/* Museum Exhibition Prev / Next Hall Transition Bar */}
        <ExhibitionWingFooter currentPage={currentPage} onNavigatePage={navigateToPage} />
      </main>

      {/* Footer with generous right padding so floating bottom-right 导览 never overlaps */}
      <footer className="border-t border-[#1A1713]/12 bg-[#EFECE5] text-[#534E46] dark:border-[#FBF9F5]/12 dark:bg-[#0B0907] dark:text-[#9A9386]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:pl-14 lg:pr-36">
          <div className="space-y-2.5">
            <YuanyuxingBrandLockup compact className="text-[#1A1713] dark:text-[#FBF9F5]" />
            <p className="font-serif-editorial text-sm font-semibold text-[#1A1713] dark:text-[#FBF9F5]">
              九江市九派城乡发展集团 × 源裕兴能源 STE · 九派全书（V6.0 多展厅数字工业博物馆）
            </p>
            <p className="text-xs">
              规划测算数据，不构成正式要约；公开展示版物理隔离商业底价与内部财务底账。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
            <button
              type="button"
              onClick={() => {
                playDetent('tick');
                navigateToPage('about');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#2C4A3B] dark:hover:text-[#8FC7A9] cursor-pointer whitespace-nowrap"
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>合作与关于 (P08)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playDetent('tick');
                handleJumpInternational('en');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#2C4A3B] dark:hover:text-[#8FC7A9] cursor-pointer whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>EN / International (P09)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playDetent('switch');
                setReviewOpen(true);
              }}
              className="inline-flex items-center gap-1.5 text-[#1A1713] hover:text-[#2C4A3B] dark:text-[#DFDBD2] dark:hover:text-[#8FC7A9] cursor-pointer whitespace-nowrap"
            >
              <Lock className="h-3.5 w-3.5 text-[#B88B4A]" aria-hidden="true" />
              <span>审议与运营入口</span>
            </button>
          </div>
        </div>
      </footer>

      {teleportToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 border border-[#5AA27D] bg-[#12100C]/95 px-4 py-2 text-xs font-medium text-[#FBF9F5] shadow-2xl"
        >
          <Crosshair className="h-3.5 w-3.5 text-[#8FC7A9]" aria-hidden="true" />
          <span>{teleportToast}</span>
        </div>
      )}

      {showTopNav && (
        <CuratorialNavigator
          currentPage={currentPage}
          themeMode={themeMode}
          onChangeThemeMode={setThemeMode}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          onNavigate={handleNavigate}
          onReplayBoot={handleReplayBoot}
          onOpenReviewGate={() => setReviewOpen(true)}
        />
      )}

      <DetailDrawer
        payload={drawerPayload}
        onClose={() => setDrawerPayload(null)}
        onFocusFlowNode={handleFocusFlowNode}
        onTeleportStation={handleTeleportStation}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleNavigate}
      />

      <ReviewGateModal open={reviewOpen} onClose={() => setReviewOpen(false)} />
    </div>
  );
}

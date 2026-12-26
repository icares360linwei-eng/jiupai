import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CORRIDOR_NODES,
  BASIN_HOTSPOTS,
  CAMPUS_HOTSPOTS,
  PROCESS_UNITS,
  SPECIMEN_ITEMS,
  CAMPUS_STAFFING,
  COUNTY_STAFFING,
  FEEDSTOCK_SLAGGING_MATRIX,
  INTL_COPY,
} from '../data/jiupaiData';
import {
  filterSpecimens,
  getSpotlightGraph,
  searchGlobalIndex,
  validatePublicHygiene,
  getStaffingTotals,
  simulateHydrology,
  simulateDeadband,
  simulateG0bStage,
  simulatePyrolysis,
  simulateBoiler,
  simulateMvr,
  classifySlaggingZone,
  computeGlobalCarbonBaseline,
} from './monographLogic';
import { buildPublicDossierMarkdown } from './exportBrief';
import {
  MUSEUM_PAGES,
  parseRouteFromHash,
  resolveTargetToPage,
  getAdjacentPages,
} from './routes';

test('staffing totals strictly equal 167 campus + 395 county = 562', () => {
  const totals = getStaffingTotals();
  assert.equal(totals.campus, 167);
  assert.equal(totals.county, 395);
  assert.equal(totals.total, 562);
});

test('public dataset contains zero leaked internal draft tokens or raw DB enums', () => {
  const bundle = JSON.stringify({
    CORRIDOR_NODES,
    BASIN_HOTSPOTS,
    CAMPUS_HOTSPOTS,
    PROCESS_UNITS,
    SPECIMEN_ITEMS,
    CAMPUS_STAFFING,
    COUNTY_STAFFING,
    FEEDSTOCK_SLAGGING_MATRIX,
    INTL_COPY,
  });
  const violations = validatePublicHygiene(bundle);
  assert.deepEqual(violations, []);
});

test('Yangtze hydrology simulation transitions cleanly between dry, normal, and flood regimes', () => {
  const jan = simulateHydrology(1);
  assert.equal(jan.regime, '枯水期');
  assert.equal(jan.maxVesselTon, 5000);
  assert.equal(jan.isSorghumHarvest, false);

  const jul = simulateHydrology(7);
  assert.equal(jul.regime, '丰水期');
  assert.equal(jul.maxVesselTon, 10000);
  assert.ok(jul.freightYuanPerTon < jan.freightYuanPerTon);

  const oct = simulateHydrology(10);
  assert.equal(oct.isSorghumHarvest, true);
});

test('13 satellite factories ±5% deadband detects baseline stability and cost breaches', () => {
  const base = simulateDeadband(28, 70, 45);
  assert.equal(base.marginDeltaPct, 0);
  assert.equal(base.inDeadband, true);

  const stressed = simulateDeadband(42, 35, 95);
  assert.equal(stressed.inDeadband, false);
  assert.ok(stressed.marginDeltaPct < -5);
});

test('G0b mechanical stop-loss toggle accurately switches 22 seasonal crew and 33,849 t/yr syrup', () => {
  const on = simulateG0bStage(true);
  assert.equal(on.campusHeadcount, 167);
  assert.equal(on.syrupOutputTons, 33849);

  const off = simulateG0bStage(false);
  assert.equal(off.campusHeadcount, 145);
  assert.equal(off.syrupOutputTons, 0);
  assert.equal(off.totalHeadcount, 540);
});

test('unit physics micro-labs (pyrolysis, 35 t/h boiler, 5-effect MVR) return monotonic engineering values', () => {
  const dryPyro = simulatePyrolysis(10);
  const wetPyro = simulatePyrolysis(30);
  assert.ok(dryPyro.thermalEfficiencyPct > wetPyro.thermalEfficiencyPct);
  assert.ok(dryPyro.syngasLhvMj > wetPyro.syngasLhvMj);

  const fullBoiler = simulateBoiler(35);
  assert.equal(fullBoiler.loadRatioPct, 100);
  assert.ok(fullBoiler.pmMgNm3 <= 10);
  assert.ok(fullBoiler.noxMgNm3 <= 50);

  const cleanMvr = simulateMvr(71, 48);
  const fouledMvr = simulateMvr(73, 156);
  assert.equal(cleanMvr.needsCip, false);
  assert.equal(fouledMvr.needsCip, true);
});

test('17 feedstocks AIxDT slagging classification covers all 4 routing zones cleanly', () => {
  assert.equal(FEEDSTOCK_SLAGGING_MATRIX.length, 17);
  assert.equal(classifySlaggingZone(0.05, 1420), 'enplus_a1');
  assert.equal(classifySlaggingZone(0.18, 1230), 'pyrolysis_opt');
  assert.equal(classifySlaggingZone(0.35, 1100), 'blend_watch');
  assert.equal(classifySlaggingZone(0.65, 940), 'slag_ban');
});

test('specimen filtering, spotlight graph, and global search operate accurately', () => {
  const safety = filterSpecimens(SPECIMEN_ITEMS, { hall: 'safety', unitCode: 'all', query: '', sortBy: 'default' });
  assert.equal(safety.length, 2);

  const u05 = getSpotlightGraph('U05', 'all', 'all');
  assert.equal(u05.inboundEdges.length, 1);
  assert.equal(u05.outboundEdges.length, 4);

  const hits = searchGlobalIndex('ENplus');
  assert.ok(hits.length > 0);
});

test('multi-page museum routing resolves hashes, legacy anchors, and adjacent halls accurately', () => {
  assert.equal(MUSEUM_PAGES.length, 10);
  assert.equal(parseRouteFromHash(''), 'home');
  assert.equal(parseRouteFromHash('#/'), 'home');
  assert.equal(parseRouteFromHash('#/campus'), 'campus');
  assert.equal(parseRouteFromHash('#/international'), 'international');

  assert.equal(resolveTargetToPage('#level-L1'), 'corridors');
  assert.equal(resolveTargetToPage('#level-L2'), 'basin');
  assert.equal(resolveTargetToPage('#level-L3'), 'campus');
  assert.equal(resolveTargetToPage('#process'), 'process');

  const adjCampus = getAdjacentPages('campus');
  assert.equal(adjCampus.prev?.id, 'basin');
  assert.equal(adjCampus.next?.id, 'process');
});

test('global carbon baseline and trilingual technical dossier exports are accurate and hygiene-clean', () => {
  const midYear = new Date(Date.UTC(2026, 6, 1, 0, 0, 0));
  const baseline = computeGlobalCarbonBaseline(midYear);
  assert.equal(baseline.maunaLoaPpm, 430.85);
  assert.ok(baseline.ytdGt > 20 && baseline.ytdGt < 23);
  assert.ok(baseline.formattedTonnes.endsWith('tCO₂'));

  for (const lang of ['en', 'zh', 'ja'] as const) {
    const md = buildPublicDossierMarkdown(lang);
    assert.ok(md.length > 400);
    assert.deepEqual(validatePublicHygiene(md), []);
  }
});



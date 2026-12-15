'use strict';
/* Difference engine: which differences are active at a difficulty, hit
   testing a click against them, and where a hint may point. A hint only
   ever names a quadrant, never the exact spot. */
(function buildDifferenceEngine() {
  const DIFFICULTIES = {
    casual: { id: 'casual', name: 'Casual', timeScale: 1.6, hints: 5, subset: 0.72, scoreScale: 1 },
    atelier: { id: 'atelier', name: 'Atelier', timeScale: 1, hints: 3, subset: 1, scoreScale: 1.5 },
    master: { id: 'master', name: 'Master', timeScale: 0.72, hints: 2, subset: 1, scoreScale: 2.2 },
  };

  function activeDifferencesFor(scene, difficultyId) {
    const diff = DIFFICULTIES[difficultyId] || DIFFICULTIES.atelier;
    const count = Math.max(4, Math.round(scene.differences.length * diff.subset));
    // Spread the subset evenly so a casual hunt still tours the whole picture.
    const picked = [];
    for (let i = 0; i < count; i++) {
      picked.push(scene.differences[Math.floor(i * scene.differences.length / count)]);
    }
    return picked;
  }
  function alteredIdsFor(activeDifferences) {
    return new Set(activeDifferences.map((d) => d.id));
  }
  function findDifferenceAt(activeDifferences, foundIds, x, y) {
    let best = null, bestDistance = Infinity;
    for (const d of activeDifferences) {
      if (foundIds.has(d.id)) continue;
      const distance = Math.hypot(x - d.x, y - d.y);
      if (distance <= d.r && distance < bestDistance) { best = d; bestDistance = distance; }
    }
    return best;
  }
  function alreadyFoundAt(activeDifferences, foundIds, x, y) {
    return activeDifferences.some((d) =>
      foundIds.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r);
  }
  function quadrantOfDifference(d) {
    const horizontal = d.x < Twinlight.PANEL_W / 2 ? 'left' : 'right';
    const vertical = d.y < Twinlight.PANEL_H / 2 ? 'top' : 'bottom';
    return { horizontal, vertical, name: vertical + '-' + horizontal };
  }
  function hintRingCentreFor(d) {
    // Centre the ring on the quadrant, nudged a little toward the difference,
    // so it helps without giving the exact spot away.
    const qx = d.x < Twinlight.PANEL_W / 2 ? Twinlight.PANEL_W * 0.25 : Twinlight.PANEL_W * 0.75;
    const qy = d.y < Twinlight.PANEL_H / 2 ? Twinlight.PANEL_H * 0.25 : Twinlight.PANEL_H * 0.75;
    return { x: qx + (d.x - qx) * 0.34, y: qy + (d.y - qy) * 0.34 };
  }
  function nextUnfoundDifference(activeDifferences, foundIds) {
    const remaining = activeDifferences.filter((d) => !foundIds.has(d.id));
    if (!remaining.length) return null;
    return remaining[Math.floor(Math.random() * remaining.length)];
  }
  function remainingCount(activeDifferences, foundIds) {
    return activeDifferences.filter((d) => !foundIds.has(d.id)).length;
  }
  function baseSecondsForScene(scene) {
    return 150 + scene.differences.length * 18;
  }

  Twinlight.Engine = {
    DIFFICULTIES, activeDifferencesFor, alteredIdsFor, findDifferenceAt,
    alreadyFoundAt, quadrantOfDifference, hintRingCentreFor,
    nextUnfoundDifference, remainingCount, baseSecondsForScene,
  };
})();

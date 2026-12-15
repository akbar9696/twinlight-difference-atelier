'use strict';
/* Campaign progress: scene order, unlocks, stars per scene and the
   localStorage save. Stars reward a fast, clean hunt. */
(function buildCampaignProgress() {
  const SAVE_KEY = 'twinlight-difference-atelier-v1';

  function freshProgress() {
    return { unlocked: 1, stars: {}, bestScore: {}, difficulty: 'atelier', muted: false };
  }
  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) return freshProgress();
      const parsed = JSON.parse(raw);
      const progress = Object.assign(freshProgress(), parsed);
      progress.unlocked = Math.max(1, Math.min(Twinlight.SCENES.length, progress.unlocked || 1));
      return progress;
    } catch (err) {
      return freshProgress();
    }
  }
  function saveProgress(progress) {
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch (err) { /* private mode */ }
  }
  function isSceneUnlocked(progress, sceneIndex) {
    return sceneIndex < progress.unlocked;
  }
  function starsForHunt(secondsLeft, hintsUsed, mistakes) {
    let stars = 1;
    if (secondsLeft > 45 && mistakes <= 3) stars = 2;
    if (secondsLeft > 100 && hintsUsed === 0 && mistakes <= 1) stars = 3;
    return stars;
  }
  function recordSceneWin(progress, sceneIndex, stars, score) {
    const scene = Twinlight.SCENES[sceneIndex];
    progress.stars[scene.id] = Math.max(progress.stars[scene.id] || 0, stars);
    progress.bestScore[scene.id] = Math.max(progress.bestScore[scene.id] || 0, score);
    progress.unlocked = Math.max(progress.unlocked,
      Math.min(Twinlight.SCENES.length, sceneIndex + 2));
    saveProgress(progress);
    return progress;
  }
  function totalStarsEarned(progress) {
    return Object.values(progress.stars).reduce((sum, n) => sum + n, 0);
  }
  function totalDifferencesInCampaign() {
    return Twinlight.SCENES.reduce((sum, s) => sum + s.differences.length, 0);
  }

  Twinlight.Campaign = {
    freshProgress, loadProgress, saveProgress, isSceneUnlocked,
    starsForHunt, recordSceneWin, totalStarsEarned, totalDifferencesInCampaign,
  };
})();

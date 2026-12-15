'use strict';
/* Main game loop and state machine: menu, playing, paused, won and lost.
   Panels are pre-painted to offscreen canvases (left original, right with
   the planted differences), then markers, hints and lenses draw on top.
   The ?shot=1..4 states boot into fixed mid-hunt moments for screenshots. */
(function bootTwinlightGame() {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const statusLine = document.getElementById('screen-reader-status');

  const game = {
    mode: 'menu', sceneIndex: 0, scene: Twinlight.SCENES[0],
    difficulty: 'atelier', difficultyName: 'Atelier',
    active: [], found: new Set(), foundAt: {}, wrongMarks: [],
    timeLeft: 0, timeTotal: 1, score: 0, streak: 0, bestStreak: 0,
    mistakes: 0, hintsLeft: 3, hintsUsed: 0, hint: null, toast: null,
    earnedStars: 0, buttons: [], frozen: false,
    pointer: { x: 0, y: 0, inside: false, side: 0, panelX: 308, panelY: 176 },
    crosshair: { visible: false, side: 0, x: 308, y: 176 },
    lensOn: false, lensToggled: false,
    leftCanvas: document.createElement('canvas'),
    rightCanvas: document.createElement('canvas'),
    progress: Twinlight.Campaign.loadProgress(),
  };
  game.leftCanvas.width = game.rightCanvas.width = Twinlight.PANEL_W;
  game.leftCanvas.height = game.rightCanvas.height = Twinlight.PANEL_H;
  game.difficulty = game.progress.difficulty || 'atelier';
  Twinlight.Audio.setMuted(!!game.progress.muted);

  function announce(message) { statusLine.textContent = message; }
  function showToast(text, now) {
    game.toast = { text, until: (now || performance.now()) + 2600 };
    announce(text);
  }
  function paintBothPanels() {
    const altered = Twinlight.Engine.alteredIdsFor(game.active);
    game.scene.paintScene(game.leftCanvas.getContext('2d'), new Set());
    game.scene.paintScene(game.rightCanvas.getContext('2d'), altered);
  }
  function startScene(sceneIndex, difficultyId) {
    game.sceneIndex = sceneIndex;
    game.scene = Twinlight.SCENES[sceneIndex];
    game.difficulty = difficultyId || game.difficulty;
    const diff = Twinlight.Engine.DIFFICULTIES[game.difficulty];
    game.difficultyName = diff.name;
    game.active = Twinlight.Engine.activeDifferencesFor(game.scene, game.difficulty);
    game.found = new Set(); game.foundAt = {}; game.wrongMarks = [];
    game.timeTotal = Math.round(Twinlight.Engine.baseSecondsForScene(game.scene) * diff.timeScale);
    game.timeLeft = game.timeTotal;
    game.score = 0; game.streak = 0; game.bestStreak = 0;
    game.mistakes = 0; game.hintsLeft = diff.hints; game.hintsUsed = 0;
    game.hint = null; game.toast = null; game.earnedStars = 0;
    game.mode = 'playing'; game.frozen = false;
    paintBothPanels();
    announce(game.scene.name + ': find ' + game.active.length + ' differences.');
  }
  function markDifference(side, x, y) {
    if (game.mode !== 'playing') return;
    const now = performance.now();
    const hit = Twinlight.Engine.findDifferenceAt(game.active, game.found, x, y);
    if (hit) {
      game.found.add(hit.id);
      game.foundAt[hit.id] = now;
      game.streak += 1;
      game.bestStreak = Math.max(game.bestStreak, game.streak);
      const diff = Twinlight.Engine.DIFFICULTIES[game.difficulty];
      const points = Math.round((100 + (game.streak - 1) * 40) * diff.scoreScale);
      game.score += points;
      Twinlight.Audio.playFindChime(game.streak);
      const remaining = Twinlight.Engine.remainingCount(game.active, game.found);
      showToast('✓ ' + hit.label + '  +' + points +
        (remaining ? '  ·  ' + remaining + ' left' : ''), now);
      if (remaining === 0) winScene();
      return;
    }
    if (Twinlight.Engine.alreadyFoundAt(game.active, game.found, x, y)) {
      showToast('Already marked — keep hunting!', now);
      return;
    }
    game.mistakes += 1;
    game.streak = 0;
    game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.wrongMarks.push({ side, x, y, at: now });
    Twinlight.Audio.playWrongBuzz();
    showToast('✗ Not a difference — minus 5 seconds', now);
    if (game.timeLeft <= 0) loseScene();
  }
  function useHint() {
    if (game.mode !== 'playing') return;
    if (game.hintsLeft <= 0) { showToast('No hints left — trust your eyes!'); return; }
    const target = Twinlight.Engine.nextUnfoundDifference(game.active, game.found);
    if (!target) return;
    game.hintsLeft -= 1; game.hintsUsed += 1; game.streak = 0;
    const centre = Twinlight.Engine.hintRingCentreFor(target);
    const quadrant = Twinlight.Engine.quadrantOfDifference(target);
    const now = performance.now();
    game.hint = {
      x: centre.x, y: centre.y, quadrant: quadrant.name,
      started: now, until: now + 4200,
    };
    Twinlight.Audio.playHintShimmer();
    showToast('💡 One hides in the ' + quadrant.name + ' quadrant', now);
  }
  function winScene() {
    game.mode = 'won';
    game.score += Math.round(game.timeLeft) * 5;
    game.earnedStars = Twinlight.Campaign.starsForHunt(
      game.timeLeft, game.hintsUsed, game.mistakes);
    Twinlight.Campaign.recordSceneWin(
      game.progress, game.sceneIndex, game.earnedStars, game.score);
    Twinlight.Audio.playWinFanfare();
    announce('Scene complete. ' + game.earnedStars + ' stars, score ' + game.score + '.');
  }
  function loseScene() {
    game.mode = 'lost';
    Twinlight.Audio.playWrongBuzz();
    announce('Time up in ' + game.scene.name + '.');
  }
  function togglePause() {
    if (game.mode === 'playing') game.mode = 'paused';
    else if (game.mode === 'paused') game.mode = 'playing';
  }
  function toggleSound() {
    const muted = Twinlight.Audio.setMuted(!Twinlight.Audio.isMuted());
    game.progress.muted = muted;
    Twinlight.Campaign.saveProgress(game.progress);
    if (!muted) { Twinlight.Audio.ensureAudioContext(); Twinlight.Audio.startAmbientPad(); }
    showToast(muted ? '🔇 Sound off' : '🔊 Sound on');
  }
  function pressButton(id) {
    Twinlight.Audio.ensureAudioContext();
    Twinlight.Audio.playClickTick();
    if (id === 'hint') useHint();
    else if (id === 'pause') togglePause();
    else if (id === 'resume') game.mode = 'playing';
    else if (id === 'lens') {
      game.lensToggled = !game.lensToggled;
      game.lensOn = game.lensToggled;
      game.pointer.inside = true;
    } else if (id === 'menu') {
      game.mode = 'menu'; game.frozen = false;
    } else if (id === 'start') {
      Twinlight.Audio.startAmbientPad();
      startScene(game.sceneIndex, game.difficulty);
    } else if (id === 'restart') {
      startScene(game.sceneIndex, game.difficulty);
    } else if (id === 'next') {
      startScene(Math.min(Twinlight.SCENES.length - 1, game.sceneIndex + 1), game.difficulty);
    } else if (id.startsWith('difficulty:')) {
      game.difficulty = id.split(':')[1];
      game.progress.difficulty = game.difficulty;
      Twinlight.Campaign.saveProgress(game.progress);
      startScene(game.sceneIndex, game.difficulty);
      game.mode = 'menu';
    } else if (id.startsWith('scene:')) {
      const index = Number(id.split(':')[1]);
      if (Twinlight.Campaign.isSceneUnlocked(game.progress, index)) {
        startScene(index, game.difficulty);
      }
    }
  }

  function drawFrame(now) {
    game.buttons = [];
    Twinlight.Hud.drawTopHud(ctx, game);
    const left = Twinlight.Hud.panelOrigin(0);
    const right = Twinlight.Hud.panelOrigin(1);
    ctx.drawImage(game.leftCanvas, left.x, left.y);
    ctx.drawImage(game.rightCanvas, right.x, right.y);
    for (const origin of [left, right]) {
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.6;
      ctx.strokeRect(origin.x - 1, origin.y - 1, Twinlight.PANEL_W + 2, Twinlight.PANEL_H + 2);
    }
    Twinlight.Hud.drawCentreDivider(ctx, game);
    Twinlight.Hud.drawHintPulse(ctx, game, now);
    Twinlight.Hud.drawFoundMarkers(ctx, game, now);
    Twinlight.Hud.drawWrongMarks(ctx, game, now);
    Twinlight.Hud.drawMagnifierLenses(ctx, game);
    Twinlight.Hud.drawKeyboardCrosshair(ctx, game);
    Twinlight.Hud.drawBottomStrip(ctx, game);
    Twinlight.Hud.drawToast(ctx, game, now);
    if (game.mode === 'menu') Twinlight.Hud.drawMenuOverlay(ctx, game);
    else if (game.mode === 'paused') Twinlight.Hud.drawPauseOverlay(ctx, game);
    else if (game.mode === 'won') Twinlight.Hud.drawWinOverlay(ctx, game);
    else if (game.mode === 'lost') Twinlight.Hud.drawLoseOverlay(ctx, game);
  }

  let lastTick = performance.now();
  function gameLoop(now) {
    const delta = Math.min(0.1, (now - lastTick) / 1000);
    lastTick = now;
    if (game.mode === 'playing' && !game.frozen) {
      game.timeLeft -= delta;
      if (game.timeLeft <= 0) { game.timeLeft = 0; loseScene(); }
    }
    drawFrame(now);
    requestAnimationFrame(gameLoop);
  }

  /* Deterministic screenshot states: real mid-hunt moments, frozen clock. */
  function bootScreenshotState(shot) {
    const plans = {
      1: { scene: 2, found: [0, 2, 3, 7], timeLeft: 132, score: 940, streak: 4, hintsLeft: 3 },
      2: { scene: 0, found: [2, 4, 5], timeLeft: 168, score: 620, streak: 2, hintsLeft: 2, hint: true },
      3: { scene: 1, found: [0, 1, 3, 4, 7], timeLeft: 154, score: 1110, streak: 3, hintsLeft: 3, lens: [122, 242] },
      4: { scene: 5, found: [0, 1, 2, 3, 4, 5, 7, 8], timeLeft: 24, score: 1980, streak: 5, hintsLeft: 1 },
    };
    const plan = plans[shot];
    if (!plan) return false;
    game.progress.unlocked = Twinlight.SCENES.length;
    game.progress.stars = { 'dawn-harbor': 3, greenhouse: 2, 'night-market': 2,
      'alpine-observatory': 1, 'desert-oasis': 1 };
    startScene(plan.scene, 'atelier');
    const now = performance.now();
    plan.found.forEach((index, order) => {
      const d = game.active[index];
      game.found.add(d.id);
      game.foundAt[d.id] = now - 4000 - order * 500;
    });
    game.timeLeft = plan.timeLeft;
    game.score = plan.score;
    game.streak = plan.streak;
    game.hintsLeft = plan.hintsLeft;
    game.frozen = true;
    if (plan.hint) {
      const target = game.active[0];
      const centre = Twinlight.Engine.hintRingCentreFor(target);
      game.hint = {
        x: centre.x, y: centre.y,
        quadrant: Twinlight.Engine.quadrantOfDifference(target).name,
        started: now - 260, until: now + 60000,
      };
      game.toast = { text: '💡 One hides in the top-right quadrant', until: now + 60000 };
    }
    if (plan.lens) {
      game.lensOn = true; game.lensToggled = true;
      game.pointer.inside = true;
      game.pointer.panelX = plan.lens[0];
      game.pointer.panelY = plan.lens[1];
      game.toast = { text: '🔍 Magnifier: compare both panels at 2×', until: now + 60000 };
    }
    if (shot === 1) {
      game.toast = { text: '✓ the cat shifted on its crate  +340  ·  5 left', until: now + 60000 };
    }
    if (shot === 4) {
      game.toast = { text: '⏰ 24 seconds — 4 differences still hiding!', until: now + 60000 };
    }
    return true;
  }

  Twinlight.Input.attachInputHandlers(canvas, game, {
    markDifference, useHint, togglePause, toggleSound, pressButton,
  });
  const query = new URLSearchParams(window.location.search);
  const sceneParam = Number(query.get('scene'));
  if (sceneParam >= 1 && sceneParam <= Twinlight.SCENES.length) {
    game.progress.unlocked = Twinlight.SCENES.length;
    startScene(sceneParam - 1, game.difficulty);
  } else if (!bootScreenshotState(Number(query.get('shot')))) {
    startScene(0, game.difficulty);
    game.mode = 'menu';
    // Behind the menu both panels show the untouched painting.
    game.scene.paintScene(game.rightCanvas.getContext('2d'), new Set());
  }
  canvas.focus();
  requestAnimationFrame(gameLoop);
})();

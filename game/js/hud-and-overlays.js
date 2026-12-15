'use strict';
/* HUD and overlays: the slim top bar with the huge remaining counter, the
   timer bar that reddens, found pips, the campaign strip along the bottom,
   markers, hint rings, magnifier lenses and every overlay screen. */
(function buildHudAndOverlays() {
  const P = Twinlight.Paint;
  const LAYOUT = {
    width: 1280, height: 480, hudH: 62,
    leftPanel: { x: 10, y: 70 }, rightPanel: { x: 654, y: 70 },
    bottomY: 430,
  };
  const CREAM = '#fff3d6', GOLD = '#ffd166', TEAL = '#2ee6c8', INK = '#0d1526';

  function panelOrigin(side) {
    return side === 0 ? LAYOUT.leftPanel : LAYOUT.rightPanel;
  }
  function formatClock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function drawButton(ctx, game, id, x, y, w, h, label, active) {
    P.paintRoundedRect(ctx, x, y, w, h, 9, active ? '#2a7f6e' : '#22345c');
    ctx.strokeStyle = active ? TEAL : 'rgba(255,243,214,0.45)'; ctx.lineWidth = 1.8;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = CREAM; ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2 + 1);
    game.buttons.push({ id, x, y, w, h });
  }
  function drawTopHud(ctx, game) {
    ctx.fillStyle = INK; ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
    const grad = ctx.createLinearGradient(0, 0, 0, LAYOUT.hudH);
    grad.addColorStop(0, '#1b2a4d'); grad.addColorStop(1, '#111c36');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.hudH);
    ctx.fillStyle = GOLD; ctx.fillRect(0, LAYOUT.hudH - 2, LAYOUT.width, 2);
    // Title block, left.
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = GOLD; ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText('TWINLIGHT', 16, 27);
    ctx.fillStyle = CREAM; ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Difference Atelier', 16, 49);
    ctx.fillStyle = 'rgba(255,243,214,0.75)'; ctx.font = '14px Georgia, serif';
    ctx.fillText(game.scene.name, 196, 25);
    // The huge remaining counter, centre: readable shrunk to a thumbnail.
    const remaining = game.active.length - game.found.size;
    P.paintRoundedRect(ctx, 522, 5, 236, 52, 12, '#7a2e35');
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2.4; ctx.strokeRect(524, 7, 232, 48);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 40px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(remaining + ' LEFT', 640, 46);
    // Found pips under the scene name.
    game.active.forEach((d, i) => {
      const found = game.found.has(d.id);
      P.paintCircle(ctx, 204 + i * 21, 46, 6.4, found ? TEAL : 'rgba(255,243,214,0.28)');
      if (found) {
        ctx.fillStyle = INK; ctx.font = 'bold 9px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('✓', 204 + i * 21, 49);
      }
    });
    // Timer, score and streak, right.
    const urgent = game.timeLeft < 30 && game.mode === 'playing';
    ctx.textAlign = 'right';
    ctx.fillStyle = urgent ? '#ff6b6b' : CREAM;
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText(formatClock(game.timeLeft), 1028, 34);
    const frac = Math.max(0, Math.min(1, game.timeLeft / game.timeTotal));
    P.paintRoundedRect(ctx, 776, 42, 252, 12, 6, 'rgba(255,243,214,0.2)');
    P.paintRoundedRect(ctx, 776, 42, Math.max(12, 252 * frac), 12, 6,
      urgent ? '#ff4757' : (frac < 0.35 ? '#ffb703' : TEAL));
    ctx.textAlign = 'left'; ctx.fillStyle = CREAM;
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText('SCORE ' + game.score, 1036, 27);
    ctx.fillStyle = game.streak >= 2 ? '#ffb703' : 'rgba(255,243,214,0.7)';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText(game.streak >= 2 ? '🔥 STREAK ×' + game.streak : 'streak ×' + game.streak, 1036, 50);
    drawButton(ctx, game, 'hint', 776, 6, 104, 30, '💡 HINT ' + game.hintsLeft, false);
    drawButton(ctx, game, 'pause', 888, 6, 52, 30, '❚❚', game.mode === 'paused');
    drawButton(ctx, game, 'lens', 1168, 6, 96, 30, '🔍 LENS', game.lensOn);
    drawButton(ctx, game, 'menu', 1168, 40, 96, 18, 'MENU', false);
  }
  function drawCentreDivider(ctx, game) {
    ctx.fillStyle = '#16233f'; ctx.fillRect(628, 70, 24, Twinlight.PANEL_H);
    ctx.fillStyle = GOLD; ctx.fillRect(638, 70, 3, Twinlight.PANEL_H);
    P.paintCircle(ctx, 640, 246, 17, '#7a2e35');
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(640, 246, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center'; ctx.fillText('VS', 640, 251);
    for (const dotY of [104, 140, 176, 316, 352, 388]) {
      P.paintCircle(ctx, 640, dotY, 3.2, 'rgba(255,209,102,0.65)');
    }
    void game;
  }
  function drawBottomStrip(ctx, game) {
    ctx.fillStyle = '#111c36'; ctx.fillRect(0, LAYOUT.bottomY, LAYOUT.width, 50);
    ctx.fillStyle = GOLD; ctx.fillRect(0, LAYOUT.bottomY, LAYOUT.width, 2);
    ctx.textAlign = 'left'; ctx.fillStyle = CREAM;
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('Scene ' + (game.sceneIndex + 1) + ' / ' + Twinlight.SCENES.length +
      ' · ' + game.difficultyName, 16, LAYOUT.bottomY + 21);
    ctx.font = '13px Georgia, serif'; ctx.fillStyle = 'rgba(255,243,214,0.75)';
    ctx.fillText('Click either picture · H hint · Shift lens · Arrows + Enter · P pause · M sound',
      16, LAYOUT.bottomY + 40);
    // Campaign map strip: six scene chips with locks and stars.
    Twinlight.SCENES.forEach((scene, i) => {
      const x = 596 + i * 112, y = LAYOUT.bottomY + 7, w = 104, h = 36;
      const unlocked = Twinlight.Campaign.isSceneUnlocked(game.progress, i);
      const current = i === game.sceneIndex;
      P.paintRoundedRect(ctx, x, y, w, h, 8,
        current ? '#7a2e35' : (unlocked ? '#22345c' : '#1a2438'));
      ctx.strokeStyle = current ? GOLD : 'rgba(255,243,214,0.35)'; ctx.lineWidth = current ? 2.4 : 1.4;
      ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
      ctx.fillStyle = unlocked ? CREAM : 'rgba(255,243,214,0.45)';
      ctx.font = 'bold 12.5px Georgia, serif'; ctx.textAlign = 'center';
      const shortName = scene.name.replace(' Conservatory', '').replace(' Lanterns', '')
        .replace(' Caravan', '').replace(' Lagoon', '');
      ctx.fillText((unlocked ? '' : '🔒 ') + shortName, x + w / 2, y + 15);
      const stars = game.progress.stars[scene.id] || 0;
      ctx.fillStyle = GOLD; ctx.font = '12.5px Georgia, serif';
      ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars) +
        '  ' + scene.differences.length + ' diffs', x + w / 2, y + 30);
      if (unlocked) game.buttons.push({ id: 'scene:' + i, x, y, w, h });
    });
  }
  function drawFoundMarkers(ctx, game, now) {
    game.active.forEach((d, index) => {
      if (!game.found.has(d.id)) return;
      const age = now - (game.foundAt[d.id] || 0);
      const pop = age < 380 ? 1 + Math.sin(age / 380 * Math.PI) * 0.45 : 1;
      for (const side of [0, 1]) {
        const origin = panelOrigin(side);
        const x = origin.x + d.x, y = origin.y + d.y, r = Math.max(24, d.r * 0.78) * pop;
        ctx.strokeStyle = 'rgba(10,10,20,0.75)'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = GOLD; ctx.lineWidth = 4.6;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = TEAL; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, r - 5, 0, Math.PI * 2); ctx.stroke();
        const badgeX = x + r * 0.78, badgeY = y - r * 0.78;
        P.paintCircle(ctx, badgeX, badgeY, 13, '#7a2e35');
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(badgeX, badgeY, 13, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 14px Georgia, serif';
        ctx.textAlign = 'center'; ctx.fillText(String(index + 1), badgeX, badgeY + 5);
      }
    });
  }
  function drawHintPulse(ctx, game, now) {
    if (!game.hint || now > game.hint.until) return;
    const phase = ((now - game.hint.started) % 900) / 900;
    for (const side of [0, 1]) {
      const origin = panelOrigin(side);
      const x = origin.x + game.hint.x, y = origin.y + game.hint.y;
      const r = 118 - phase * 52;
      ctx.strokeStyle = 'rgba(10,10,20,0.6)'; ctx.lineWidth = 9;
      ctx.setLineDash([14, 10]);
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = TEAL; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'center';
      const labelY = Math.max(origin.y + 22, y - r - 10);
      const label = '💡 ' + game.hint.quadrant + ' quadrant';
      const labelW = ctx.measureText(label).width + 22;
      P.paintRoundedRect(ctx, x - labelW / 2, labelY - 19, labelW, 26, 9, 'rgba(13,21,38,0.88)');
      ctx.fillStyle = TEAL;
      ctx.fillText(label, x, labelY);
    }
  }
  function drawWrongMarks(ctx, game, now) {
    game.wrongMarks = game.wrongMarks.filter((m) => now - m.at < 750);
    for (const mark of game.wrongMarks) {
      const age = (now - mark.at) / 750;
      const origin = panelOrigin(mark.side);
      const x = origin.x + mark.x, y = origin.y + mark.y;
      ctx.strokeStyle = 'rgba(255,71,87,' + (1 - age) + ')'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      const s = 15 + age * 9;
      ctx.beginPath();
      ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
      ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,71,87,' + (0.7 - age * 0.7) + ')'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(x, y, 22 + age * 34, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,120,130,' + (1 - age) + ')';
      ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('−5s', x, y - 34 - age * 18);
    }
  }
  function drawMagnifierLenses(ctx, game) {
    if (!game.lensOn || !game.pointer.inside) return;
    const lensR = 86;
    for (const side of [0, 1]) {
      const origin = panelOrigin(side);
      const cx = origin.x + game.pointer.panelX, cy = origin.y + game.pointer.panelY;
      const source = side === 0 ? game.leftCanvas : game.rightCanvas;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, lensR, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(source,
        game.pointer.panelX - lensR / 2, game.pointer.panelY - lensR / 2, lensR, lensR,
        cx - lensR, cy - lensR, lensR * 2, lensR * 2);
      ctx.restore();
      ctx.strokeStyle = 'rgba(10,10,20,0.8)'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(cx, cy, lensR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = GOLD; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.arc(cx, cy, lensR, 0, Math.PI * 2); ctx.stroke();
      P.paintCircle(ctx, cx, cy, 3.4, '#ff4757');
      ctx.fillStyle = GOLD; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('2×', cx, cy - lensR - 9);
    }
  }
  function drawKeyboardCrosshair(ctx, game) {
    if (!game.crosshair.visible) return;
    const origin = panelOrigin(game.crosshair.side);
    const x = origin.x + game.crosshair.x, y = origin.y + game.crosshair.y;
    ctx.strokeStyle = 'rgba(10,10,20,0.8)'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2); ctx.stroke();
    P.paintLine(ctx, x - 38, y, x - 14, y, '#ffffff', 3.4);
    P.paintLine(ctx, x + 14, y, x + 38, y, '#ffffff', 3.4);
    P.paintLine(ctx, x, y - 38, x, y - 14, '#ffffff', 3.4);
    P.paintLine(ctx, x, y + 14, x, y + 38, '#ffffff', 3.4);
  }
  function drawToast(ctx, game, now) {
    if (!game.toast || now > game.toast.until) return;
    ctx.font = 'bold 21px Georgia, serif';
    const w = ctx.measureText(game.toast.text).width + 44;
    P.paintRoundedRect(ctx, 640 - w / 2, 382, w, 40, 12, 'rgba(13,21,38,0.92)');
    ctx.strokeStyle = TEAL; ctx.lineWidth = 2.2;
    ctx.strokeRect(640 - w / 2 + 1, 383, w - 2, 38);
    ctx.fillStyle = CREAM; ctx.textAlign = 'center';
    ctx.fillText(game.toast.text, 640, 409);
  }
  function overlayPanel(ctx, title, subtitle) {
    ctx.fillStyle = 'rgba(8,12,26,0.78)'; ctx.fillRect(0, 0, 1280, 480);
    P.paintRoundedRect(ctx, 300, 52, 680, 376, 20, '#16233f');
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.strokeRect(302, 54, 676, 372);
    ctx.textAlign = 'center'; ctx.fillStyle = GOLD;
    ctx.font = 'bold 42px Georgia, serif'; ctx.fillText(title, 640, 116);
    ctx.fillStyle = CREAM; ctx.font = 'italic 19px Georgia, serif';
    ctx.fillText(subtitle, 640, 148);
  }
  function drawMenuOverlay(ctx, game) {
    overlayPanel(ctx, 'TWINLIGHT', 'Difference Atelier — six paintings, ' +
      Twinlight.Campaign.totalDifferencesInCampaign() + ' hidden differences');
    ctx.fillStyle = CREAM; ctx.font = '17px Georgia, serif';
    ctx.fillText('Two near-identical pictures. Click every difference on either side.', 640, 186);
    ctx.fillText('Wrong clicks cost 5 seconds. Hints name a quadrant, never the spot.', 640, 212);
    ['casual', 'atelier', 'master'].forEach((id, i) => {
      const d = Twinlight.Engine.DIFFICULTIES[id];
      drawButton(ctx, game, 'difficulty:' + id, 372 + i * 184, 236, 168, 48,
        d.name + ' · ' + d.hints + ' hints', game.difficulty === id);
    });
    ctx.font = '14px Georgia, serif'; ctx.fillStyle = 'rgba(255,243,214,0.8)';
    ctx.fillText('Casual: fewer differences, more time · Atelier: the full hunt · Master: clock pressure',
      640, 308);
    drawButton(ctx, game, 'start', 500, 330, 280, 58, '▶  START THE HUNT', true);
    ctx.fillStyle = GOLD; ctx.font = '16px Georgia, serif';
    ctx.fillText('★ ' + Twinlight.Campaign.totalStarsEarned(game.progress) + ' / 18 stars earned' +
      '   ·   Shift = magnifier · H = hint · P = pause · M = sound', 640, 416);
  }
  function drawPauseOverlay(ctx, game) {
    overlayPanel(ctx, 'PAUSED', game.scene.name + ' — the clock is holding its breath');
    drawButton(ctx, game, 'resume', 500, 210, 280, 56, '▶  RESUME', true);
    drawButton(ctx, game, 'restart', 500, 282, 280, 48, '↻  RESTART SCENE', false);
    drawButton(ctx, game, 'menu', 500, 344, 280, 48, '⌂  CAMPAIGN MENU', false);
  }
  function drawWinOverlay(ctx, game) {
    overlayPanel(ctx, 'SCENE COMPLETE!', game.scene.name + ' — every difference found');
    ctx.fillStyle = GOLD; ctx.font = '54px Georgia, serif';
    ctx.fillText('★'.repeat(game.earnedStars) + '☆'.repeat(3 - game.earnedStars), 640, 222);
    ctx.fillStyle = CREAM; ctx.font = '20px Georgia, serif';
    ctx.fillText('Score ' + game.score + '   ·   ' + formatClock(game.timeLeft) + ' to spare' +
      '   ·   ' + game.mistakes + ' mistakes   ·   ' + game.hintsUsed + ' hints', 640, 264);
    if (game.sceneIndex < Twinlight.SCENES.length - 1) {
      drawButton(ctx, game, 'next', 470, 300, 340, 58,
        '▶  NEXT: ' + Twinlight.SCENES[game.sceneIndex + 1].name, true);
    } else {
      ctx.fillStyle = GOLD; ctx.font = 'bold 24px Georgia, serif';
      ctx.fillText('🏆 The whole atelier is yours, master of twin light!', 640, 330);
    }
    drawButton(ctx, game, 'menu', 540, 372, 200, 42, '⌂  MENU', false);
  }
  function drawLoseOverlay(ctx, game) {
    const remaining = game.active.length - game.found.size;
    overlayPanel(ctx, 'TIME UP', remaining + ' difference' + (remaining === 1 ? '' : 's') +
      ' stayed hidden in ' + game.scene.name);
    ctx.fillStyle = CREAM; ctx.font = '19px Georgia, serif';
    ctx.fillText('Score ' + game.score + ' — the paintings keep their secrets a little longer.', 640, 216);
    drawButton(ctx, game, 'restart', 470, 262, 340, 58, '↻  HUNT AGAIN', true);
    drawButton(ctx, game, 'menu', 540, 340, 200, 46, '⌂  MENU', false);
  }

  Twinlight.Hud = {
    LAYOUT, panelOrigin, formatClock, drawTopHud, drawCentreDivider,
    drawBottomStrip, drawFoundMarkers, drawHintPulse, drawWrongMarks,
    drawMagnifierLenses, drawKeyboardCrosshair, drawToast,
    drawMenuOverlay, drawPauseOverlay, drawWinOverlay, drawLoseOverlay,
  };
})();

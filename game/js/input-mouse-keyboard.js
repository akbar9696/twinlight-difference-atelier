'use strict';
/* Input: mouse clicks on either panel, the Shift magnifier, and a full
   keyboard hunt (arrows/WASD move the crosshair, Tab swaps panel,
   Enter/Space marks, H hints, P pauses, M mutes, L toggles the lens). */
(function buildInputHandlers() {
  function canvasPoint(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * 1280 / rect.width,
      y: (event.clientY - rect.top) * 480 / rect.height,
    };
  }
  function panelAtPoint(game, x, y) {
    for (const side of [0, 1]) {
      const origin = Twinlight.Hud.panelOrigin(side);
      const px = x - origin.x, py = y - origin.y;
      if (px >= 0 && px < Twinlight.PANEL_W && py >= 0 && py < Twinlight.PANEL_H) {
        return { side, panelX: px, panelY: py };
      }
    }
    return null;
  }
  function buttonAtPoint(game, x, y) {
    for (let i = game.buttons.length - 1; i >= 0; i--) {
      const b = game.buttons[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
    }
    return null;
  }
  function attachInputHandlers(canvas, game, actions) {
    canvas.addEventListener('pointermove', (event) => {
      const point = canvasPoint(canvas, event);
      const panel = panelAtPoint(game, point.x, point.y);
      game.pointer.x = point.x; game.pointer.y = point.y;
      game.pointer.inside = !!panel;
      if (panel) {
        game.pointer.side = panel.side;
        game.pointer.panelX = panel.panelX;
        game.pointer.panelY = panel.panelY;
      }
      game.lensOn = game.lensToggled || event.shiftKey;
    });
    canvas.addEventListener('pointerleave', () => { game.pointer.inside = false; });
    canvas.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      canvas.focus();
      Twinlight.Audio.ensureAudioContext();
      const point = canvasPoint(canvas, event);
      const button = buttonAtPoint(game, point.x, point.y);
      if (button) { actions.pressButton(button.id); return; }
      const panel = panelAtPoint(game, point.x, point.y);
      if (panel && game.mode === 'playing') {
        game.crosshair.visible = false;
        actions.markDifference(panel.side, panel.panelX, panel.panelY);
      }
    });
    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      if (key === 'shift') { game.lensOn = true; return; }
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        event.preventDefault();
      }
      const step = event.shiftKey ? 6 : 16;
      const move = {
        arrowleft: [-step, 0], a: [-step, 0], arrowright: [step, 0], d: [step, 0],
        arrowup: [0, -step], w: [0, -step], arrowdown: [0, step], s: [0, step],
      }[key];
      if (move && game.mode === 'playing') {
        game.crosshair.visible = true;
        game.crosshair.x = Math.max(8, Math.min(Twinlight.PANEL_W - 8, game.crosshair.x + move[0]));
        game.crosshair.y = Math.max(8, Math.min(Twinlight.PANEL_H - 8, game.crosshair.y + move[1]));
        game.pointer.inside = true;
        game.pointer.panelX = game.crosshair.x;
        game.pointer.panelY = game.crosshair.y;
        return;
      }
      if (key === 'tab') {
        event.preventDefault();
        game.crosshair.visible = true;
        game.crosshair.side = game.crosshair.side === 0 ? 1 : 0;
      } else if ((key === 'enter' || key === ' ') && game.mode === 'playing') {
        actions.markDifference(game.crosshair.side, game.crosshair.x, game.crosshair.y);
      } else if (key === 'h') {
        actions.useHint();
      } else if (key === 'p' || key === 'escape') {
        actions.togglePause();
      } else if (key === 'm') {
        actions.toggleSound();
      } else if (key === 'l') {
        game.lensToggled = !game.lensToggled;
        game.lensOn = game.lensToggled;
        game.pointer.inside = true;
      }
    });
    window.addEventListener('keyup', (event) => {
      if (event.key.toLowerCase() === 'shift' && !game.lensToggled) game.lensOn = false;
    });
  }

  Twinlight.Input = { canvasPoint, panelAtPoint, buttonAtPoint, attachInputHandlers };
})();

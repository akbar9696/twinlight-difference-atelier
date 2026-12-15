'use strict';
/* Scenes 3-4: Night Market Lanterns and Alpine Observatory. The market is
   the cover scene, so it is the richest: stalls, awnings, lantern strings,
   signs, jars, fruit piles and a cat on a crate. */
(function registerMarketAndObservatory() {
  const P = Twinlight.Paint;
  const D = (id, x, y, r, label) => ({ id, x, y, r, label });

  function paintNightMarket(ctx, alt) {
    P.fillSky(ctx, '#1b2340', '#3a2c5a', '#6b3a5e');
    P.paintCircle(ctx, 556, 46, 24, '#fff3d6');
    P.paintCircle(ctx, 546, 40, 20, '#2a2c52');
    const rand = P.seededRandom(99);
    for (let i = 0; i < 70; i++) {
      ctx.globalAlpha = 0.35 + rand() * 0.65;
      P.paintCircle(ctx, rand() * 616, rand() * 130, 1.1 + rand() * 1.4, '#fff8e1');
    }
    ctx.globalAlpha = 1;
    // Rooftop silhouettes.
    ctx.fillStyle = '#241d3d';
    for (const [x, w, h] of [[0, 120, 66], [110, 96, 48], [420, 110, 58], [520, 96, 76]]) {
      ctx.fillRect(x, 150 - h, w, h + 40);
      P.paintTriangle(ctx, x - 6, 150 - h, x + w + 6, 150 - h, x + w / 2, 122 - h, '#1c1733');
    }
    P.paintWindow(ctx, 44, 112, 14, 18, true); P.paintWindow(ctx, 140, 122, 14, 18, false);
    P.paintWindow(ctx, 462, 116, 14, 18, true);
    // Lantern strings across the street; one lantern is dark on the right.
    function lanternString(y, sag, colours, darkIndex) {
      ctx.strokeStyle = 'rgba(255,240,210,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-6, y);
      ctx.quadraticCurveTo(308, y + sag, 622, y - 8); ctx.stroke();
      for (let i = 0; i < 7; i++) {
        const t = (i + 0.5) / 7;
        const x = -6 + t * 628;
        const ly = y + sag * 2 * t * (1 - t) - 8 * t + 18;
        P.paintLantern(ctx, x, ly, colours[i % colours.length], i !== darkIndex);
      }
    }
    lanternString(34, 52, ['#ef476f', '#ffd166', '#06d6a0', '#f78c6b'],
      P.hasDifference(alt, 'dark-string-lantern') ? 3 : -1);
    lanternString(96, 40, ['#ffd166', '#4cc9f0', '#ef476f', '#ffb703'], -1);
    // Street.
    ctx.fillStyle = '#4a3350'; ctx.fillRect(0, 300, 616, 52);
    ctx.fillStyle = '#5a4060'; ctx.fillRect(0, 300, 616, 8);
    for (let x = 16; x < 616; x += 52) P.paintEllipse(ctx, x, 330, 20, 4, 'rgba(255,220,180,0.16)');
    // Market stalls with striped awnings.
    function marketStall(x, awningA, awningB, stripes) {
      P.paintRoundedRect(ctx, x, 196, 150, 108, 4, '#6b4a3a');
      P.paintRoundedRect(ctx, x + 8, 210, 134, 62, 3, '#3d2b45');
      for (let i = 0; i < stripes; i++) {
        ctx.fillStyle = i % 2 ? awningB : awningA;
        ctx.beginPath();
        const sx = x - 8 + i * (166 / stripes);
        ctx.moveTo(sx, 196); ctx.lineTo(sx + 166 / stripes, 196);
        ctx.lineTo(sx + 166 / stripes - 16, 158); ctx.lineTo(sx - 16, 158);
        ctx.closePath(); ctx.fill();
        P.paintRoundedRect(ctx, sx, 196, 166 / stripes, 9, 3, i % 2 ? awningB : awningA);
      }
      P.paintLine(ctx, x + 6, 196, x + 6, 304, '#4a3325', 6);
      P.paintLine(ctx, x + 144, 196, x + 144, 304, '#4a3325', 6);
      P.paintRoundedRect(ctx, x - 4, 272, 158, 12, 3, '#8a5a3b');
    }
    marketStall(22, '#e63946', '#fff3d6', P.hasDifference(alt, 'awning-stripes') ? 4 : 6);
    marketStall(233, '#2a9d8f', '#ffe8c2', 6);
    marketStall(444, '#7b5ea7', '#ffd166', 6);
    // Fruit piles on the left stall; the oranges become plums on the right.
    function fruitPile(x, y, colour) {
      for (const [dx, dy] of [[0, 0], [18, 0], [36, 0], [9, -14], [27, -14], [18, -27]]) {
        P.paintCircle(ctx, x + dx, y + dy, 10, colour);
        P.paintLeaf(ctx, x + dx, y + dy - 9, 11, -1.1, '#57a05a');
      }
    }
    fruitPile(48, 262, P.hasDifference(alt, 'fruit-colour') ? '#7b5ea7' : '#f4842c');
    fruitPile(118, 262, '#e63946');
    // Jars and bottles on the middle stall; one jar is missing.
    const jarCols = ['#ffd166', '#06d6a0', '#ef476f', '#4cc9f0', '#f78c6b'];
    for (let i = 0; i < 5; i++) {
      if (i === 2 && P.hasDifference(alt, 'missing-jar')) continue;
      const jx = 262 + i * 26;
      P.paintRoundedRect(ctx, jx, 238, 19, 34, 6, jarCols[i]);
      P.paintRoundedRect(ctx, jx + 4, 230, 11, 9, 2, '#8a5a3b');
      ctx.globalAlpha = 0.5; P.paintRoundedRect(ctx, jx + 3, 244, 5, 22, 2, '#ffffff'); ctx.globalAlpha = 1;
    }
    // Hanging sign over the middle stall: star becomes a heart shape (circle pair).
    P.paintLine(ctx, 308, 150, 308, 168, '#d9c49a', 2.4);
    P.paintRoundedRect(ctx, 268, 168, 80, 34, 8, '#2c2340');
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.4;
    ctx.strokeRect(272, 172, 72, 26);
    if (P.hasDifference(alt, 'sign-symbol')) {
      P.paintCircle(ctx, 300, 182, 8, '#ef476f'); P.paintCircle(ctx, 316, 182, 8, '#ef476f');
      P.paintTriangle(ctx, 293, 186, 323, 186, 308, 200, '#ef476f');
    } else {
      P.paintStar(ctx, 308, 185, 13, '#ffd166');
    }
    // Right stall: folded fabrics; one stack changes colour.
    const fabricCols = ['#ef476f', '#ffd166', '#06d6a0'];
    for (let s = 0; s < 3; s++) {
      const fx = 470 + s * 42;
      const base = (s === 1 && P.hasDifference(alt, 'fabric-colour')) ? '#4cc9f0' : fabricCols[s];
      for (let layer = 0; layer < 3; layer++) {
        P.paintRoundedRect(ctx, fx, 258 - layer * 13, 36, 12, 3,
          layer === 1 ? '#fff3d6' : base);
      }
    }
    // Paper parasols leaning by the right stall; one is gone.
    function parasol(x, colour) {
      P.paintLine(ctx, x, 304, x + 16, 238, '#8a5a3b', 3.4);
      ctx.fillStyle = colour; ctx.beginPath();
      ctx.moveTo(x - 16, 252); ctx.quadraticCurveTo(x + 16, 214, x + 48, 252);
      ctx.quadraticCurveTo(x + 32, 242, x + 16, 252);
      ctx.quadraticCurveTo(x, 242, x - 16, 252); ctx.fill();
    }
    parasol(428, '#ef476f');
    if (!P.hasDifference(alt, 'missing-parasol')) parasol(574, '#ffd166');
    // Cat on a crate between stalls; its collar bell changes / cat moves slightly.
    const catX = P.hasDifference(alt, 'cat-moved') ? 214 : 196;
    P.paintRoundedRect(ctx, 168, 282, 56, 34, 3, '#a97c50');
    P.paintLine(ctx, 168, 282, 224, 316, 'rgba(90,60,30,0.6)', 2.4);
    P.paintLine(ctx, 224, 282, 168, 316, 'rgba(90,60,30,0.6)', 2.4);
    P.paintEllipse(ctx, catX, 268, 20, 15, '#f2a65a');
    P.paintCircle(ctx, catX + 14, 250, 12, '#f2a65a');
    P.paintTriangle(ctx, catX + 5, 242, catX + 10, 230, catX + 14, 242, '#f2a65a');
    P.paintTriangle(ctx, catX + 16, 242, catX + 23, 231, catX + 25, 244, '#f2a65a');
    P.paintCircle(ctx, catX + 10, 250, 2.2, '#241d3d');
    P.paintCircle(ctx, catX + 19, 250, 2.2, '#241d3d');
    ctx.strokeStyle = '#d97f36'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(catX - 18, 274);
    ctx.quadraticCurveTo(catX - 34, 258, catX - 26, 240); ctx.stroke();
    P.paintCircle(ctx, catX + 14, 262, 4.4, '#ffd166');
    // String of small flags low across the front; one flag colour changes.
    ctx.strokeStyle = 'rgba(255,240,210,0.4)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, 316); ctx.quadraticCurveTo(308, 340, 616, 312); ctx.stroke();
    const flagCols = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#f78c6b'];
    for (let i = 0; i < 11; i++) {
      const t = (i + 0.5) / 11, fx = t * 616, fy = 316 + 44 * t * (1 - t) - 4 * t;
      const colour = (i === 7 && P.hasDifference(alt, 'flag-colour')) ? '#ffffff' : flagCols[i % 5];
      P.paintTriangle(ctx, fx - 9, fy, fx + 9, fy, fx, fy + 17, colour);
    }
    P.speckleTexture(ctx, 53, 120, ['#ffd166', '#ffffff'], 0, 352, 1.6);
    P.paintVignette(ctx);
  }

  function paintAlpineObservatory(ctx, alt) {
    P.fillSky(ctx, '#101c3d', '#27406e', '#4a6a9e');
    const rand = P.seededRandom(1234);
    for (let i = 0; i < 130; i++) {
      ctx.globalAlpha = 0.3 + rand() * 0.7;
      P.paintCircle(ctx, rand() * 616, rand() * 190, 0.9 + rand() * 1.5, '#ffffff');
    }
    ctx.globalAlpha = 1;
    // Moon and a bright star that disappears.
    P.paintGlow(ctx, 82, 56, 54, 'rgba(255,243,214,0.5)');
    P.paintCircle(ctx, 82, 56, 25, '#fff3d6');
    P.paintCircle(ctx, 72, 48, 5, '#e8dcc0'); P.paintCircle(ctx, 92, 66, 4, '#e8dcc0');
    if (!P.hasDifference(alt, 'missing-star')) P.paintStar(ctx, 470, 62, 13, '#ffe29a');
    P.paintStar(ctx, 356, 40, 8, '#ffffff'); P.paintStar(ctx, 548, 110, 7, '#ffffff');
    // Aurora ribbons; their hue shifts on the right.
    ctx.globalAlpha = 0.34;
    const aurora = P.hasDifference(alt, 'aurora-colour') ? '#c77dff' : '#52e0b8';
    for (let band = 0; band < 3; band++) {
      ctx.fillStyle = band === 1 ? '#4cc9f0' : aurora;
      ctx.beginPath(); ctx.moveTo(180, 20 + band * 20);
      ctx.quadraticCurveTo(380, 66 + band * 18, 616, 8 + band * 22);
      ctx.lineTo(616, 34 + band * 22);
      ctx.quadraticCurveTo(380, 92 + band * 18, 180, 46 + band * 20);
      ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Mountain ridges with snow caps.
    function ridge(baseY, colour, seed, peaks) {
      const r = P.seededRandom(seed);
      ctx.fillStyle = colour; ctx.beginPath(); ctx.moveTo(0, 352);
      let x = 0;
      const tops = [];
      for (let i = 0; i < peaks; i++) {
        const peakX = x + 616 / peaks * (0.35 + r() * 0.3);
        const peakY = baseY - 46 - r() * 62;
        ctx.lineTo(peakX, peakY); tops.push([peakX, peakY]);
        x += 616 / peaks; ctx.lineTo(x, baseY - r() * 18);
      }
      ctx.lineTo(616, 352); ctx.closePath(); ctx.fill();
      for (const [px, py] of tops) {
        P.paintTriangle(ctx, px - 17, py + 24, px + 17, py + 24, px, py, '#eef4ff');
      }
    }
    ridge(238, '#3d5a80', 5, 4);
    ridge(292, '#2c4468', 9, 5);
    // Snowy ground.
    ctx.fillStyle = P.verticalGradient(ctx, '#dfeaf8', '#b9cfe8');
    ctx.beginPath(); ctx.moveTo(0, 300);
    ctx.quadraticCurveTo(200, 276, 400, 298);
    ctx.quadraticCurveTo(520, 310, 616, 296);
    ctx.lineTo(616, 352); ctx.lineTo(0, 352); ctx.closePath(); ctx.fill();
    P.speckleTexture(ctx, 77, 140, ['#ffffff', '#9fb8d8'], 286, 352, 2);
    // Pine forest; one tree loses its snow / an extra tree appears.
    const pines = [[36, 322, 92], [84, 330, 70], [520, 326, 96], [566, 334, 74], [596, 322, 58], [150, 334, 56]];
    for (const [x, y, h] of pines) P.paintPineTree(ctx, x, y, h, '#1f4d3a', '#eef4ff');
    if (P.hasDifference(alt, 'extra-pine')) P.paintPineTree(ctx, 462, 336, 64, '#1f4d3a', '#eef4ff');
    // Observatory: stone tower, dome slit and telescope angle.
    P.paintRoundedRect(ctx, 246, 196, 118, 116, 6, '#8d99ae');
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 4; col++) {
        ctx.strokeStyle = 'rgba(40,50,80,0.35)'; ctx.lineWidth = 1.6;
        ctx.strokeRect(252 + col * 28 + (row % 2) * 12, 204 + row * 22, 26, 19);
      }
    }
    ctx.fillStyle = '#5a6b8c'; ctx.beginPath();
    ctx.arc(305, 198, 66, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(230,240,255,0.5)'; ctx.lineWidth = 2.4;
    for (const dx of [-44, -22, 22, 44]) {
      ctx.beginPath(); ctx.moveTo(305 + dx, 198);
      ctx.quadraticCurveTo(305 + dx * 0.7, 150, 305, 134); ctx.stroke();
    }
    P.paintEllipse(ctx, 305, 140, 30, 8, '#eef4ff');
    // Telescope poking from the slit; it points higher on the right.
    const tilt = P.hasDifference(alt, 'telescope-angle') ? -0.95 : -0.55;
    ctx.save(); ctx.translate(318, 168); ctx.rotate(tilt);
    P.paintRoundedRect(ctx, 0, -9, 86, 18, 8, '#d9b45b');
    P.paintRoundedRect(ctx, 76, -12, 16, 24, 4, '#8a6d2f');
    P.paintRoundedRect(ctx, -16, -6, 18, 12, 4, '#33415e');
    ctx.restore();
    P.paintRoundedRect(ctx, 306, 156, 22, 44, 4, '#22304f');
    P.paintWindow(ctx, 266, 224, 18, 24, true);
    P.paintWindow(ctx, 326, 224, 18, 24, !P.hasDifference(alt, 'dark-window'));
    P.paintRoundedRect(ctx, 294, 268, 24, 44, 10, '#5b4636');
    P.paintCircle(ctx, 312, 292, 3, '#ffd166');
    // Cabin with chimney smoke; smoke puffs count changes.
    P.paintRoundedRect(ctx, 402, 262, 86, 52, 4, '#7a5a3b');
    P.paintTriangle(ctx, 394, 264, 496, 264, 445, 228, '#5a4030');
    P.paintTriangle(ctx, 412, 248, 478, 248, 445, 228, '#eef4ff');
    P.paintRoundedRect(ctx, 466, 222, 14, 28, 2, '#8d6e63');
    const puffs = P.hasDifference(alt, 'smoke-puffs') ? 2 : 4;
    for (let i = 0; i < puffs; i++) {
      ctx.globalAlpha = 0.75 - i * 0.13;
      P.paintCircle(ctx, 476 + i * 10, 208 - i * 17, 8 + i * 3.4, '#e8eef8');
    }
    ctx.globalAlpha = 1;
    P.paintWindow(ctx, 416, 278, 18, 20, true);
    P.paintWindow(ctx, 452, 278, 18, 20, !P.hasDifference(alt, 'cabin-window-dark'));
    // Sled and lantern by the path; lantern colour changes.
    P.paintLine(ctx, 196, 330, 248, 330, '#9c5548', 5);
    P.paintLine(ctx, 202, 330, 210, 314, '#9c5548', 4);
    P.paintLine(ctx, 240, 330, 232, 314, '#9c5548', 4);
    P.paintRoundedRect(ctx, 204, 306, 38, 10, 3, '#c1663e');
    P.paintLantern(ctx, 176, 306, P.hasDifference(alt, 'path-lantern') ? '#4cc9f0' : '#ffb703', true);
    // Footprints in the snow; a pair is missing.
    ctx.fillStyle = 'rgba(120,150,190,0.55)';
    const prints = [[286, 340], [306, 332], [328, 340], [350, 332], [372, 340]];
    prints.forEach(([x, y], i) => {
      if (i === 2 && P.hasDifference(alt, 'missing-footprints')) return;
      P.paintEllipse(ctx, x, y, 7, 3.6, 'rgba(120,150,190,0.55)', 0.5);
    });
    // Snowman with a scarf that changes colour.
    P.paintCircle(ctx, 96, 322, 21, '#f4f8ff');
    P.paintCircle(ctx, 96, 292, 15, '#f4f8ff');
    P.paintCircle(ctx, 91, 289, 2.2, '#22304f'); P.paintCircle(ctx, 101, 289, 2.2, '#22304f');
    P.paintTriangle(ctx, 96, 293, 112, 296, 96, 299, '#f4842c');
    P.paintRoundedRect(ctx, 82, 302, 28, 8, 4,
      P.hasDifference(alt, 'scarf-colour') ? '#06d6a0' : '#e63946');
    P.paintLine(ctx, 82, 300, 58, 282, '#7a5a3b', 3.4);
    P.paintLine(ctx, 110, 300, 134, 284, '#7a5a3b', 3.4);
    P.paintVignette(ctx);
  }

  Twinlight.SCENES.push({
    id: 'night-market', name: 'Night Market Lanterns', sub: 'stalls, signs & a cat',
    paintScene: paintNightMarket,
    differences: [
      D('dark-string-lantern', 308, 96, 40, 'a string lantern went dark'),
      D('awning-stripes', 97, 180, 52, 'the red awning lost stripes'),
      D('sign-symbol', 308, 185, 40, 'the sign star became a heart'),
      D('fruit-colour', 66, 248, 40, 'the oranges became plums'),
      D('missing-jar', 314, 252, 34, 'a jar is missing'),
      D('fabric-colour', 530, 244, 40, 'a fabric stack changed colour'),
      D('missing-parasol', 590, 246, 44, 'a parasol is missing'),
      D('cat-moved', 205, 258, 44, 'the cat shifted on its crate'),
      D('flag-colour', 437, 330, 34, 'a bunting flag turned white'),
    ],
  });
  Twinlight.SCENES.push({
    id: 'alpine-observatory', name: 'Alpine Observatory', sub: 'dome, aurora & snow',
    paintScene: paintAlpineObservatory,
    differences: [
      D('missing-star', 470, 62, 34, 'the bright star vanished'),
      D('aurora-colour', 430, 44, 56, 'the aurora turned violet'),
      D('telescope-angle', 368, 138, 52, 'the telescope tilted higher'),
      D('dark-window', 335, 236, 32, 'an observatory window went dark'),
      D('smoke-puffs', 492, 182, 44, 'the chimney smoke thinned'),
      D('extra-pine', 462, 306, 44, 'an extra pine appeared'),
      D('path-lantern', 176, 306, 34, 'the path lantern turned blue'),
      D('missing-footprints', 328, 338, 34, 'footprints are missing'),
      D('scarf-colour', 96, 306, 36, 'the snowman scarf changed colour'),
      D('cabin-window-dark', 461, 288, 32, 'a cabin window went dark'),
    ],
  });
})();

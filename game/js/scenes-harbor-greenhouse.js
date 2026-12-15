'use strict';
/* Scenes 1-2: Dawn Harbor and Greenhouse Conservatory. Each painter draws
   the same picture for both panels; altSet names the planted changes that
   only the right-hand panel shows. */
(function registerHarborAndGreenhouse() {
  const P = Twinlight.Paint;
  const D = (id, x, y, r, label) => ({ id, x, y, r, label });

  function paintDawnHarbor(ctx, alt) {
    P.fillSky(ctx, '#7ec8e3', '#f7c8a0', '#ffe8c2');
    // Sun: warm gold on the left, rose on the right.
    const sunColour = P.hasDifference(alt, 'sun-colour') ? '#ff7b9c' : '#ffd166';
    P.paintGlow(ctx, 522, 58, 74, 'rgba(255,190,90,0.55)');
    P.paintCircle(ctx, 522, 58, 31, sunColour);
    P.paintCircle(ctx, 522, 58, 24, P.hasDifference(alt, 'sun-colour') ? '#ffa4bc' : '#ffe29a');
    P.paintCloud(ctx, 150, 48, 1, 'rgba(255,246,230,0.92)');
    P.paintCloud(ctx, 352, 34, 0.75, 'rgba(255,240,224,0.85)');
    P.paintCloud(ctx, 470, 108, 0.6, 'rgba(255,244,226,0.7)');
    // Gulls; one vanishes on the right.
    P.paintBird(ctx, 238, 74, 15, '#33526e'); P.paintBird(ctx, 282, 96, 11, '#33526e');
    if (!P.hasDifference(alt, 'missing-gull')) P.paintBird(ctx, 428, 84, 14, '#2c4a66');
    P.paintBird(ctx, 468, 58, 10, '#33526e'); P.paintBird(ctx, 196, 112, 9, '#466a86');
    // Distant headland and harbour houses.
    P.paintEllipse(ctx, 560, 196, 150, 42, '#8aa8a5');
    P.paintEllipse(ctx, 40, 205, 130, 38, '#7d9c96');
    const houseCols = ['#f4e3c1', '#e8b4a0', '#cfe0d8', '#f2d492', '#e6c9d8'];
    for (let i = 0; i < 5; i++) {
      const hx = 356 + i * 46, hy = 168 - (i % 2) * 8;
      P.paintRoundedRect(ctx, hx, hy, 34, 30, 2, houseCols[i]);
      P.paintTriangle(ctx, hx - 3, hy, hx + 37, hy, hx + 17, hy - 15, '#9c5548');
      P.paintWindow(ctx, hx + 11, hy + 9, 12, 14, i % 2 === 0);
    }
    // Sea.
    ctx.fillStyle = P.verticalGradient(ctx, '#3d9db8', '#1d6f8e');
    ctx.fillRect(0, 212, 616, 140);
    P.paintWaveRow(ctx, 238, 'rgba(255,255,255,0.5)', 4, 11);
    P.paintWaveRow(ctx, 282, 'rgba(255,255,255,0.35)', 4, 23);
    P.paintWaveRow(ctx, 326, 'rgba(255,255,255,0.28)', 4, 37);
    // Sun reflection shimmer (its colour follows the sun on the left only).
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 7; i++) {
      P.paintEllipse(ctx, 508 + (i % 3) * 14, 226 + i * 16, 26 - i * 2, 3.4,
        P.hasDifference(alt, 'sun-reflection') ? '#9be7ff' : '#ffd98a');
    }
    ctx.globalAlpha = 1;
    // Rocky point + lighthouse with a lamp that goes dark on the right.
    P.paintEllipse(ctx, 96, 286, 104, 52, '#6d7c8c');
    P.paintEllipse(ctx, 70, 268, 66, 36, '#7f8fa0');
    P.speckleTexture(ctx, 41, 90, ['#ffffff', '#46566a'], 240, 330, 2);
    for (let band = 0; band < 4; band++) {
      const y = 118 + band * 34, w = 30 + band * 5;
      P.paintRoundedRect(ctx, 96 - w / 2, y, w, 34, 3, band % 2 ? '#f6efe2' : '#d9534f');
    }
    P.paintRoundedRect(ctx, 74, 104, 44, 16, 3, '#33415e');
    const lampLit = !P.hasDifference(alt, 'lighthouse-lamp');
    if (lampLit) P.paintGlow(ctx, 96, 94, 46, 'rgba(255,220,130,0.75)');
    P.paintRoundedRect(ctx, 82, 82, 28, 24, 3, lampLit ? '#ffe29a' : '#3a4763');
    P.paintTriangle(ctx, 78, 82, 114, 82, 96, 64, '#9c3d3d');
    P.paintWindow(ctx, 90, 150, 12, 16, true);
    P.paintRoundedRect(ctx, 88, 232, 16, 26, 6, '#5b4636');
    // Fishing boat: sail stripe colour and pennant change.
    P.paintLine(ctx, 268, 168, 268, 262, '#6b4a33', 5);
    P.paintTriangle(ctx, 272, 176, 272, 252, 330, 252, '#fff6e3');
    P.paintTriangle(ctx, 264, 188, 264, 252, 222, 252, '#f2dfba');
    const stripe = P.hasDifference(alt, 'sail-stripe') ? '#2a9d8f' : '#e76f51';
    ctx.save(); ctx.beginPath();
    ctx.moveTo(272, 176); ctx.lineTo(272, 252); ctx.lineTo(330, 252); ctx.closePath(); ctx.clip();
    P.paintRoundedRect(ctx, 272, 216, 62, 13, 2, stripe);
    P.paintRoundedRect(ctx, 272, 238, 62, 8, 2, stripe); ctx.restore();
    P.paintFlag(ctx, 268, 146, P.hasDifference(alt, 'boat-flag') ? '#ffd166' : '#e63946', false);
    ctx.fillStyle = '#8a5a3b'; ctx.beginPath();
    ctx.moveTo(206, 258); ctx.lineTo(348, 258); ctx.lineTo(324, 288); ctx.lineTo(230, 288);
    ctx.closePath(); ctx.fill();
    P.paintRoundedRect(ctx, 206, 252, 142, 9, 3, '#6b4a33');
    P.paintCircle(ctx, 252, 272, 7, '#f6efe2'); P.paintCircle(ctx, 282, 272, 7, '#f6efe2');
    P.paintCircle(ctx, 312, 272, 7, '#f6efe2');
    P.paintEllipse(ctx, 278, 298, 74, 6, 'rgba(255,255,255,0.35)');
    // Small rowing boat.
    ctx.fillStyle = '#2a7f9e'; ctx.beginPath();
    ctx.moveTo(408, 292); ctx.lineTo(486, 292); ctx.lineTo(468, 312); ctx.lineTo(424, 312);
    ctx.closePath(); ctx.fill();
    P.paintLine(ctx, 448, 292, 448, 258, '#6b4a33', 4);
    P.paintTriangle(ctx, 451, 262, 451, 290, 478, 290, '#ffe8c2');
    // Buoy: red on the left, teal on the right.
    P.paintEllipse(ctx, 392, 330, 18, 5, 'rgba(255,255,255,0.4)');
    P.paintTriangle(ctx, 380, 330, 404, 330, 392, 306, '#e63946');
    P.paintCircle(ctx, 392, 303, 5, '#ffd166');
    // Crates on the quay; the top crate is gone on the right.
    ctx.fillStyle = '#9a8a76'; ctx.fillRect(462, 322, 154, 30);
    const crate = (x, y, c) => {
      P.paintRoundedRect(ctx, x, y, 38, 30, 2, c);
      P.paintLine(ctx, x, y, x + 38, y + 30, 'rgba(90,60,30,0.6)', 2.4);
      P.paintLine(ctx, x + 38, y, x, y + 30, 'rgba(90,60,30,0.6)', 2.4);
    };
    crate(478, 292, '#c89b6a'); crate(520, 292, '#b98a58'); crate(562, 292, '#c89b6a');
    if (!P.hasDifference(alt, 'missing-crate')) crate(499, 262, '#d9ad77');
    P.paintCircle(ctx, 578, 282, 11, '#e76f51'); P.paintCircle(ctx, 578, 282, 6, '#f4a261');
    P.speckleTexture(ctx, 7, 160, ['#ffffff', '#ffe8c2'], 0, 352, 1.8);
    P.paintVignette(ctx);
  }

  function paintGreenhouse(ctx, alt) {
    P.fillSky(ctx, '#cdeac0', '#eef7d8', '#f7f0cf');
    P.paintGlow(ctx, 90, 52, 70, 'rgba(255,230,150,0.7)');
    P.paintCircle(ctx, 90, 52, 26, '#ffe29a');
    // Glass arches.
    ctx.strokeStyle = 'rgba(70,130,110,0.55)'; ctx.lineWidth = 5;
    for (const cx of [110, 308, 506]) {
      ctx.beginPath(); ctx.arc(cx, 300, 150, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, 300, 112, Math.PI, 0); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(70,130,110,0.35)'; ctx.lineWidth = 2.4;
    for (let x = 30; x < 616; x += 58) P.paintLine(ctx, x, 42 + Math.abs(x - 308) * 0.28, x, 306, 'rgba(70,130,110,0.35)', 2.4);
    // One glass pane is tinted amber on the right.
    ctx.globalAlpha = 0.5;
    P.paintRoundedRect(ctx, 396, 60, 48, 74, 6,
      P.hasDifference(alt, 'amber-pane') ? '#ffb703' : '#bfe8dd');
    ctx.globalAlpha = 1;
    P.paintCloud(ctx, 500, 44, 0.7, 'rgba(255,255,255,0.75)');
    // Hanging lanterns; the middle one is dark on the right.
    for (const [lx, id] of [[150, null], [308, 'dark-lantern'], [466, null]]) {
      P.paintLine(ctx, lx, 38, lx, 78, '#5b7a5e', 2.4);
      P.paintLantern(ctx, lx, 96, '#ffb703', !(id && P.hasDifference(alt, id)));
    }
    // Back hedge and floor.
    P.paintEllipse(ctx, 308, 318, 330, 62, '#5e9c59');
    P.paintEllipse(ctx, 120, 300, 150, 44, '#6fae63');
    P.paintEllipse(ctx, 500, 300, 150, 44, '#548c52');
    ctx.fillStyle = '#d9c49a'; ctx.beginPath();
    ctx.moveTo(258, 352); ctx.lineTo(292, 272); ctx.lineTo(330, 272); ctx.lineTo(372, 352);
    ctx.closePath(); ctx.fill();
    for (let i = 0; i < 4; i++) P.paintEllipse(ctx, 308 + (i % 2 ? 8 : -8), 292 + i * 17, 24 - i * 2, 5, '#c3ab7d');
    // Leafy plants with flowers; colours and one bloom change.
    function leafyPlant(x, y, scale, flowerColour, bloomCount) {
      for (let i = 0; i < 9; i++) {
        P.paintLeaf(ctx, x, y, (34 + (i % 3) * 12) * scale, -2.7 + i * 0.34,
          i % 2 ? '#3e7d44' : '#57a05a');
      }
      const rand = P.seededRandom(Math.round(x));
      for (let i = 0; i < bloomCount; i++) {
        const fx = x + (rand() - 0.5) * 66 * scale, fy = y - 18 * scale - rand() * 34 * scale;
        for (let petal = 0; petal < 5; petal++) {
          const a = petal * Math.PI * 2 / 5;
          P.paintCircle(ctx, fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5.4, flowerColour);
        }
        P.paintCircle(ctx, fx, fy, 3.6, '#ffd166');
      }
    }
    leafyPlant(96, 292, 1.15, P.hasDifference(alt, 'flower-colour') ? '#9b5de5' : '#ef476f', 5);
    leafyPlant(210, 300, 0.9, '#f78c6b', 4);
    leafyPlant(420, 298, 0.95, '#ffd166', P.hasDifference(alt, 'extra-blooms') ? 8 : 4);
    leafyPlant(532, 290, 1.2, '#4cc9f0', 5);
    // Terracotta pots; one stripe count changes.
    function plantPot(x, y, stripes) {
      ctx.fillStyle = '#c1663e'; ctx.beginPath();
      ctx.moveTo(x - 26, y); ctx.lineTo(x + 26, y); ctx.lineTo(x + 19, y + 38); ctx.lineTo(x - 19, y + 38);
      ctx.closePath(); ctx.fill();
      P.paintRoundedRect(ctx, x - 29, y - 8, 58, 11, 3, '#a8542f');
      for (let i = 0; i < stripes; i++) {
        P.paintRoundedRect(ctx, x - 22 + i * 2, y + 10 + i * 9, 44 - i * 4, 4.4, 2, '#f2d492');
      }
    }
    plantPot(96, 302, 2); plantPot(210, 308, 2);
    plantPot(420, 306, P.hasDifference(alt, 'pot-stripes') ? 3 : 1);
    plantPot(532, 300, 2);
    // Small sprouts in a row.
    for (let i = 0; i < 6; i++) {
      const sx = 150 + i * 26;
      P.paintLeaf(ctx, sx, 338, 17, -2.2, '#57a05a');
      P.paintLeaf(ctx, sx, 338, 17, -0.9, '#3e7d44');
      P.paintRoundedRect(ctx, sx - 9, 336, 18, 13, 2, '#b98a58');
    }
    // Watering can: teal on the left, coral on the right.
    const canColour = P.hasDifference(alt, 'watering-can') ? '#ef6f6c' : '#2a9d8f';
    P.paintRoundedRect(ctx, 330, 300, 44, 34, 7, canColour);
    P.paintTriangle(ctx, 330, 310, 302, 292, 330, 326, canColour);
    P.paintCircle(ctx, 300, 290, 7, canColour);
    ctx.strokeStyle = canColour; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(376, 316, 15, -1.2, 1.2); ctx.stroke();
    P.paintRoundedRect(ctx, 344, 290, 18, 12, 4, canColour);
    // Butterflies; the blue one is missing on the right.
    function butterfly(x, y, colour) {
      P.paintEllipse(ctx, x - 9, y - 5, 10, 6, colour, -0.6);
      P.paintEllipse(ctx, x + 9, y - 5, 10, 6, colour, 0.6);
      P.paintEllipse(ctx, x - 7, y + 6, 8, 5, colour, 0.5);
      P.paintEllipse(ctx, x + 7, y + 6, 8, 5, colour, -0.5);
      P.paintEllipse(ctx, x, y, 3, 10, '#33415e');
    }
    butterfly(180, 150, '#f78c6b');
    if (!P.hasDifference(alt, 'missing-butterfly')) butterfly(486, 168, '#4cc9f0');
    butterfly(360, 128, '#ef476f');
    // Wooden sign: sun symbol on the left, moon on the right.
    P.paintLine(ctx, 52, 196, 52, 252, '#7a5a3b', 6);
    P.paintRoundedRect(ctx, 18, 160, 70, 42, 6, '#a97c50');
    P.paintRoundedRect(ctx, 23, 165, 60, 32, 4, '#c49a68');
    if (P.hasDifference(alt, 'sign-symbol')) {
      P.paintCircle(ctx, 53, 181, 11, '#fff3d6');
      P.paintCircle(ctx, 59, 177, 9.4, '#c49a68');
    } else {
      P.paintCircle(ctx, 53, 181, 9, '#ffd166');
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        P.paintLine(ctx, 53 + Math.cos(a) * 12, 181 + Math.sin(a) * 12,
          53 + Math.cos(a) * 16, 181 + Math.sin(a) * 16, '#ffd166', 2.6);
      }
    }
    // A frog watches from beside the path in both pictures.
    const frogX = 238;
    P.paintEllipse(ctx, frogX, 330, 17, 11, '#57a05a');
    P.paintCircle(ctx, frogX - 8, 320, 6, '#57a05a'); P.paintCircle(ctx, frogX + 8, 320, 6, '#57a05a');
    P.paintCircle(ctx, frogX - 8, 320, 2.6, '#10233b'); P.paintCircle(ctx, frogX + 8, 320, 2.6, '#10233b');
    P.paintEllipse(ctx, frogX, 334, 9, 5, '#dff2c8');
    P.speckleTexture(ctx, 19, 170, ['#ffffff', '#b7e4a8', '#ffe29a'], 0, 352, 1.8);
    P.paintVignette(ctx);
  }

  Twinlight.SCENES.push({
    id: 'dawn-harbor', name: 'Dawn Harbor', sub: 'lighthouse, boats & gulls',
    paintScene: paintDawnHarbor,
    differences: [
      D('sun-colour', 522, 58, 38, 'the sun turned rose'),
      D('missing-gull', 428, 84, 30, 'a gull is missing'),
      D('lighthouse-lamp', 96, 94, 36, 'the lighthouse lamp went dark'),
      D('boat-flag', 280, 154, 32, 'the pennant changed colour'),
      D('sail-stripe', 298, 226, 36, 'the sail stripes changed colour'),
      D('missing-crate', 518, 276, 34, 'the top crate is missing'),
      D('sun-reflection', 520, 272, 40, 'the sun reflection turned blue'),
    ],
  });

  Twinlight.SCENES.push({
    id: 'greenhouse', name: 'Greenhouse Conservatory', sub: 'glass, blooms & butterflies',
    paintScene: paintGreenhouse,
    differences: [
      D('amber-pane', 420, 97, 42, 'a glass pane turned amber'),
      D('dark-lantern', 308, 96, 34, 'the middle lantern went dark'),
      D('missing-butterfly', 486, 168, 32, 'the blue butterfly is missing'),
      D('sign-symbol', 53, 181, 34, 'the sign shows a moon, not a sun'),
      D('flower-colour', 96, 252, 44, 'the pink blooms turned violet'),
      D('extra-blooms', 420, 256, 44, 'extra yellow blooms appeared'),
      D('pot-stripes', 420, 318, 36, 'the pot gained stripes'),
      D('watering-can', 342, 312, 40, 'the watering can changed colour'),
    ],
  });
})();

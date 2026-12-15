'use strict';
/* Scenes 5-6: Desert Oasis Caravan and Coral Reef Lagoon, the two hardest
   hunts: eleven and twelve differences, several of them small. */
(function registerOasisAndReef() {
  const P = Twinlight.Paint;
  const D = (id, x, y, r, label) => ({ id, x, y, r, label });

  function paintDesertOasis(ctx, alt) {
    P.fillSky(ctx, '#ffe3b3', '#ffd29d', '#ffb98a');
    P.paintGlow(ctx, 96, 58, 78, 'rgba(255,180,90,0.65)');
    P.paintCircle(ctx, 96, 58, 30, '#ffb703');
    P.paintCloud(ctx, 330, 44, 0.8, 'rgba(255,246,230,0.8)');
    P.paintCloud(ctx, 520, 76, 0.62, 'rgba(255,240,220,0.7)');
    P.paintBird(ctx, 250, 78, 12, '#8a5a3b'); P.paintBird(ctx, 292, 98, 9, '#8a5a3b');
    if (!P.hasDifference(alt, 'missing-bird')) P.paintBird(ctx, 428, 60, 11, '#8a5a3b');
    // Dunes in three layers.
    function dune(y, colour, lift) {
      ctx.fillStyle = colour; ctx.beginPath(); ctx.moveTo(0, 352);
      ctx.lineTo(0, y); ctx.quadraticCurveTo(180, y - lift, 360, y + 6);
      ctx.quadraticCurveTo(500, y + lift * 0.5, 616, y - lift * 0.4);
      ctx.lineTo(616, 352); ctx.closePath(); ctx.fill();
    }
    dune(190, '#f2c184', 44); dune(238, '#eab173', 38); dune(292, '#e09f5f', 30);
    ctx.strokeStyle = 'rgba(160,100,50,0.4)'; ctx.lineWidth = 2.2;
    for (const [y, seed] of [[226, 3], [268, 8], [314, 13]]) {
      const r = P.seededRandom(seed);
      for (let x = 10; x < 590; x += 46 + r() * 30) {
        ctx.beginPath(); ctx.arc(x + 16, y + r() * 8, 15, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      }
    }
    // Oasis pool with palm reflection; reflection colour changes.
    P.paintEllipse(ctx, 150, 312, 118, 30, '#57b8c9');
    P.paintEllipse(ctx, 150, 308, 104, 24, '#7fd1de');
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 5; i++) {
      P.paintEllipse(ctx, 112 + i * 20, 304 + (i % 2) * 12, 15, 3,
        P.hasDifference(alt, 'pool-reflection') ? '#ffd166' : '#2a7f6e');
    }
    ctx.globalAlpha = 1;
    // Palms; one palm loses a frond cluster / dates change colour.
    function palmTree(x, y, height, lean, dateColour) {
      ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.4, y - height * 0.6, x + lean, y - height); ctx.stroke();
      ctx.strokeStyle = 'rgba(90,60,30,0.5)'; ctx.lineWidth = 2;
      for (let i = 1; i < 5; i++) {
        P.paintLine(ctx, x + lean * i / 5 - 5, y - height * i / 5,
          x + lean * i / 5 + 5, y - height * i / 5 - 4, 'rgba(90,60,30,0.5)', 2);
      }
      const topX = x + lean, topY = y - height;
      for (let i = 0; i < 8; i++) {
        const angle = -2.9 + i * 0.42;
        ctx.strokeStyle = i % 2 ? '#3e8e5a' : '#57a05a'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(topX, topY);
        ctx.quadraticCurveTo(topX + Math.cos(angle) * 44, topY + Math.sin(angle) * 40 - 12,
          topX + Math.cos(angle) * 72, topY + Math.sin(angle) * 56 + 18);
        ctx.stroke();
      }
      for (let i = 0; i < 6; i++) {
        P.paintCircle(ctx, topX - 10 + (i % 3) * 10, topY + 10 + Math.floor(i / 3) * 10, 5, dateColour);
      }
    }
    palmTree(70, 308, 150, 34, P.hasDifference(alt, 'date-colour') ? '#7b5ea7' : '#f4842c');
    palmTree(238, 300, 122, -30, '#f4842c');
    palmTree(560, 306, 138, -38, '#e76f51');
    // Tents with patterned bands; one band pattern count changes.
    function caravanTent(x, y, colour, bands) {
      P.paintTriangle(ctx, x - 62, y, x + 62, y, x, y - 78, colour);
      ctx.save(); ctx.beginPath();
      ctx.moveTo(x - 62, y); ctx.lineTo(x + 62, y); ctx.lineTo(x, y - 78);
      ctx.closePath(); ctx.clip();
      for (let i = 0; i < bands; i++) {
        P.paintRoundedRect(ctx, x - 62, y - 16 - i * 18, 124, 7, 2, '#fff3d6');
      }
      ctx.restore();
      P.paintTriangle(ctx, x - 17, y, x + 17, y, x, y - 44, '#4a3325');
      P.paintLine(ctx, x, y - 78, x, y - 100, '#7a5a3b', 3.4);
    }
    caravanTent(356, 300, '#c1663e', P.hasDifference(alt, 'tent-bands') ? 1 : 3);
    caravanTent(486, 308, '#2a7f9e', 2);
    P.paintFlag(ctx, 356, 200, P.hasDifference(alt, 'tent-flag') ? '#06d6a0' : '#e63946', false);
    P.paintFlag(ctx, 486, 208, '#ffd166', true);
    // Camels (simple silhouettes); saddle colour and a missing pack change.
    function camel(x, y, scale, saddleColour, withPack) {
      ctx.fillStyle = '#c68b59';
      P.paintEllipse(ctx, x, y, 44 * scale, 20 * scale, '#c68b59');
      P.paintEllipse(ctx, x - 14 * scale, y - 18 * scale, 17 * scale, 14 * scale, '#c68b59');
      P.paintEllipse(ctx, x + 14 * scale, y - 18 * scale, 17 * scale, 14 * scale, '#c68b59');
      ctx.strokeStyle = '#c68b59'; ctx.lineWidth = 13 * scale; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + 38 * scale, y - 8 * scale);
      ctx.quadraticCurveTo(x + 56 * scale, y - 34 * scale, x + 62 * scale, y - 48 * scale); ctx.stroke();
      P.paintEllipse(ctx, x + 68 * scale, y - 50 * scale, 13 * scale, 8 * scale, '#c68b59', 0.3);
      P.paintCircle(ctx, x + 70 * scale, y - 54 * scale, 2.4 * scale, '#4a3325');
      ctx.lineWidth = 8 * scale;
      for (const dx of [-30, -14, 20, 34]) {
        ctx.beginPath(); ctx.moveTo(x + dx * scale, y + 14 * scale);
        ctx.lineTo(x + dx * scale, y + 52 * scale); ctx.stroke();
      }
      ctx.lineWidth = 5 * scale;
      ctx.beginPath(); ctx.moveTo(x - 44 * scale, y - 6 * scale);
      ctx.quadraticCurveTo(x - 56 * scale, y + 16 * scale, x - 50 * scale, y + 34 * scale); ctx.stroke();
      P.paintRoundedRect(ctx, x - 22 * scale, y - 34 * scale, 44 * scale, 17 * scale, 5, saddleColour);
      if (withPack) {
        P.paintRoundedRect(ctx, x - 46 * scale, y - 22 * scale, 22 * scale, 26 * scale, 4, '#7b5ea7');
        P.paintRoundedRect(ctx, x + 26 * scale, y - 22 * scale, 22 * scale, 26 * scale, 4, '#2a9d8f');
      }
    }
    camel(150, 252, 0.92, P.hasDifference(alt, 'saddle-colour') ? '#06d6a0' : '#e63946',
      !P.hasDifference(alt, 'missing-pack'));
    camel(512, 238, 0.66, '#ffd166', true);
    // Clay jars by the pool; one jar is missing.
    function clayJar(x, y, colour) {
      P.paintEllipse(ctx, x, y, 15, 19, colour);
      P.paintRoundedRect(ctx, x - 7, y - 26, 14, 10, 3, colour);
      P.paintRoundedRect(ctx, x - 15, y - 4, 30, 5, 2, '#fff3d6');
    }
    clayJar(282, 322, '#b56545');
    if (!P.hasDifference(alt, 'missing-jar')) clayJar(318, 326, '#c97b57');
    clayJar(352, 322, '#a8542f');
    // Campfire with stones; flame colour changes.
    for (let i = 0; i < 7; i++) {
      const a = i * Math.PI * 2 / 7;
      P.paintEllipse(ctx, 428 + Math.cos(a) * 24, 330 + Math.sin(a) * 8, 8, 5.4, '#8d99ae');
    }
    P.paintLine(ctx, 412, 334, 444, 326, '#7a5a3b', 6);
    P.paintLine(ctx, 444, 334, 412, 326, '#5b4636', 6);
    const flame = P.hasDifference(alt, 'flame-colour') ? '#4cc9f0' : '#f4842c';
    P.paintTriangle(ctx, 414, 330, 442, 330, 428, 296, flame);
    P.paintTriangle(ctx, 420, 330, 436, 330, 428, 308, '#ffd166');
    P.paintGlow(ctx, 428, 318, 40, 'rgba(255,170,80,0.4)');
    // Rug with diamond pattern; centre diamond colour changes.
    ctx.save(); ctx.translate(520, 332); ctx.transform(1, 0, -0.25, 0.42, 0, 0);
    P.paintRoundedRect(ctx, -52, -30, 104, 60, 4, '#9c3d54');
    P.paintRoundedRect(ctx, -44, -22, 88, 44, 3, '#c1663e');
    ctx.restore();
    P.paintTriangle(ctx, 520, 318, 538, 332, 520, 346,
      P.hasDifference(alt, 'rug-diamond') ? '#06d6a0' : '#ffd166');
    P.paintTriangle(ctx, 520, 346, 502, 332, 520, 318,
      P.hasDifference(alt, 'rug-diamond') ? '#06d6a0' : '#ffd166');
    // Cactus with a flower that vanishes.
    P.paintRoundedRect(ctx, 36, 268, 17, 62, 8, '#3e8e5a');
    P.paintRoundedRect(ctx, 16, 288, 12, 30, 6, '#3e8e5a');
    P.paintRoundedRect(ctx, 16, 288, 26, 11, 5, '#3e8e5a');
    P.paintRoundedRect(ctx, 58, 282, 12, 34, 6, '#357a4c');
    P.paintRoundedRect(ctx, 46, 282, 24, 11, 5, '#357a4c');
    if (!P.hasDifference(alt, 'cactus-flower')) {
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5;
        P.paintCircle(ctx, 44 + Math.cos(a) * 7, 262 + Math.sin(a) * 7, 6, '#ef476f');
      }
      P.paintCircle(ctx, 44, 262, 4, '#ffd166');
    }
    P.speckleTexture(ctx, 31, 180, ['#ffffff', '#c97b57'], 150, 352, 1.9);
    P.paintVignette(ctx);
  }

  function paintCoralReef(ctx, alt) {
    P.fillSky(ctx, '#7fd8e8', '#2a9db8', '#14607e');
    // Light rays from the surface.
    ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffffff';
    for (const x of [70, 210, 370, 510]) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 44, 0);
      ctx.lineTo(x + 96, 352); ctx.lineTo(x + 30, 352); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.moveTo(0, 14);
    for (let x = 0; x <= 616; x += 44) ctx.quadraticCurveTo(x + 22, 2, x + 44, 14);
    ctx.lineTo(616, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    // Sandy floor.
    ctx.fillStyle = '#ecd9a8'; ctx.beginPath();
    ctx.moveTo(0, 316); ctx.quadraticCurveTo(200, 296, 400, 314);
    ctx.quadraticCurveTo(530, 324, 616, 310);
    ctx.lineTo(616, 352); ctx.lineTo(0, 352); ctx.closePath(); ctx.fill();
    P.speckleTexture(ctx, 61, 150, ['#ffffff', '#c9a86a'], 306, 352, 2);
    // Rocks.
    P.paintEllipse(ctx, 92, 318, 86, 36, '#5e7a8c');
    P.paintEllipse(ctx, 520, 322, 96, 34, '#54707f');
    P.paintEllipse(ctx, 308, 332, 90, 26, '#67859a');
    // Branching coral; one branch cluster changes colour.
    function branchCoral(x, y, colour, seed) {
      const r = P.seededRandom(seed);
      ctx.strokeStyle = colour; ctx.lineCap = 'round';
      function branch(bx, by, angle, length, width, depth) {
        if (depth === 0 || length < 7) { P.paintCircle(ctx, bx, by, width * 0.8, colour); return; }
        const ex = bx + Math.cos(angle) * length, ey = by + Math.sin(angle) * length;
        ctx.lineWidth = width;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
        branch(ex, ey, angle - 0.42 - r() * 0.25, length * 0.74, width * 0.72, depth - 1);
        branch(ex, ey, angle + 0.38 + r() * 0.25, length * 0.74, width * 0.72, depth - 1);
      }
      branch(x, y, -Math.PI / 2, 42, 10, 4);
    }
    branchCoral(78, 326, P.hasDifference(alt, 'coral-colour') ? '#9b5de5' : '#ef6f6c', 4);
    branchCoral(548, 330, '#f78c6b', 8);
    branchCoral(448, 338, '#ef476f', 12);
    // Fan coral and tube sponges; sponge count changes.
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = P.hasDifference(alt, 'fan-coral-colour') ? '#2ee6c8' : '#c77dff';
    ctx.beginPath();
    ctx.moveTo(180, 330); ctx.quadraticCurveTo(140, 262, 196, 244);
    ctx.quadraticCurveTo(238, 268, 214, 330); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(90,40,140,0.55)'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath(); ctx.moveTo(196, 330);
      ctx.quadraticCurveTo(160 + i * 14, 292, 158 + i * 15, 256 + Math.abs(i - 2.5) * 7); ctx.stroke();
    }
    const sponges = P.hasDifference(alt, 'sponge-count') ? 2 : 4;
    for (let i = 0; i < sponges; i++) {
      const sx = 252 + i * 24;
      P.paintRoundedRect(ctx, sx, 296 - (i % 2) * 16, 17, 42 + (i % 2) * 16, 7, '#ffd166');
      P.paintEllipse(ctx, sx + 8.5, 298 - (i % 2) * 16, 7, 3.6, '#c98f2d');
    }
    // Seaweed strands; one strand is missing.
    function seaweed(x, height, colour) {
      ctx.strokeStyle = colour; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, 340);
      ctx.bezierCurveTo(x - 16, 340 - height * 0.4, x + 16, 340 - height * 0.7, x - 6, 340 - height);
      ctx.stroke();
      for (let i = 1; i < 4; i++) {
        P.paintLeaf(ctx, x + (i % 2 ? 4 : -6), 340 - height * i / 4, 20, i % 2 ? -0.5 : -2.6, colour);
      }
    }
    seaweed(128, 118, '#2a9d6e');
    if (!P.hasDifference(alt, 'missing-seaweed')) seaweed(404, 96, '#35b57f');
    seaweed(592, 128, '#2a9d6e');
    // Fish school; one fish changes colour, one is missing.
    P.paintFish(ctx, 150, 108, 21, '#ffd166', false);
    P.paintFish(ctx, 206, 82, 16, '#f78c6b', false);
    P.paintFish(ctx, 262, 116, 18, P.hasDifference(alt, 'fish-colour') ? '#06d6a0' : '#4cc9f0', false);
    if (!P.hasDifference(alt, 'missing-fish')) P.paintFish(ctx, 470, 92, 19, '#ef476f', true);
    P.paintFish(ctx, 522, 132, 15, '#ffd166', true);
    P.paintFish(ctx, 96, 168, 14, '#c77dff', false);
    P.paintFish(ctx, 348, 70, 13, '#f4842c', false);
    // Turtle swimming; shell pattern spots change.
    const turtleX = 356, turtleY = 178;
    P.paintEllipse(ctx, turtleX - 44, turtleY + 18, 22, 9, '#57a05a', 0.7);
    P.paintEllipse(ctx, turtleX + 40, turtleY + 20, 22, 9, '#57a05a', -0.7);
    P.paintEllipse(ctx, turtleX, turtleY, 52, 34, '#3e7d44');
    P.paintEllipse(ctx, turtleX, turtleY - 4, 42, 26, '#57a05a');
    const spots = P.hasDifference(alt, 'turtle-spots') ? 3 : 6;
    const spotAt = [[-24, -10], [0, -16], [24, -10], [-14, 8], [14, 8], [0, 2]];
    for (let i = 0; i < spots; i++) {
      P.paintEllipse(ctx, turtleX + spotAt[i][0], turtleY + spotAt[i][1], 9, 7, '#2f6136');
    }
    P.paintCircle(ctx, turtleX + 62, turtleY - 6, 14, '#6fae63');
    P.paintCircle(ctx, turtleX + 67, turtleY - 10, 2.6, '#10233b');
    // Octopus on a rock; tentacle count / colour of bow changes.
    P.paintEllipse(ctx, 140, 262, 30, 26, '#e77fb1');
    P.paintCircle(ctx, 130, 258, 3.4, '#10233b'); P.paintCircle(ctx, 150, 258, 3.4, '#10233b');
    ctx.strokeStyle = '#e77fb1'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(118 + i * 11, 282);
      ctx.quadraticCurveTo(112 + i * 13, 300, 122 + i * 11, 306); ctx.stroke();
    }
    const bowColour = P.hasDifference(alt, 'octopus-bow') ? '#ffd166' : '#4cc9f0';
    P.paintTriangle(ctx, 158, 238, 140, 228, 142, 248, bowColour);
    P.paintTriangle(ctx, 158, 238, 176, 228, 174, 248, bowColour);
    P.paintCircle(ctx, 158, 238, 5, bowColour);
    // Treasure chest; lid open vs shut and gem colour.
    P.paintRoundedRect(ctx, 486, 286, 76, 42, 5, '#7a5a3b');
    P.paintRoundedRect(ctx, 486, 286, 76, 12, 5, '#5b4636');
    if (P.hasDifference(alt, 'chest-lid')) {
      ctx.save(); ctx.translate(486, 288); ctx.rotate(-0.62);
      P.paintRoundedRect(ctx, 0, -20, 76, 22, 9, '#8a6a44'); ctx.restore();
      for (let i = 0; i < 8; i++) P.paintCircle(ctx, 498 + i * 8, 284 - (i % 2) * 6, 6, '#ffd166');
      P.paintStar(ctx, 524, 272, 9, '#ef476f');
    } else {
      P.paintRoundedRect(ctx, 486, 266, 76, 24, 11, '#8a6a44');
    }
    P.paintRoundedRect(ctx, 516, 292, 16, 20, 3, '#ffd166');
    P.paintCircle(ctx, 524, 300, 4, '#7a5a1f');
    // Starfish and shells; starfish colour changes, a shell is missing.
    P.paintStar(ctx, 232, 334, 17, P.hasDifference(alt, 'starfish-colour') ? '#4cc9f0' : '#f4842c');
    function shell(x, y, colour) {
      ctx.fillStyle = colour; ctx.beginPath();
      ctx.moveTo(x - 15, y); ctx.quadraticCurveTo(x, y - 24, x + 15, y);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(120,70,90,0.5)'; ctx.lineWidth = 1.8;
      for (const dx of [-9, -3, 3, 9]) P.paintLine(ctx, x, y, x + dx, y - 17, 'rgba(120,70,90,0.5)', 1.8);
    }
    shell(330, 342, '#f6c9d8');
    if (!P.hasDifference(alt, 'missing-shell')) shell(372, 346, '#f2d492');
    // Bubble columns; one column has fewer bubbles.
    function bubbleColumn(x, count, seed) {
      const r = P.seededRandom(seed);
      for (let i = 0; i < count; i++) {
        const bx = x + (r() - 0.5) * 22, by = 300 - i * 34 - r() * 10, br = 4 + r() * 6;
        ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.stroke();
        P.paintCircle(ctx, bx - br * 0.35, by - br * 0.35, br * 0.24, 'rgba(255,255,255,0.9)');
      }
    }
    bubbleColumn(56, 6, 21);
    bubbleColumn(452, P.hasDifference(alt, 'bubble-count') ? 3 : 7, 33);
    bubbleColumn(580, 5, 47);
    P.speckleTexture(ctx, 71, 130, ['#ffffff', '#bfefff'], 0, 320, 1.7);
    P.paintVignette(ctx);
  }

  Twinlight.SCENES.push({
    id: 'desert-oasis', name: 'Desert Oasis Caravan', sub: 'dunes, palms & camels',
    paintScene: paintDesertOasis,
    differences: [
      D('missing-bird', 428, 60, 30, 'a desert bird is missing'),
      D('date-colour', 104, 168, 36, 'the dates turned violet'),
      D('tent-flag', 368, 208, 32, 'the tent flag changed colour'),
      D('tent-bands', 356, 258, 48, 'the tent lost its bands'),
      D('saddle-colour', 150, 224, 40, 'the camel saddle changed colour'),
      D('missing-pack', 112, 240, 40, 'a camel pack is missing'),
      D('pool-reflection', 150, 308, 48, 'the pool reflection turned gold'),
      D('missing-jar', 318, 320, 32, 'a clay jar is missing'),
      D('flame-colour', 428, 314, 38, 'the campfire flame turned blue'),
      D('rug-diamond', 520, 332, 36, 'the rug diamond changed colour'),
      D('cactus-flower', 44, 262, 32, 'the cactus flower vanished'),
    ],
  });
  Twinlight.SCENES.push({
    id: 'coral-reef', name: 'Coral Reef Lagoon', sub: 'turtle, chest & coral',
    paintScene: paintCoralReef,
    differences: [
      D('fish-colour', 262, 116, 36, 'a blue fish turned green'),
      D('missing-fish', 470, 92, 36, 'a pink fish is missing'),
      D('turtle-spots', 356, 174, 52, 'the turtle lost shell spots'),
      D('octopus-bow', 158, 238, 32, 'the octopus bow changed colour'),
      D('coral-colour', 78, 282, 52, 'the coral turned violet'),
      D('sponge-count', 300, 308, 48, 'two tube sponges vanished'),
      D('missing-seaweed', 404, 292, 44, 'a seaweed strand is missing'),
      D('chest-lid', 524, 282, 48, 'the treasure chest opened'),
      D('starfish-colour', 232, 334, 32, 'the starfish turned blue'),
      D('missing-shell', 372, 338, 32, 'a shell is missing'),
      D('bubble-count', 452, 196, 56, 'the bubble column thinned'),
      D('fan-coral-colour', 196, 288, 48, 'the fan coral turned teal'),
    ],
  });
})();

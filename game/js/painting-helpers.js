'use strict';
/* Painting helpers shared by every scene: seeded speckle, gradients and
   small illustrated shapes. Both panels call the same painters, so the only
   differences are the ones a scene deliberately plants. */
window.Twinlight = window.Twinlight || {};
const Twinlight = window.Twinlight;
Twinlight.PANEL_W = 616;
Twinlight.PANEL_H = 352;
Twinlight.SCENES = [];

function seededRandom(seed) {
  let state = seed >>> 0;
  return function nextSeededValue() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
function verticalGradient(ctx, topColour, bottomColour, height) {
  const grad = ctx.createLinearGradient(0, 0, 0, height || Twinlight.PANEL_H);
  grad.addColorStop(0, topColour); grad.addColorStop(1, bottomColour);
  return grad;
}
function fillSky(ctx, topColour, midColour, bottomColour) {
  const grad = ctx.createLinearGradient(0, 0, 0, Twinlight.PANEL_H);
  grad.addColorStop(0, topColour); grad.addColorStop(0.55, midColour);
  grad.addColorStop(1, bottomColour);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, Twinlight.PANEL_W, Twinlight.PANEL_H);
}
function paintCircle(ctx, x, y, radius, colour) {
  ctx.fillStyle = colour; ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
}
function paintEllipse(ctx, x, y, rx, ry, colour, rotation) {
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation || 0, 0, Math.PI * 2); ctx.fill();
}
function paintRoundedRect(ctx, x, y, w, h, radius, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius); ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius); ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath(); ctx.fill();
}
function paintTriangle(ctx, x1, y1, x2, y2, x3, y3, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}
function paintLine(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour; ctx.lineWidth = width || 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function paintGlow(ctx, x, y, radius, colour) {
  const grad = ctx.createRadialGradient(x, y, 2, x, y, radius);
  grad.addColorStop(0, colour); grad.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
}
function speckleTexture(ctx, seed, count, colours, yFrom, yTo, maxRadius) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = 0.04 + rand() * 0.13;
    paintCircle(ctx, rand() * Twinlight.PANEL_W,
      yFrom + rand() * (yTo - yFrom), 0.7 + rand() * (maxRadius || 2.2),
      colours[Math.floor(rand() * colours.length)]);
  }
  ctx.globalAlpha = 1;
}
function paintStar(ctx, x, y, size, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / 5;
    const r = i % 2 === 0 ? size : size * 0.45;
    const px = x + Math.cos(angle) * r, py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}
function paintLeaf(ctx, x, y, length, angle, colour) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.moveTo(0, 0); ctx.quadraticCurveTo(length * 0.5, -length * 0.32, length, 0);
  ctx.quadraticCurveTo(length * 0.5, length * 0.32, 0, 0); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(length - 3, 0); ctx.stroke();
  ctx.restore();
}
function paintCloud(ctx, x, y, scale, colour) {
  paintEllipse(ctx, x, y, 34 * scale, 13 * scale, colour);
  paintEllipse(ctx, x - 24 * scale, y + 4 * scale, 22 * scale, 10 * scale, colour);
  paintEllipse(ctx, x + 26 * scale, y + 4 * scale, 24 * scale, 11 * scale, colour);
  paintEllipse(ctx, x + 2 * scale, y - 9 * scale, 22 * scale, 12 * scale, colour);
}
function paintBird(ctx, x, y, size, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size, y); ctx.quadraticCurveTo(x - size * 0.4, y - size * 0.7, x, y);
  ctx.quadraticCurveTo(x + size * 0.4, y - size * 0.7, x + size, y);
  ctx.stroke();
}
function paintWaveRow(ctx, y, colour, amplitude, seed) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = colour; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let x = 8; x < Twinlight.PANEL_W - 20; x += 34 + rand() * 22) {
    ctx.beginPath(); ctx.arc(x + 12, y + rand() * 6, 11, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  void amplitude;
}
function paintVignette(ctx) {
  const grad = ctx.createRadialGradient(308, 160, 190, 308, 176, 430);
  grad.addColorStop(0, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(10,8,30,0.28)');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, Twinlight.PANEL_W, Twinlight.PANEL_H);
}
function paintWindow(ctx, x, y, w, h, lit) {
  paintRoundedRect(ctx, x - 2, y - 2, w + 4, h + 4, 3, 'rgba(30,20,20,0.75)');
  paintRoundedRect(ctx, x, y, w, h, 2, lit ? '#ffd166' : '#33415e');
  if (lit) paintGlow(ctx, x + w / 2, y + h / 2, w * 1.5, 'rgba(255,209,102,0.35)');
  paintLine(ctx, x + w / 2, y, x + w / 2, y + h, 'rgba(30,20,20,0.55)', 1.6);
}
function paintFlag(ctx, x, y, colour, flip) {
  paintLine(ctx, x, y, x, y + 34, '#5b4636', 3);
  paintTriangle(ctx, x, y + 2, x + (flip ? -26 : 26), y + 9, x, y + 17, colour);
}
function paintLantern(ctx, x, y, colour, lit) {
  if (lit) paintGlow(ctx, x, y, 34, 'rgba(255,190,90,0.45)');
  paintEllipse(ctx, x, y, 13, 16, lit ? colour : '#5a5f73');
  ctx.strokeStyle = 'rgba(60,30,20,0.5)'; ctx.lineWidth = 1.4;
  for (const dx of [-8, -3, 3, 8]) {
    ctx.beginPath(); ctx.moveTo(x + dx * 0.5, y - 15);
    ctx.quadraticCurveTo(x + dx, y, x + dx * 0.5, y + 15); ctx.stroke();
  }
  paintRoundedRect(ctx, x - 7, y - 20, 14, 5, 2, '#7a4a2b');
  paintRoundedRect(ctx, x - 7, y + 15, 14, 5, 2, '#7a4a2b');
  paintLine(ctx, x, y + 20, x, y + 30, '#c0392b', 2);
}
function paintPineTree(ctx, x, y, height, colour, snowColour) {
  paintRoundedRect(ctx, x - 4, y - height * 0.18, 8, height * 0.18, 2, '#5b4636');
  for (let tier = 0; tier < 3; tier++) {
    const w = height * (0.52 - tier * 0.11), top = y - height + tier * height * 0.24;
    paintTriangle(ctx, x - w / 2, top + height * 0.42, x + w / 2, top + height * 0.42, x, top, colour);
    if (snowColour) paintTriangle(ctx, x - w * 0.2, top + height * 0.17, x + w * 0.2, top + height * 0.17, x, top, snowColour);
  }
}
function paintFish(ctx, x, y, size, colour, flip) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  paintEllipse(ctx, 0, 0, size, size * 0.45, colour);
  paintTriangle(ctx, -size * 0.8, 0, -size * 1.45, -size * 0.55, -size * 1.45, size * 0.55, colour);
  paintCircle(ctx, size * 0.55, -size * 0.12, size * 0.11, '#10233b');
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(size * 0.1, 0, size * 0.5, -1, 1); ctx.stroke();
  ctx.restore();
}
function hasDifference(altSet, id) { return !!(altSet && altSet.has(id)); }

Twinlight.Paint = {
  seededRandom, verticalGradient, fillSky, paintCircle, paintEllipse,
  paintRoundedRect, paintTriangle, paintLine, paintGlow, speckleTexture,
  paintStar, paintLeaf, paintCloud, paintBird, paintWaveRow, paintVignette,
  paintWindow, paintFlag, paintLantern, paintPineTree, paintFish, hasDifference,
};

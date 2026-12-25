// 台中夜市聖誕夜 — papercraft pop-up diorama (xikhar/papercraft skill, MIT)
// PAPER SPEC
// BRIEF    Taichung night market on Christmas Eve: red lanterns, food stalls, a big
//          Christmas tree, falling snow, warm and cosy. All code-generated, no AI images.
// SUBJECT  A curved market lane lined with stalls; the Christmas tree is the landmark.
// STOCK    Matte cardstock, quiet fibre (harness default paper).
// PALETTE  Night navy ground, lantern red / warm amber lead, pine green + cream accents,
//          dark brown ink, navy shadows.
// LIGHT    Harness "night" mood: pale-blue moon key, warm lamp pools at every stall.
// LENS     Harness macro lens, pitch 47, tilt-shift focus band.
// GROUND   Printed dark street sheet: curved lane, paving ticks, snow drifts at edges.
// LAYOUT   Lane bends through frame; stalls both sides, tree at the bend, lantern poles,
//          crates/stools/people groups, pine trees and houses behind.
// MOTION   Pieces rise on hinges with overshoot (harness), gentle sway; drag to look,
//          WASD / joystick walk the hero; fold only via its button.
// LIFE     Falling snow (paper-life fallers), steam puffs over food stalls.
// TYPES    drawnPiece layered cards; crosses for tree/pines/lantern poles.
// SOUND    Felt-piano Jingle Bells loop (music button), paper flaps, tap chimes.
// BANNED   Gloss, grey shadows, sticker halos, edge-on slivers, copied example subjects.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';
import { FeltPianoPlayer } from 'papercraft/lib/paper-music.js';

const C = {
  ground: '#2e3350', lane: '#4a4468', laneEdge: '#6a5f8a', snow: '#e8ecf4', snowShade: '#c3cbe0',
  red: '#c93b2e', redDeep: '#9c2a20', amber: '#f2a93b', lantern: '#e8542f', glow: '#ffd27a',
  pine: '#2f6b4a', pineDeep: '#21503a', cream: '#f3e6c8', ink: '#2a1608', wood: '#8a5a34',
  woodDeep: '#6b4226', teal: '#2e7d74', pink: '#e88ca0', wall: '#d9c39a', roof: '#7a3b2e',
};
const laneX = (z) => Math.sin(z * 0.11 + 0.6) * 5 + Math.sin(z * 0.05) * 3;
const HERO_AT = [laneX(10), 10];
const H = createHarness({
  ground: C.ground, mood: 'night', play: true, autoOpen: false,
  view: { pitch: 47, dist: 46, target: [HERO_AT[0], 1.5, HERO_AT[1] - 6] },
  bounds: { x0: -56, x1: 56, z0: -54, z1: 34 },
  walkArea: { x0: -24, x1: 24, z0: -38, z1: 20 },
  subject: HERO_AT,
});
const D = P2.draw2;
let rnd = P2.rng(71225);
const between = (a, b) => a + rnd() * (b - a);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];

// ---- printed ground: dark street, curved lane, snow drifts, paving ticks ----
H.printGround(({ g, ppu, X, Z, rnd: grnd, washes, torn, band, ribbon, drifts }) => {
  washes(['#343a5c', '#2a2f4c', '#3a3f63', '#2e3350']);
  // snow drifts along the edges (torn pale paper)
  for (let i = 0; i < 26; i++) {
    const z = -50 + grnd() * 82, side = grnd() < 0.5 ? -1 : 1;
    const x = laneX(z) + side * (9 + grnd() * 16), r = 2.5 + grnd() * 4;
    const pts = Array.from({ length: 18 }, (_, k) => {
      const a = k / 18 * Math.PI * 2, w = 1 + 0.16 * Math.sin(a * 3 + i);
      return [x + Math.cos(a) * r * w, z + Math.sin(a) * r * 0.55 * w];
    });
    torn(pts, P2.rgba(C.snow, 0.85), 'rgba(200,210,235,0.35)');
  }
  // the lane: pale torn border, warm-lit paving, centre dashes
  torn(band(laneX, (z) => 4.6 + Math.sin(z * 0.3) * 0.2), C.laneEdge);
  torn(band(laneX, (z) => 4.1 + Math.sin(z * 0.3 + 1) * 0.2), C.lane, 'rgba(255,210,150,0.18)');
  ribbon(laneX, 3.2, P2.rgba('#5a4f7d', 0.5), undefined, undefined, 0.5);
  for (let z = -52; z < 32; z += 2.2) {           // paving ticks across the lane
    g.strokeStyle = P2.rgba(C.snowShade, 0.28); g.lineWidth = 0.09 * ppu;
    g.beginPath(); g.moveTo(X(laneX(z) - 3.6), Z(z)); g.lineTo(X(laneX(z) + 3.6), Z(z + 0.4)); g.stroke();
  }
  for (let k = 0; k < 500; k++) {                  // snow speckles everywhere
    const x = -52 + grnd() * 104, z = -52 + grnd() * 84, r = (0.05 + grnd() * 0.09) * ppu;
    g.fillStyle = P2.rgba(C.snow, 0.35 + grnd() * 0.4);
    g.beginPath(); g.ellipse(X(x), Z(z), r * 1.4, r, grnd() * 3, 0, 7); g.fill();
  }
  drifts((x, y) => {                               // tiny warm confetti dots near stalls
    g.fillStyle = grnd() < 0.5 ? P2.rgba(C.amber, 0.5) : P2.rgba(C.pink, 0.45);
    g.beginPath(); g.arc(x, y, 1.6, 0, 7); g.fill();
  });
});

// ---- pieces (own designs, layered paper prints via drawnPiece) ----
const steamAt = [];
function stall(signColor, awningA, awningB, food) {
  return P2.drawnPiece((g, ink) => {
    // counter body
    g.fillStyle = ink(C.wood); D.rect(g, -1.5, 0, 3.0, 1.15, 0.06);
    g.fillStyle = ink(C.woodDeep, 'print'); for (let i = 0; i < 5; i++) D.rect(g, -1.5 + i * 0.62, 0.08, 0.07, 1.0);
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, -1.58, 1.12, 3.16, 0.14, 0.04);      // counter top
    // food piles on the counter
    const cols = { skewer: ['#d97b3f', '#b84a2e', '#e8a34c'], fruit: ['#e8542f', '#f2a93b', '#7fae4c'], bun: ['#f3e6c8', '#e8d3a8', '#f7efdb'] }[food];
    for (let i = 0; i < 6; i++) { g.fillStyle = ink(cols[i % 3], 'print'); D.ell(g, -1.25 + i * 0.5, 1.38, 0.2, 0.14); }
    // posts + striped awning
    g.fillStyle = ink(C.woodDeep); D.rect(g, -1.62, 1.1, 0.13, 1.55); D.rect(g, 1.49, 1.1, 0.13, 1.55);
    for (let i = 0; i < 7; i++) { g.fillStyle = ink(i % 2 ? awningB : awningA); D.poly(g, [[-1.85 + i * 0.53, 2.62], [-1.32 + i * 0.53, 2.62], [-1.45 + i * 0.53, 3.25], [-1.72 + i * 0.53, 3.25]]); }
    g.fillStyle = ink(C.snow, 'print'); D.rect(g, -1.8, 3.18, 3.6, 0.13, 0.05);            // snow on awning
    // hanging sign with a big character-like mark (abstract strokes, no real text)
    g.fillStyle = ink(signColor); D.rect(g, -0.55, 1.78, 1.1, 0.62, 0.08);
    g.fillStyle = ink(C.cream, 'print');
    D.rect(g, -0.34, 2.22, 0.68, 0.09); D.rect(g, -0.05, 1.9, 0.1, 0.42); D.rect(g, -0.3, 1.94, 0.6, 0.08);
    // two red lanterns under the awning corners
    for (const lx of [-1.45, 1.45]) {
      g.fillStyle = ink(C.ink, 'print'); D.rect(g, lx - 0.02, 2.42, 0.04, 0.2);
      g.fillStyle = ink(C.lantern); D.ell(g, lx, 2.14, 0.27, 0.3);
      g.fillStyle = ink(C.glow, 'print'); D.ell(g, lx, 2.14, 0.13, 0.17);
      g.fillStyle = ink(C.amber, 'print'); D.rect(g, lx - 0.05, 1.78, 0.1, 0.12);
    }
  }, { w: 3.9, h: 3.45, name: 'stall' });
}
function lanternPole() {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#4a3424'); D.rect(g, -0.09, 0, 0.18, 4.4);
    g.fillStyle = ink(C.woodDeep); D.rect(g, -1.15, 4.28, 2.3, 0.14, 0.05);
    g.fillStyle = ink(C.snow, 'print'); D.rect(g, -1.15, 4.4, 2.3, 0.1, 0.04);
    for (const lx of [-0.85, 0, 0.85]) {
      g.fillStyle = ink(C.ink, 'print'); D.rect(g, lx - 0.02, 3.95, 0.04, 0.33);
      g.fillStyle = ink(C.lantern); D.ell(g, lx, 3.58, 0.34, 0.38);
      g.fillStyle = ink(C.redDeep, 'print'); D.ell(g, lx, 3.58, 0.34, 0.1);
      g.fillStyle = ink(C.glow, 'print'); D.ell(g, lx, 3.58, 0.16, 0.22);
      g.fillStyle = ink(C.amber, 'print'); D.rect(g, lx - 0.06, 3.12, 0.12, 0.16);
    }
    g.fillStyle = ink('#4a3424'); D.rect(g, -0.3, 0, 0.6, 0.22, 0.05);
  }, { w: 2.5, h: 4.6, name: 'lantern pole' });
}
function christmasTree() {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodDeep); D.rect(g, -0.22, 0, 0.44, 0.7);
    const tiers = [[2.6, 0.55, 2.5], [2.05, 1.95, 2.3], [1.5, 3.25, 2.1], [0.95, 4.45, 1.9]];
    tiers.forEach(([w, y, h], i) => {
      g.fillStyle = ink(i % 2 ? C.pine : C.pineDeep);
      D.poly(g, [[-w / 2, y], [w / 2, y], [w * 0.18, y + h], [-w * 0.18, y + h]]);
      g.fillStyle = ink(C.snow, 'print'); D.ell(g, -w * 0.28, y + h * 0.32, w * 0.16, 0.09); D.ell(g, w * 0.3, y + h * 0.55, w * 0.13, 0.08);
    });
    // ornaments + string lights
    const orn = [C.red, C.amber, C.pink, C.glow, C.teal];
    let s = 7; const rr = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 42; i++) {
      const y = 0.9 + rr() * 5.0, wAt = 2.6 * (1 - (y - 0.55) / 6.4);
      g.fillStyle = ink(orn[i % orn.length], 'print');
      D.ell(g, (rr() - 0.5) * wAt * 0.85, y, 0.11, 0.11);
    }
    // gold star
    g.fillStyle = ink(C.amber);
    const star = []; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 0.2 : 0.48; star.push([Math.cos(a) * r, 6.75 + Math.sin(a) * r]); }
    D.poly(g, star);
    g.fillStyle = ink(C.glow, 'print'); D.ell(g, 0, 6.75, 0.13, 0.13);
    // gifts at the foot
    const gifts = [[-1.25, C.red, C.amber], [1.05, C.teal, C.cream], [0.35, C.pink, C.red]];
    for (const [gx, gc, rc] of gifts) {
      g.fillStyle = ink(gc); D.rect(g, gx - 0.34, 0, 0.68, 0.52, 0.04);
      g.fillStyle = ink(rc, 'print'); D.rect(g, gx - 0.07, 0, 0.14, 0.52); D.rect(g, gx - 0.34, 0.4, 0.68, 0.1);
    }
  }, { w: 3.0, h: 7.4, name: 'christmas tree' });
}
function pine() {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodDeep); D.rect(g, -0.14, 0, 0.28, 0.8);
    [[2.0, 0.6, 2.0], [1.55, 1.9, 1.9], [1.05, 3.1, 1.8]].forEach(([w, y, h], i) => {
      g.fillStyle = ink(i % 2 ? '#2a5c42' : C.pineDeep);
      D.poly(g, [[-w / 2, y], [w / 2, y], [0, y + h]]);
      g.fillStyle = ink(C.snow, 'print'); D.ell(g, -w * 0.22, y + h * 0.3, w * 0.15, 0.08);
    });
  }, { w: 2.2, h: 5.0, name: 'pine' });
}
function house(roof) {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.wall); D.rect(g, -1.5, 0, 3.0, 2.1, 0.05);
    g.fillStyle = ink(roof); D.poly(g, [[-1.8, 2.05], [1.8, 2.05], [0.9, 3.15], [-0.9, 3.15]]);
    g.fillStyle = ink(C.snow, 'print'); D.rect(g, -0.95, 3.08, 1.9, 0.14, 0.05);
    for (const wx of [-0.95, 0.45]) {
      g.fillStyle = ink(C.glow, 'print'); D.rect(g, wx, 1.15, 0.55, 0.65, 0.04);
      g.fillStyle = ink(C.woodDeep, 'print'); D.rect(g, wx + 0.24, 1.15, 0.07, 0.65); D.rect(g, wx, 1.44, 0.55, 0.07);
    }
    g.fillStyle = ink(C.teal); D.rect(g, -0.28, 0, 0.56, 1.05, 0.04);
    g.fillStyle = ink(C.red); D.ell(g, 1.28, 1.78, 0.2, 0.23);   // door lantern
    g.fillStyle = ink(C.glow, 'print'); D.ell(g, 1.28, 1.78, 0.09, 0.12);
  }, { w: 3.8, h: 3.35, name: 'house' });
}
function person(coat, hat) {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#3a3f5c'); D.rect(g, -0.2, 0, 0.16, 0.62); D.rect(g, 0.05, 0, 0.16, 0.62);
    g.fillStyle = ink(coat); D.rect(g, -0.34, 0.55, 0.68, 0.85, 0.16);
    g.fillStyle = ink(P2.shade(coat, -0.25), 'print'); D.rect(g, -0.34, 0.72, 0.68, 0.1);
    g.fillStyle = ink('#f1d9b8'); D.ell(g, 0, 1.62, 0.27, 0.28);
    g.fillStyle = ink(hat); D.rect(g, -0.29, 1.8, 0.58, 0.2, 0.09);
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.3, 1.78, 0.6, 0.09); D.ell(g, 0.3, 1.95, 0.1, 0.1);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.09, 1.62, 0.035, 0.045); D.ell(g, 0.09, 1.62, 0.035, 0.045);
    g.fillStyle = ink('#c9845a', 'print'); D.ell(g, -0.17, 1.52, 0.06, 0.04); D.ell(g, 0.17, 1.52, 0.06, 0.04);
  }, { w: 0.85, h: 2.1, name: 'person' });
}
const crate = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#a8683a'); D.rect(g, -0.5, 0, 1.0, 0.72, 0.04);
  g.fillStyle = ink('#7d4c26', 'print'); D.rect(g, -0.5, 0.2, 1.0, 0.09); D.rect(g, -0.5, 0.46, 1.0, 0.09);
  g.fillStyle = ink(C.snow, 'print'); D.rect(g, -0.5, 0.68, 1.0, 0.1, 0.04);
}, { w: 1.1, h: 0.85, name: 'crate' });
const stool = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.red); D.rect(g, -0.42, 0.52, 0.84, 0.16, 0.05);
  g.fillStyle = ink(C.redDeep); D.rect(g, -0.36, 0, 0.13, 0.55); D.rect(g, 0.23, 0, 0.13, 0.55);
  g.fillStyle = ink(C.snow, 'print'); D.rect(g, -0.42, 0.65, 0.84, 0.07, 0.03);
}, { w: 0.95, h: 0.78, name: 'stool' });
const snowman = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.snow); D.ell(g, 0, 0.55, 0.62, 0.58); D.ell(g, 0, 1.45, 0.42, 0.4);
  g.fillStyle = ink(C.red, 'print'); D.rect(g, -0.4, 1.12, 0.8, 0.16, 0.06); D.rect(g, 0.18, 0.78, 0.17, 0.42, 0.05);
  g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.13, 1.56, 0.045, 0.055); D.ell(g, 0.13, 1.56, 0.045, 0.055);
  D.ell(g, 0, 0.72, 0.05, 0.05); D.ell(g, 0, 0.48, 0.05, 0.05);
  g.fillStyle = ink(C.amber, 'print'); D.poly(g, [[0, 1.42], [0.42, 1.36], [0, 1.3]]);
  g.fillStyle = ink(C.woodDeep); D.poly(g, [[-0.4, 1.25], [-0.95, 1.7], [-0.88, 1.78], [-0.36, 1.38]]);
  D.poly(g, [[0.4, 1.25], [0.95, 1.62], [0.9, 1.72], [0.36, 1.38]]);
}, { w: 2.0, h: 2.0, name: 'snowman' });

// ---- layout: stalls along the lane, tree at the bend, fill behind ----
const stallStyles = [
  [C.red, C.red, C.cream, 'skewer'], [C.teal, C.teal, C.cream, 'fruit'],
  [C.amber, '#e88ca0', C.cream, 'bun'], [C.redDeep, C.amber, C.red, 'skewer'],
  ['#5a4f8a', '#5a4f8a', C.cream, 'fruit'], [C.teal, C.red, C.cream, 'bun'],
];
let si = 0;
for (let z = -30; z <= 14; z += 7.5) {
  for (const side of [-1, 1]) {
    if (z > -16 && z < -2 && side === 1) continue;              // clearing for the tree
    const x = laneX(z) + side * between(6.4, 7.4);
    const [sc, aa, ab, food] = stallStyles[si++ % stallStyles.length];
    const h = H.popup(...stall(sc, aa, ab, food), { x, z: z + between(-0.8, 0.8), yaw: side < 0 ? 0.32 : -0.32, scale: between(1.25, 1.45), sway: 0.15, solid: 1.7 });
    H.glowing(h.group);
    H.lamp(x - side * 1.6, 2.6, z + 1.2, 1.1, 12);
    steamAt.push([x - side * 0.8, 2.2, z + 0.8]);
    // stools + crates in front of some stalls
    if (rnd() < 0.8) H.popup(...stool(), { x: x - side * 3.1, z: z + between(-1.4, 1.4), yaw: between(-0.4, 0.4), scale: 1.15 });
    if (rnd() < 0.7) H.popup(...crate(), { x: x + side * 2.6, z: z + between(-1.6, 1.6), yaw: between(-0.5, 0.5), scale: between(1.1, 1.5) });
  }
}
// lantern poles down the middle edges of the lane
for (let z = -32; z <= 16; z += 8) {
  const side = (z / 8) % 2 === 0 ? -1 : 1;
  const x = laneX(z) + side * 4.9;
  const h = H.popup(...lanternPole(), { x, z, cross: true, scale: 1.15, sway: 0.2, solid: 0.45 });
  H.glowing(h.group);
  H.lamp(x, 4.2, z, 1.2, 13);
}
// the Christmas tree at the bend (crossed cards so it reads from every side)
{
  const x = laneX(-9) + 8.6, z = -9;
  const h = H.popup(...christmasTree(), { x, z, cross: true, scale: 1.55, sway: 0.12, solid: 1.3 });
  H.glowing(h.group);
  H.lamp(x, 5.5, z + 1, 1.4, 16);
  H.popup(...snowman(), { x: x - 4.6, z: z + 3.4, yaw: -0.25, scale: 1.25 });
  H.popup(...crate(), { x: x + 3.8, z: z + 2.8, yaw: 0.4, scale: 1.4 });
}
// people strolling the lane
const coats = ['#c93b2e', '#2e7d74', '#e8a34c', '#5a4f8a', '#e88ca0', '#4f6a8a'];
for (let i = 0; i < 14; i++) {
  const z = between(-30, 15), x = laneX(z) + between(-3.2, 3.2);
  H.popup(...person(pick(coats), pick([C.red, C.teal, C.amber])), { x, z, yaw: between(-0.5, 0.5), scale: between(1.05, 1.3), sway: 0.5 });
}
// houses + pines behind the stalls, both sides
for (let z = -38; z <= 20; z += 6.5) {
  for (const side of [-1, 1]) {
    const x = laneX(z) + side * between(13.5, 17);
    if (rnd() < 0.62) {
      const h = H.popup(...house(pick([C.roof, '#5a4f8a', '#2e5c50'])), { x, z: z + between(-1.5, 1.5), yaw: side < 0 ? 0.22 : -0.22, scale: between(1.5, 1.9) });
      H.glowing(h.group);
    } else {
      H.popup(...pine(), { x, z: z + between(-1.5, 1.5), cross: true, scale: between(1.3, 1.8), sway: 0.4 });
    }
  }
}
// far backdrop: big pines + houses so the ground never shows bare
for (let i = 0; i < 34; i++) {
  const z = between(-50, 26), side = rnd() < 0.5 ? -1 : 1;
  const x = laneX(z) + side * between(20, 34);
  if (rnd() < 0.7) H.popup(...pine(), { x, z, cross: true, scale: between(1.7, 2.4), sway: 0.35 });
  else { const h = H.popup(...house(C.roof), { x, z, yaw: between(-0.4, 0.4), scale: between(1.9, 2.3) }); H.glowing(h.group); }
}
// big blurred foreground pieces at the bottom edge (miniature scale)
for (const [sx, dz, s] of [[-1.05, 5.5, 2.0], [1.05, 6.5, 2.1], [0.35, 8.5, 1.6]]) {
  const p = H.groundAt(sx, -1); if (!p) continue;
  const h = H.popup(...lanternPole(), { x: p.x, z: p.z + dz, cross: true, scale: s, sway: 0.2 });
  H.glowing(h.group);
}

// ---- hero: a Santa-hat paper kid you walk through the market (WASD / arrows / joystick) ----
const heroHandle = H.popup(...person(C.red, C.red), { x: HERO_AT[0], z: HERO_AT[1], yaw: Math.PI, cross: true, scale: 1.5, sway: 0.1 });
H.setHero(heroHandle, { stride: (walked, gait) => {
  const node = heroHandle.pivot.children[0];
  if (node) node.position.y = Math.abs(Math.sin(walked * 2.4)) * 0.14 * gait;   // paper bob while walking
} });

// ---- background music: felt-piano Jingle Bells loop (public-domain tune), button toggles ----
const NOTE = { C4:60,D4:62,E4:64,F4:65,G4:67,A4:69,B4:71,C5:72,D5:74,E5:76,G5:79 };
const bar = (chord, bass, mel) => ({ beats: 4, chord, bass: [[0, bass], [2, bass + 7]], melody: mel.map(([b, n]) => [b, NOTE[n]]) });
const player = new FeltPianoPlayer({ bpm: 112, gain: 0.5, seed: 1225, bars: [
  bar([48,52,55], 36, [[0,'E4'],[1,'E4'],[2,'E4']]),
  bar([48,52,55], 36, [[0,'E4'],[1,'E4'],[2,'E4']]),
  bar([48,52,55], 36, [[0,'E4'],[1,'G4'],[2,'C4'],[3,'D4']]),
  bar([48,52,55], 36, [[0,'E4']]),
  bar([53,57,60], 41, [[0,'F4'],[1,'F4'],[2,'F4'],[2.5,'F4']]),
  bar([48,52,55], 36, [[0,'F4'],[1,'E4'],[2,'E4'],[2.5,'E4']]),
  bar([50,53,57], 38, [[0,'E4'],[1,'D4'],[2,'D4'],[3,'E4']]),
  bar([43,47,50], 31, [[0,'D4'],[2,'G4']]),
  bar([48,52,55], 36, [[0,'E4'],[1,'E4'],[2,'E4']]),
  bar([48,52,55], 36, [[0,'E4'],[1,'E4'],[2,'E4']]),
  bar([48,52,55], 36, [[0,'E4'],[1,'G4'],[2,'C4'],[3,'D4']]),
  bar([48,52,55], 36, [[0,'E4']]),
  bar([53,57,60], 41, [[0,'F4'],[1,'F4'],[2,'F4'],[2.5,'F4']]),
  bar([48,52,55], 36, [[0,'F4'],[1,'E4'],[2,'E4'],[2.5,'E4']]),
  bar([43,47,50], 31, [[0,'G4'],[1,'G4'],[2,'F4'],[3,'D4']]),
  bar([48,52,55], 36, [[0,'C4']]),
]});
let musicOn = false;
const musicBtn = document.getElementById('musicBtn');
musicBtn?.addEventListener('click', async () => {
  musicOn = !musicOn;
  musicBtn.classList.toggle('on', musicOn);
  musicBtn.textContent = musicOn ? '🔊 音樂' : '🎵 音樂';
  if (musicOn) { player.setMuted(false); await player.start(); }
  else player.stop();
});

// fold/unfold only from its button (a stray tap no longer collapses the world)
let folded = false;
const foldBtn = document.getElementById('foldBtn');
foldBtn?.addEventListener('click', () => {
  folded = !folded;
  H.setOpen(!folded);
  foldBtn.textContent = folded ? '📖 展開' : '📖 折平';
});
H.cue(0.15, () => H.setOpen(true));   // rise on load (autoOpen off so clicks don't fold)

// virtual joystick (touch + mouse): drives the same steer() the keys use
const joy = document.getElementById('joy'), knob = document.getElementById('joyKnob');
if (joy && knob) {
  let joyId = null;
  const setKnob = (dx, dy) => { knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`; };
  const joyMove = (e) => {
    const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const len = Math.hypot(dx, dy), max = r.width / 2 - 8;
    if (len > max) { dx *= max / len; dy *= max / len; }
    setKnob(dx, dy);
    if (len > 10) window.__papercraft?.steer(dx, dy); else window.__papercraft?.steer(null);
  };
  joy.addEventListener('pointerdown', (e) => { joyId = e.pointerId; joy.setPointerCapture(e.pointerId); joyMove(e); e.preventDefault(); });
  joy.addEventListener('pointermove', (e) => { if (e.pointerId === joyId) joyMove(e); });
  const joyEnd = (e) => { if (e.pointerId !== joyId) return; joyId = null; setKnob(0, 0); window.__papercraft?.steer(null); };
  joy.addEventListener('pointerup', joyEnd);
  joy.addEventListener('pointercancel', joyEnd);
}

// tap a lantern/stall/tree: chime + a little hop of the nearest piece instead of folding
let tapAt = null;
H.renderer.domElement.addEventListener('pointerdown', (e) => { tapAt = { x: e.clientX, y: e.clientY, t: performance.now() }; });
H.renderer.domElement.addEventListener('pointerup', (e) => {
  if (!tapAt || performance.now() - tapAt.t > 350 || Math.hypot(e.clientX - tapAt.x, e.clientY - tapAt.y) > 8) return;
  tapAt = null;
  if (musicOn) player.chime([72, 76, 79, 84, 88], { vel: 0.14 });
  const p = H.groundAt((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
  if (!p) return;
  let best = null, bd = 1e9;
  for (const h of H.hinges) { const d = Math.hypot(h.x - p.x, h.z - p.z); if (d < bd) { bd = d; best = h; } }
  if (best && bd < 7 && best !== heroHandle) { H.fold(best, false); setTimeout(() => H.fold(best, true), 450); }
});

// ---- life: falling snow + steam over the food stalls ----
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 1225, wind: [0.5, 0.2] });
life.fallers({ count: 130, cut: 'flake', colors: ['#f4f6fb', '#e8ecf4', '#ffffff'], size: [0.14, 0.26], fall: [0.55, 1.0], land: 7 });
life.puffs({ at: steamAt.slice(0, 8), perEmitter: 3, life: 4.5, rise: 0.5, size: [0.22, 0.5], colors: ['#e8ecf4', '#dfe6f2'] });
life.setNight(1);
life.reset(H.target);
H.onStep((t, dt) => life.update(dt, H.target));
H.onRestart(() => life.reset(H.target));

H.start();

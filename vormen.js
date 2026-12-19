/* Elke bel is van een ander materiaal, zodat je in één blik ziet waar je zit:
   vilt = wol en lapjes, met steken en pluisjes · fase = dunne lijnen die dubbel staan en uit elkaar lopen · glas = geslepen ruiten in lood, waar licht doorheen valt.
   Alles rond (0,0) getekend. r = grootte, t = tijd, p = de klank van nu (0..1), e = karakter, c = kleur, n = eigen toeval, h = hoeveelste klank */
'use strict';
const VORM = (() => {
  const { C, W3, K3, rgba, mixc, clamp } = BOUWER.kit, TAU = Math.PI * 2, { sin, cos, abs, PI } = Math;
  const rnd = (a, b = 0) => { const x = sin(a * 127.1 + b * 311.7 + 7.3) * 43758.5453; return x - Math.floor(x); }, R2 = (a, b) => rnd(a, b) * 2 - 1;
  const glad = (g, P) => { const N = P.length; g.beginPath(); for (let i = 0; i <= N; i++) { const a = P[i % N], b = P[(i + 1) % N], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; i ? g.quadraticCurveTo(a[0], a[1], m[0], m[1]) : g.moveTo(m[0], m[1]); } g.closePath(); };
  const hoekig = (g, P) => { g.beginPath(); P.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); };
  const rond = (f, N) => Array.from({ length: N }, (_, i) => { const u = i / N * TAU, q = f(u, i); return [cos(u) * q, sin(u) * q]; });
  const lijn = (g, P, w, col) => { g.beginPath(); P.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
  const maal = (P, k, j = k) => P.map(q => [q[0] * k, q[1] * j]), naar = (P, x, y) => P.map(q => [q[0] + x, q[1] + y]);

  /* ---------- vilt: lapjes met pluis en een stiksel ---------- */
  function pluis(g, P, r, c, z, a = .7) { g.beginPath(); const N = P.length; for (let i = 0; i < N; i++) { const A = P[i], B = P[(i + 1) % N]; for (let j = 0; j < 3; j++) { const u = (j + rnd(i, z + j)) / 3, x = A[0] + (B[0] - A[0]) * u, y = A[1] + (B[1] - A[1]) * u, l = Math.hypot(x, y) || 1, k = r * (.06 + .1 * rnd(i * 3 + j, z)), s = R2(i * 5 + j, z) * r * .1; g.moveTo(x * .97, y * .97); g.quadraticCurveTo(x + x / l * k * .6 + s * .2, y + y / l * k * .6, x + x / l * k - y / l * s, y + y / l * k + x / l * s); } } g.lineCap = 'round'; g.lineWidth = Math.max(.6, r * .028); g.strokeStyle = rgba(mixc(c, W3, .25), a); g.stroke(); }
  function lap(g, P, c, r, z, steek = true) {
    g.save(); g.translate(r * .05, r * .1); glad(g, P); g.fillStyle = 'rgba(12,4,6,.42)'; g.fill(); g.restore(); pluis(g, P, r, c, z);
    glad(g, P); const l = g.createRadialGradient(-r * .3, -r * .45, 0, 0, 0, r * 1.35); l.addColorStop(0, rgba(mixc(c, W3, .28))); l.addColorStop(.55, rgba(c)); l.addColorStop(1, rgba(mixc(c, [40, 12, 20], .5))); g.fillStyle = l; g.fill();
    if (steek) { glad(g, maal(P, .8)); g.setLineDash([r * .13, r * .11]); g.lineCap = 'round'; g.lineWidth = r * .055; g.strokeStyle = rgba(mixc(c, c[0] + c[1] + c[2] > 520 ? C.steen : C.room, .8), .9); g.stroke(); g.setLineDash([]); }
  }
  const draad = (g, P, w, c) => { g.lineCap = g.lineJoin = 'round'; lijn(g, P, w * 1.5, 'rgba(14,5,8,.4)'); lijn(g, P, w, rgba(mixc(c, K3, .25))); lijn(g, P.map(q => [q[0] - w * .12, q[1] - w * .16]), w * .5, rgba(mixc(c, W3, .3))); };
  const vilt = {
    kick(g, r, t, p, e, c, n) {      // een kussen dat ademt, met een knoop
      const k = 1 + p * .1 + .03 * sin(t * 1.5), P = rond((u, i) => r * k * (.98 + .1 * cos(u * 4 + .6) + .03 * R2(i, n)), 16); lap(g, P, c, r, n); g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .3; lijn(g, [[cos(a) * r * .18, sin(a) * r * .18], [cos(a + .12) * r * .5, sin(a + .12) * r * .5]], r * .04, 'rgba(50,10,14,.45)'); } lap(g, rond((u, i) => r * (.2 + .02 * R2(i, n)), 9), C.oker, r * .22, n + 2, false);
    },
    knal(g, r, t, p, e, c, n) {      // een pianohamer die naar voren klapt
      g.rotate(-.5 + p * .6 + sin(t * .8) * .05); g.translate(0, r * .1); draad(g, [[-r * .1, r * 1.15], [0, r * .5], [r * .04, -r * .2]], r * .17, C.oker); lap(g, naar(rond((u, i) => r * (.72 + .16 * cos(u * 2) + .12 * sin(u) + .02 * R2(i, n)), 14), r * .02, -r * .48), c, r * .8, n); lap(g, naar(rond((u, i) => r * (.36 + .03 * R2(i, n)), 10), 0, -r * .42), C.steen, r * .4, n + 4, false);
    },
    bas(g, r, t, p, e, c, n) {       // een dikke gebreide sjaal
      const P = [], Q = [], y = u => sin(u * 5.2 + t * .9) * r * (.24 + p * .1); for (let i = 0; i <= 14; i++) { const u = i / 14; P.push([(u - .5) * r * 2.9, y(u) - r * (.27 + .04 * sin(i))]); Q.unshift([(u - .5) * r * 2.9, y(u) + r * (.27 + .04 * cos(i))]); } lap(g, [...P, ...Q], c, r * .9, n, false);
      g.lineCap = 'round'; for (let i = 1; i < 14; i++) { const u = i / 14, x = (u - .5) * r * 2.9, b = y(u); for (const s of [-1, 1]) lijn(g, [[x - r * .07, b + s * r * .2], [x, b + s * r * .05 + r * .02], [x + r * .07, b + s * r * .2]].map(q => [q[0], q[1]]), r * .05, rgba(mixc(c, i % 4 ? W3 : C.steen, i % 4 ? .45 : .9), .85)); }
      for (const k of [-1, 1]) for (let i = 0; i < 4; i++) lijn(g, [[k * r * 1.44, y(k > 0 ? 1 : 0) + (i - 1.5) * r * .13], [k * r * (1.62 + .05 * R2(i, n)), y(k > 0 ? 1 : 0) + (i - 1.5) * r * .17 + sin(t + i) * r * .04]], r * .05, rgba(c));
    },
    tik(g, r, t, p, e, c, n, h) {    // drie pomponnetjes
      [[-.5, .3, .46, c], [.46, -.34, .4, C.steen], [.4, .56, .32, C.mos]].forEach(([x, y, k, kl], i) => { const b = h % 3 === i ? p : 0, q = r * k * (1 + b * .3); g.save(); g.translate(x * r, y * r - b * r * .22); pluis(g, rond(() => q * .9, 16), r * 2 * k, kl, n + i, 1); lap(g, rond((u, j) => q * (.86 + .08 * R2(j, i)), 12), kl, q, n + i, false); pluis(g, rond(() => q * .45, 9), r * 1.6 * k, mixc(kl, W3, .3), n + i + 3, .6); g.restore(); });
    },
    klap(g, r, t, p, e, c, n) {      // twee bladen die tegen elkaar strijken
      for (const k of [1, -1]) { g.save(); g.rotate(k * (.42 - p * .34)); g.translate(k * r * .1, r * .1); const P = [[0, -1.15], [.36, -.8], [.5, -.2], [.4, .4], [.1, .9], [-.14, .9], [-.4, .4], [-.46, -.2], [-.32, -.8]].map(([x, y], i) => [x * r * 1.05, y * r * (1 + .03 * R2(i, n))]); lap(g, P, k > 0 ? C.mos : c, r * .9, n + k, false); g.lineCap = 'round'; lijn(g, [[0, r * .85], [r * .03, r * .1], [0, -r * .8]], r * .05, rgba(C.room, .8)); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) lijn(g, [[r * .01, r * (.5 - i * .3)], [s * r * .25, r * (.3 - i * .3)]], r * .035, rgba(C.room, .6)); g.restore(); }
    },
    perc(g, r, t, p, e, c, n, h) {   // snaren tussen twee latjes; de geplukte trilt
      for (const k of [-1, 1]) lap(g, naar(rond((u, i) => r * .24 * (1 + .05 * R2(i, n)), 12).map(q => [q[0] * 4, q[1] * .9]), 0, k * r * .86), k > 0 ? C.oker : C.steen, r * .6, n + k, false);
      for (let i = 0; i < 5; i++) { const x = (i - 2) * r * .37, a = (h % 5 === i ? p : .04) * r * .24, P = []; for (let j = 0; j <= 12; j++) { const u = j / 12; P.push([x * (1 + .12 * u) + sin(u * PI) * sin(t * 60 + i) * a, (u - .5) * r * 1.7]); } draad(g, P, r * .065, i % 2 ? C.oker : c); }
    },
    akkoord(g, r, t, p, e, c, n) {   // drie lagen wolk
      [[-.26, .26, 1, mixc(c, K3, .2)], [.24, .06, .92, mixc(c, C.room, .35)], [-.06, -.26, .72, mixc(c, C.room, .75)]].forEach(([x, y, k, kl], i) => lap(g, naar(rond((u, j) => r * k * (.8 + .15 * abs(sin(u * 2.5 + i)) + p * .06), 18).map(q => [q[0] * 1.25, q[1] * .66]), r * (x + .06 * sin(t * .5 + i * 2)), r * y), kl, r * .8, n + i, i === 2));
    },
    melodie(g, r, t, p, e, c, n, h) { // vijf vilten toetsen in een boog
      for (let i = 0; i < 5; i++) { const in2 = h % 5 === i ? p : 0; g.save(); g.translate(0, r * 1.7); g.rotate((i - 2) * .25); g.translate(0, -r * 1.85 + in2 * r * .26); const P = [[-.21, -.62], [0, -.68], [.21, -.62], [.22, 0], [.2, .62], [0, .7], [-.2, .62], [-.22, 0]].flatMap(([x, y]) => [[x * r, y * r], [x * r * .99, y * r * .98]]); lap(g, P, in2 > .1 ? mixc(c, C.oker, in2) : i % 2 ? mixc(c, C.steen, .55) : c, r * .62, n + i, false); lijn(g, [[-r * .1, r * .42], [r * .1, r * .43]], r * .05, rgba(C.steen, .8)); g.restore(); }
    },
  };

  /* ---------- fase: dezelfde tekening twee keer, de tweede loopt weg ---------- */
  const V = { teken: null, fase: 0 };
  // vorm(k) geeft de omtrek op schaal k; hij wordt zeven keer in zichzelf getekend, en dan nog eens, iets verder in de tijd
  function dubbel(g, vorm, r, c, p, hoek, lagen = 6, sluit = true) {
    g.lineCap = g.lineJoin = 'round'; const w = Math.max(1, r * .05) * (1 + p * .7);
    for (const s of [0, 1]) { g.save(); g.rotate(s * hoek); g.translate(s * r * .07 * sin(V.fase), s * r * .07 * cos(V.fase)); for (let j = 0; j < lagen; j++) { const k = 1 - j / (lagen + .6); const P = vorm(k, j, s); if (sluit) P.push(P[0]); lijn(g, P, w * (j ? .8 : 1.15), rgba(s ? mixc(C.koraal === c ? C.zee : C.koraal, W3, p * .5) : mixc(c, W3, .1 + p * .6), s ? .85 : 1)); } g.restore(); }
  }
  const loop = (a = .35) => a * (.25 + .75 * abs(sin(V.fase * .5)));       // hoe ver de tweede nu van de eerste af staat
  const fase = {
    kick(g, r, t, p, e, c, n) { dubbel(g, k => rond(u => r * k * (1 + .06 * sin(u * 2 + n + k * 3) + .03 * sin(u * 3 + t * .4)), 26).map(q => [q[0], q[1] * (1 - p * .06)]), r * 1.02, c, p, loop(1.3), 7); },
    knal(g, r, t, p, e, c, n) { dubbel(g, k => rond(u => r * k * 1.05 * (.78 + .3 * cos(u * 3 + PI / 2) + .02 * sin(u * 7 + n)), 30), r, c, p, loop(.8) + p * .2, 6); },
    bas(g, r, t, p, e, c, n) {       // een bundel golven
      g.lineCap = 'round'; for (const s of [0, 1]) for (let j = 0; j < 6; j++) { const P = []; for (let i = 0; i <= 26; i++) { const u = i / 26, w = sin(u * PI); P.push([(u - .5) * r * 3, (j - 2.5) * r * .15 * (.3 + w) + sin(u * 8 + t * .8 + s * loop(2.4) + j * .1) * r * (.26 + p * .14) * w]); } lijn(g, P, r * .055 * (1 + p * .5), rgba(s ? C.koraal : mixc(c, W3, p * .5), s ? .75 : 1)); }
    },
    tik(g, r, t, p, e, c, n, h) {    // twee kammen van streepjes in het rond
      g.lineCap = 'round'; for (const s of [0, 1]) for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + s * loop(.5) + h * .06, q0 = r * (s ? .44 : .62) + .02 * r * R2(i, n), q1 = r * (s ? .74 : 1) * (1 + (i % 3 === h % 3 ? p * .16 : 0)); lijn(g, [[cos(a) * q0, sin(a) * q0], [cos(a + .03) * q1, sin(a + .03) * q1]], r * .055, rgba(s ? C.koraal : c)); }
    },
    klap(g, r, t, p, e, c, n) {      // twee bogen die elkaar net raken, als handen
      const gat = r * .3 * (1 - p); for (const s of [0, 1]) { g.save(); g.scale(s ? -1 : 1, 1); g.rotate(.25 + s * loop(.3)); for (let j = 0; j < 7; j++) { const P = []; for (let i = 0; i <= 12; i++) { const u = -1.15 + i / 12 * 2.3, q = r * (.3 + j * .115); P.push([gat * .5 + cos(u) * q * 1.05, sin(u) * q * 1.1]); } g.lineCap = 'round'; lijn(g, P, r * .055 * (1 + p * .5), rgba(s ? C.koraal : mixc(c, W3, p * .6))); } g.restore(); }
    },
    perc(g, r, t, p, e, c, n, h) {   // staven van lang naar kort, met een verschoven schaduw
      g.lineCap = 'round'; for (const s of [1, 0]) for (let i = 0; i < 8; i++) { const x = (i - 3.5) * r * .29 + s * r * .29 * ((V.fase % 1) + .25), L = r * (1.05 - i * .085) * (1 + .03 * R2(i, n)), b = h % 8 === i ? p : 0, y = s ? r * .1 : b * r * .12; lijn(g, [[x - r * .02, -L + y], [x + r * .03, y], [x, L + y]], r * (s ? .06 : .13 + b * .08), rgba(s ? C.zee : mixc(c, i % 2 ? C.geel : W3, i % 2 ? .35 : b), s ? .8 : 1)); }
    },
    akkoord(g, r, t, p, e, c, n) {   // twee roosters over elkaar: de vlekken ertussen bewegen vanzelf
      for (const s of [0, 1]) { g.save(); g.rotate(.3 + s * loop(.45)); for (let i = 0; i < 12; i++) { const y = (i - 5.5) * r * .165, w = Math.sqrt(Math.max(.05, 1 - Math.pow(y / r / 1.02, 2))) * r * (1.05 + p * .08), P = []; for (let j = 0; j <= 8; j++) { const u = j / 4 - 1; P.push([u * w, y + sin(u * 2.4 + t * .6 + n) * r * .06]); } lijn(g, P, r * .05, rgba(s ? C.wit : mixc(c, W3, p * .4), s ? .8 : 1)); } g.restore(); }
    },
    melodie(g, r, t, p, e, c, n, h) { // twee spiralen met op elk een wandelaar
      for (const s of [0, 1]) { const P = [], a0 = s * (loop(2.2) + .4) + t * .12; for (let i = 0; i <= 70; i++) { const u = i / 70, a = u * TAU * 3.2 + a0, q = r * (.1 + u * .98) * (1 + .03 * sin(a * 2 + n)); P.push([cos(a) * q, sin(a) * q]); } g.lineCap = g.lineJoin = 'round'; lijn(g, P, r * .06, rgba(s ? C.koraal : c)); const z = P[((h + s * Math.floor(V.fase) * 3) * 5 + 12) % 70]; glad(g, naar(rond(u => r * (.1 + p * .1) * (1 + .1 * sin(u * 2)), 8), z[0], z[1])); g.fillStyle = rgba(s ? C.geel : W3); g.fill(); }
    },
  };

  /* ---------- glas: geslepen ruiten in lood ---------- */
  const kl5 = [C.robijn, C.amber, C.saffier, C.smaragd, C.amethist];
  // facetten: elke zijde wordt een eigen ruitje naar het midden, elk vangt anders licht
  function ruit(g, P, c, r, t, p, z, mid = [0, 0], dek = .8, bont = .35) {
    const N = P.length; for (let i = 0; i < N; i++) { const a = P[i], b = P[(i + 1) % N], l = .5 + .5 * sin(t * .9 + i * 2.1 + z), k = mixc(c, kl5[(i + (z | 0) + 50) % 5], bont * rnd(i, z)); g.beginPath(); g.moveTo(mid[0], mid[1]); g.lineTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.closePath(); g.fillStyle = rgba(l > .5 ? mixc(k, W3, (l - .5) * .9 + p * .45) : mixc(k, [10, 0, 34], (.5 - l) * .9 * (1 - p)), dek); g.fill(); }
    g.lineJoin = 'round'; const w = Math.max(.8, r * .055); g.beginPath(); for (const a of P) { g.moveTo(mid[0], mid[1]); g.lineTo(a[0], a[1]); } g.lineWidth = w * .55; g.strokeStyle = 'rgba(16,4,28,.8)'; g.stroke(); hoekig(g, P); g.lineWidth = w * 1.5; g.strokeStyle = 'rgba(16,4,28,.95)'; g.stroke(); g.lineWidth = w * .4; g.strokeStyle = rgba(mixc(c, W3, .7), .75); g.stroke();
  }
  const straal = (g, r, c, p, b = 1) => { if (p < .05) return; g.save(); g.globalCompositeOperation = 'lighter'; const l = g.createLinearGradient(0, 0, r * .7, r * 2.3); l.addColorStop(0, rgba(c, .5 * p)); l.addColorStop(1, rgba(c, 0)); g.beginPath(); g.moveTo(-r * .4 * b, 0); g.lineTo(r * .4 * b, -r * .1); g.lineTo(r * 1.5 * b, r * 2.2); g.lineTo(r * .1 * b, r * 2.35); g.closePath(); g.fillStyle = l; g.fill(); g.restore(); };
  const glas = {
    kick(g, r, t, p, e, c, n) {      // een roosvenster
      straal(g, r, c, p); g.rotate(t * .05 + n); const N = 8, bu = rond((u, i) => r * (1.05 + .05 * R2(i, n)) * (1 + p * .05), N), bi = rond((u, i) => r * (.6 + .04 * R2(i, n + 1)), N); for (let i = 0; i < N; i++) { const j = (i + 1) % N, P = [bu[i], bu[j], bi[j], bi[i]], m = [(bu[i][0] + bi[j][0]) / 2, (bu[i][1] + bi[j][1]) / 2]; ruit(g, P, i % 2 ? c : C.saffier, r * .6, t, p, n + i, m, .85, .2); } ruit(g, bi, C.amber, r * .7, t, p, n + 9, [r * .04, -r * .03], .9, .25);
    },
    knal(g, r, t, p, e, c, n) {      // een druppel die aan het plafond hangt
      straal(g, r * .8, c, p); g.rotate(sin(t * .7 + n) * .1); lijn(g, [[0, -r * 1.35], [r * .02, -r * .9]], r * .06, rgba(C.room)); ruit(g, [[0, -1.05], [.34, -.4], [.64, .22], [.44, .84], [.02, 1.08], [-.48, .82], [-.62, .2], [-.3, -.42]].map(([x, y]) => [x * r, y * r]), c, r, t, p, n, [-r * .06, r * .2]);
    },
    bas(g, r, t, p, e, c, n) {       // een rij ruiten waar het licht doorheen trekt
      for (let i = 0; i < 5; i++) { const b = clamp(.5 + .5 * sin(t * 1.6 - i * 1.1), 0, 1) * .5 + p * .5; g.save(); g.translate((i - 2) * r * .62, sin(t * .7 + i) * r * .05); const w = r * .36, hh = r * (.62 + .12 * R2(i, n)); ruit(g, [[0, -hh], [w, -r * .04], [r * .03, hh * .96], [-w, r * .03]], i % 2 ? mixc(c, C.zee, .5) : c, r * .6, t, b, n + i, [r * .03 * R2(i, 3), -r * .06], .85, .2); g.restore(); }
    },
    tik(g, r, t, p, e, c, n, h) {    // splinters die om de beurt schitteren
      [[-.5, .16, .5, C.zee], [.36, -.5, .42, c], [.5, .5, .36, C.amber], [-.12, -.62, .26, C.robijn]].forEach(([x, y, k, kl], i) => { const b = h % 4 === i ? p : 0; g.save(); g.translate(x * r, y * r); g.rotate(.5 * R2(i, n) + sin(t * .6 + i) * .15); g.scale(1 + b * .35, 1 + b * .35); ruit(g, [[0, -1.25], [.5, -.1], [.12, 1.1], [-.44, .12]].map(q => [q[0] * r * k, q[1] * r * k]), mixc(kl, W3, .35), r * k, t, b, n + i, [r * k * .06, -r * k * .12], .85, .15); g.restore(); });
    },
    klap(g, r, t, p, e, c, n) {      // een triangel aan een draad
      g.translate(0, -r * 1.1); g.rotate(sin(t * 1.2 + n) * .1 + sin(t * 24) * p * .06); g.translate(0, r * 1.1); lijn(g, [[r * .03, -r * 1.35], [0, -r * .92]], r * .05, rgba(C.room)); const A = [[0, -.98], [1.02, .78], [-1, .82]].map(q => maal([q], r)[0]), B = [[0, -.42], [.5, .47], [-.5, .5]].map(q => maal([q], r)[0]); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, m = [(A[i][0] + A[j][0] + B[i][0] + B[j][0]) / 4, (A[i][1] + A[j][1] + B[i][1] + B[j][1]) / 4]; ruit(g, [A[i], A[j], B[j], B[i]], [c, C.robijn, C.smaragd][i], r * .7, t, p, n + i, m, .88, .15); }
      if (p > .1) for (const k of [1, 2]) { g.globalAlpha *= .6; lijn(g, [...rond(u => r * (1 + k * .3 * (1.2 - p)) * (1 + .03 * sin(u * 3)), 24), [r * (1 + k * .3 * (1.2 - p)), 0]], r * .035, rgba(C.room, p)); }
    },
    perc(g, r, t, p, e, c, n, h) {   // een wenteltrap van scherven
      for (let i = 0; i < 9; i++) { const a = i * .82 + t * .08 + n, q = r * (.24 + i * .092), b = h % 9 === i ? p : 0, k = r * (.17 + i * .024) * (1 + b * .5); g.save(); g.translate(cos(a) * q, sin(a) * q); g.rotate(a + .5); ruit(g, [[-k, -k * .8], [k * 1.35, -k * .1], [-k * .75, k * .95]], i % 3 === 1 ? C.amber : i % 3 ? C.zee : c, k * 2, t, b, n + i, [-k * .1, 0], .88, .1); g.restore(); }
    },
    akkoord(g, r, t, p, e, c, n) {   // een hoog raam met een spitsboog
      straal(g, r, C.amber, p); const boog = (x, w, top, bot) => [[x - w, bot], [x - w * 1.02, top + w * 1.3], [x - w * .6, top + w * .5], [x, top], [x + w * .62, top + w * .52], [x + w, top + w * 1.3], [x + w * .98, bot]].map(q => [q[0] * r, q[1] * r]);
      [[-.42, .34, -.9, c], [.42, .34, -.86, C.saffier], [0, .26, -1.3, C.robijn]].forEach(([x, w, top, k], i) => ruit(g, boog(x, w, top, i === 2 ? -.5 : 1.05), k, r * .8, t, p, n + i * 3, [x * r, r * (i === 2 ? -.8 : .12)], .85, .4));
    },
    melodie(g, r, t, p, e, c, n, h) { // zeven ruiten op en neer, zoals de vingers gaan
      for (let i = 0; i < 7; i++) { const m = h % 12, z = m > 6 ? 12 - m : m, b = z === i ? p : 0, x = (i - 3) * r * .33, y = -cos((i - 3) * .52) * r * .62 + r * .3 - b * r * .2, w = r * .18 * (1 + b * .4), hh = r * (.42 + .09 * (3 - abs(i - 3))) * (1 + b * .2); g.save(); g.translate(x, y); g.rotate((i - 3) * .12); ruit(g, [[0, -hh], [w, -hh * .2], [w * .85, hh * .7], [0, hh], [-w * .9, hh * .68], [-w, -hh * .24]], mixc(c, C.amber, i / 6), r * .5, t, b, n + i, [w * .1, -hh * .1], .88, .25); g.restore(); }
    },
  };
  const alle = { vilt, fase, glas };

  function teken(g, genre, type, x, y, r, lv, o) {       // o: edge, n, col, raw, still, alpha
    const p = o.still ? 0 : lv.pulse, h = lv.hits || 0; g.save(); g.translate(x + (lv.stx || 0) * .45, y + (lv.sty || 0) * .45); g.globalAlpha *= o.alpha ?? 1; g.scale(1 + p * .08, 1 + p * .08);
    alle[genre][type](g, r, o.still ? 0 : lv.tt || 0, p, clamp(o.edge + (o.raw - .25), 0, 1), o.col, o.n || 0, h); g.restore();
  }

  /* ---------- de monden: neuriën, meetikken, zingen ---------- */
  function mond(g, genre, r, t, p, c) {
    if (genre === 'vilt') {          // genaaide lippen; hij neuriet, dus hij gaat nauwelijks open
      const O = r * (.05 + p * .16), lip = (s, d) => { const P = []; for (let i = 0; i <= 10; i++) { const u = -1 + i / 5; P.push([u * r * 1.1, s * (O + r * d * Math.pow(Math.max(0, 1 - u * u), .6) * (s < 0 ? 1 - .3 * Math.exp(-u * u * 30) : 1)) - u * u * r * .14]); } for (let i = 10; i >= 0; i--) { const u = -1 + i / 5; P.push([u * r * 1.02, s * O * (1 - u * u) - u * u * r * .14]); } return P; };
      g.translate(0, sin(t * 1.4) * r * .03); hoekig(g, rond(u => 1, 14).map(q => [q[0] * r * .95, q[1] * (O + r * .06)])); g.fillStyle = '#1c0810'; g.fill(); lap(g, lip(1, .5), c, r, 3, false); lap(g, lip(-1, .42), mixc(c, C.oker, .25), r, 7, false); g.lineCap = 'round'; for (let i = 0; i < 7; i++) { const u = -.78 + i * .26; lijn(g, [[u * r, -r * .2 - O], [(u + .05) * r, r * .22 + O]], r * .045, rgba(C.room, .9 - p * .5)); }
      for (let i = 0; i < 3; i++) { const q = (t * .25 + i / 3) % 1; draad(g, [0, 1, 2, 3, 4].map(j => [r * (.5 + j * .13) + q * r * .3, -r * (.5 + q * .9) + sin(j * 1.6 + t + i) * r * .09]), r * .05 * (1 - q) + .3, mixc(C.oker, C.room, i / 3)); }
    } else if (genre === 'fase') {   // een mond van lijnen, met zijn eigen echo
      const O = .2 + p * .5, vorm = k => Array.from({ length: 28 }, (_, i) => { const u = i / 28 * TAU, x = cos(u), s = sin(u); return [x * r * (.35 + .8 * k), s * r * (O * k + .32 * k) * Math.pow(abs(s), .35) * (s < 0 ? 1 - .22 * Math.exp(-x * x * 24) : 1) - x * x * r * .1]; }); g.lineJoin = 'round';
      hoekig(g, vorm(.5)); g.fillStyle = 'rgba(0,10,24,.8)'; g.fill(); for (const s of [1, 0]) { g.save(); g.translate(s * r * .22 * sin(V.fase * .7 + .6), s * r * .12); for (let j = 0; j < 6; j++) { const P = vorm(1 - j * .11); P.push(P[0]); lijn(g, P, r * .055, rgba(s ? C.zee : mixc(c, W3, p * .5), s ? .7 : 1)); } g.restore(); } for (let i = 0; i < 7; i++) lijn(g, [[(i - 3) * r * .19, -r * O * .42], [(i - 3) * r * .185, r * O * .1]], r * .05, rgba(W3, .85));
    } else {                         // geslepen lippen, en licht dat eruit valt
      const O = r * (.14 + p * .46); straal(g, r * .9, C.amber, .25 + p * .75, 1.3); hoekig(g, rond((u, i) => 1 + .04 * R2(i, 2), 12).map(q => [q[0] * r * .95, q[1] * (O + r * .05)])); const l = g.createRadialGradient(0, O * .3, 0, 0, 0, r); l.addColorStop(0, rgba(mixc(C.amber, W3, .3 + p * .5))); l.addColorStop(.6, rgba(mixc(C.robijn, K3, .45))); l.addColorStop(1, '#12021c'); g.fillStyle = l; g.fill();
      for (const s of [-1, 1]) { const bi = [], bu = [], N = 7; for (let i = 0; i <= N; i++) { const u = -1 + 2 * i / N, w = Math.pow(Math.max(0, 1 - u * u), .55); bi.push([u * r * .97, s * O * w - u * u * r * .08]); bu.push([u * r * 1.2, s * (O * w + r * (.1 + .36 * w) * (s < 0 && abs(u) < .2 ? .8 : 1)) - u * u * r * .12]); } for (let i = 0; i < N; i++) { const P = [bu[i], bu[i + 1], bi[i + 1], bi[i]]; ruit(g, P, [c, C.amethist, C.robijn][(i + (s > 0 ? 1 : 0)) % 3], r * .5, t * 1.4, p * .6, i + s * 3 + 5, [(bu[i][0] + bi[i + 1][0]) / 2, (bu[i][1] + bi[i + 1][1]) / 2], .95, .25); } }
    }
  }

  /* ---------- de bellen zelf ---------- */
  function cel(g, genre, v, ch, basis) {
    const rx = v.rx * (1 + (v.bump || 0) * .02), ry = v.ry * (1 + (v.bump || 0) * .02), licht = .35 + v.glow * .65, K = (u, s = 0) => 1 + .035 * sin(u * 2 + v.tt * .5 + s) + .028 * sin(u * 3 - v.tt * .35 + s);
    if (genre === 'vilt') {          // een gevoerd nest: dikke wollen rand met grote steken
      const P = k => Array.from({ length: 40 }, (_, i) => { const u = i / 40 * TAU; return [cos(u) * rx * k * K(u), sin(u) * ry * k * K(u)]; }); glad(g, P(1)); const l = g.createRadialGradient(-rx * .2, -ry * .3, 0, 0, 0, rx); l.addColorStop(0, rgba([150, 78, 34], .55 + ch * .3)); l.addColorStop(1, rgba([58, 22, 20], .72)); g.fillStyle = l; g.fill();
      g.lineJoin = 'round'; for (const [w, c, a] of [[.2, [40, 14, 12], .9], [.16, mixc(C.steen, C.oker, ch), licht], [.07, mixc(C.oker, C.room, .3), licht * .55]]) { g.lineWidth = ry * w; g.strokeStyle = rgba(c, a); g.stroke(); } pluis(g, P(1.05), ry * .75, C.oker, 3, licht * .8); pluis(g, P(.97), ry * -.55, C.room, 8, licht * .4);
      g.lineCap = 'round'; for (let i = 0; i < 30; i++) { const u = (i + .3 * R2(i, 4)) / 30 * TAU, a = [cos(u) * rx * K(u), sin(u) * ry * K(u)]; lijn(g, [[a[0] * .955, a[1] * .93], [a[0] * 1.03 + R2(i, 6) * ry * .03, a[1] * 1.05]], ry * .022, rgba(C.room, licht)); }
    } else if (genre === 'fase') {   // geen rand maar een trilling: acht lijnen, en nog eens acht
      g.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40 * TAU; g.lineTo(cos(u) * rx * .97 * K(u), sin(u) * ry * .97 * K(u)); } g.closePath(); const l = g.createRadialGradient(0, 0, 0, 0, 0, rx); l.addColorStop(0, rgba([0, 60, 78], .45 + ch * .3)); l.addColorStop(1, rgba([0, 12, 34], .72)); g.fillStyle = l; g.fill();
      for (const s of [0, 1]) for (let j = 0; j < 7; j++) { const z = s * (1 + V.fase * .4) + j * .13 * (s ? -1 : 1), k = 1.06 - j * .019; g.beginPath(); for (let i = 0; i <= 56; i++) { const u = i / 56 * TAU; g.lineTo(cos(u) * rx * k * K(u, z) + s * ry * .02, sin(u) * ry * k * K(u, z)); } g.closePath(); g.lineWidth = Math.max(.7, ry * .011) * (1 + ch); g.strokeStyle = rgba(s ? C.koraal : j % 3 ? C.zee : C.wit, licht * (s ? .75 : .95)); g.stroke(); }
    } else {                         // een krans van gekleurde ruiten
      basis(); const N = 22; for (let i = 0; i < N; i++) { const a = (i + .22 * R2(i, 3)) / N * TAU, b = (i + 1 + .22 * R2((i + 1) % N, 3)) / N * TAU, q = (u, k) => [cos(u) * rx * k * K(u), sin(u) * ry * k * K(u)], A = q(a, 1.07 + .03 * R2(i, 8)), B = q(b, 1.07 + .03 * R2((i + 1) % N, 8)), D = q(b, .925), E = q(a, .925), f = .5 + .5 * sin(v.tt * .8 - i * .57), c = kl5[(i * 2 + (rnd(i, 2) > .6 ? 1 : 0)) % 5]; for (const [P, m] of [[[A, B, E], f * .55], [[B, D, E], f * .15 - .2]]) { hoekig(g, P); g.fillStyle = rgba(m > 0 ? mixc(c, W3, m + ch * .3) : mixc(c, [10, 0, 34], -m), (.4 + licht * .5)); g.fill(); g.lineWidth = Math.max(.8, ry * .012); g.strokeStyle = 'rgba(14,3,24,.95)'; g.stroke(); } }
      g.beginPath(); for (let i = 0; i <= 48; i++) { const u = i / 48 * TAU; g.lineTo(cos(u) * rx * .925 * K(u), sin(u) * ry * .925 * K(u)); } g.lineWidth = ry * .014; g.strokeStyle = rgba(C.amber, licht * .8); g.stroke();
    }
  }
  return Object.assign(V, { teken, cel, mond, heeft: (g, type) => !!(alle[g] && alle[g][type]), rnd, R2 });
})();

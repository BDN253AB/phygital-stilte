/* Drie manieren om met weinig noten veel te zeggen: vilt, fase en glas. Alles wordt hier uitgerekend, er zit geen bestaande muziek in. */
'use strict';
(() => {
  const { DIRS, DIR_ORDER, STYLE, SWEET, FILLS, C } = BOUWER.kit;
  DIR_ORDER.splice(0, 9, 'vilt', 'fase', 'glas');
  for (const g of DIR_ORDER) DIRS[g] = JSON.parse(JSON.stringify(DIRS.schranz));
  Object.assign(C, { room: [255, 236, 200], oker: [236, 158, 36], mos: [132, 152, 62], steen: [206, 74, 48], nacht: [52, 78, 140], wit: [240, 252, 255], koraal: [255, 96, 84], geel: [255, 224, 70], zee: [60, 226, 214], robijn: [232, 24, 72], saffier: [44, 92, 255], smaragd: [0, 196, 126], amber: [255, 178, 30], amethist: [176, 84, 255] });
  const zet = (g, o, pat) => { Object.assign(DIRS[g], { swing: 0, perc: 'x', pad: 'veeg' }, o); for (const k in pat) DIRS[g].pat[k] = [pat[k], pat[k], pat[k]]; FILLS[g] = ['', '', '', '']; };

  // vilt: een piano met een lap stof tussen hamer en snaar, vlak bij je oor, en warme lucht eromheen
  zet('vilt', { name: 'Vilt', bpms: [75, 80, 90], bpm: 80, root: 33, prog: [0, -4, 3, -2], kick: { kind: 'hart', f1: 46, len: .42 }, bass: 'zucht', snare: 'borstel', hatKind: 'hout', hatF: 8000, hatG: 1, stab: 'veeg', lead: 'piano', scale: [0, 2, 3, 5, 7, 8, 10], chord: [0, 3, 7, 14], percToets: 'tokkel', percRij: [7, 4, 9, 4, 8, 4, 7, 2] }, {
    kick: 'x.......x.......', klap: '....o.......x...', tik: 'x.o.x.oox.o.x.o.', bas: 'x.......x.....x.', perc: '..x..x....x..x..', akkoord: 'p...............' });
  DIRS.vilt.mel = ['4-..2-0-..3-2...', '4-..2-0-..3-2...', '4-..2-0-..3-2...']; SWEET.vilt = [0, 3, 7, 14];

  // fase: twee spelers doen precies hetzelfde, en eentje loopt er heel langzaam van weg
  zet('fase', { name: 'Fase', bpms: [110, 120, 130], bpm: 120, root: 31, prog: [0, 0, 0, 0, 2, 2, 2, 2], kick: { kind: 'hart', f1: 58, len: .22 }, bass: 'riet', snare: 'handen', hatKind: 'shaker', hatF: 7200, hatG: .8, stab: 'adem', lead: 'marimba', scale: [0, 2, 4, 7, 9], chord: [0, 4, 7, 11], percToets: 'marimba', percRij: [0, 5, 2, 7, 4, 2, 6, 3] }, {
    kick: 'x.....x.....x...', klap: 'xx.x..xx.x.x.x..', tik: 'xoxoxoxoxoxoxoxo', bas: 'x..x..x...x..x..', perc: 'x.xx.x.x.xx.x.x.', akkoord: 's.s.s.s.s.s.s.s.' });
  DIRS.fase.mel = ['5.73.65.7.36.5.3', '5.73.65.7.36.5.3', '5.73.65.7.36.5.3']; SWEET.fase = [0, 4, 7, 14];

  // glas: gebroken akkoorden die rondjes draaien, er komt steeds een stukje bij of af
  zet('glas', { name: 'Glas', bpms: [90, 100, 110], bpm: 100, root: 33, prog: [0, 0, -4, -4, 3, 3, -2, -2], kick: { kind: 'pauk', f1: 55, len: 1.1 }, bass: 'pedaal', snare: 'triangel', hatKind: 'glas', hatF: 8000, hatG: 1, stab: 'strijk', lead: 'orgel', scale: [0, 2, 3, 5, 7, 8, 10], chord: [0, 3, 7, 12], percToets: 'fluit', percRij: [14, 11, 9, 11, 16, 11, 9, 7] }, {
    kick: 'x...........x...', klap: '........x.......', tik: '..x...x...x...x.', bas: 'x.......x.......', perc: 'x.x.x.x.x.x.x.x.', akkoord: 's..s..s..s..s.s.' });
  DIRS.glas.mel = ['0247420702474207', '0247420702474207', '0247420702474207']; SWEET.glas = [0, 3, 7, 12];

  // hoe de vormen binnen één bel tegen elkaar staan
  DIRS.vilt.mix = { kick: .6, knal: .7, bas: .24, klap: 2.6, tik: 2.8, perc: .95, akkoord: 1.5, melodie: 1.6 };
  DIRS.fase.mix = { kick: .6, knal: .75, bas: .26, klap: 2.4, tik: 1.9, perc: .75, akkoord: 1.5, melodie: 1.5 };
  DIRS.glas.mix = { kick: .5, knal: .6, bas: .24, klap: 1.7, tik: 1.8, perc: .65, akkoord: 1.6, melodie: 1.25 };

  // drie kamers: kaarslicht op wol · diep water met dunne lijnen · een donkere kerk met licht door de ramen
  STYLE.vilt = { spine: 'wol', rims: [C.room, C.oker, C.steen, C.mos], bolt: C.room, glow: C.oker, bg: [[150, 74, 30], [66, 28, 20], [14, 6, 10]], neb: [C.oker, C.steen, C.nacht],
    col: { kick: C.steen, knal: C.nacht, bas: C.mos, tik: C.room, klap: C.oker, perc: C.room, akkoord: C.nacht, textuur: C.room, spanning: C.oker, diepte: C.nacht, melodie: C.room, stem: C.steen } };
  STYLE.fase = { spine: 'golven', rims: [C.wit, C.koraal, C.zee, C.wit], bolt: C.wit, glow: C.zee, bg: [[0, 92, 104], [0, 34, 54], [0, 5, 16]], neb: [C.zee, C.cobalt, C.koraal],
    col: { kick: C.koraal, knal: C.geel, bas: C.zee, tik: C.wit, klap: C.geel, perc: C.koraal, akkoord: C.zee, textuur: C.wit, spanning: C.geel, diepte: C.zee, melodie: C.wit, stem: C.koraal } };
  STYLE.glas = { spine: 'ruiten', rims: [C.amethist, C.robijn, C.saffier, C.amber], bolt: C.amber, glow: C.amethist, bg: [[78, 26, 112], [28, 8, 50], [5, 1, 14]], neb: [C.amethist, C.robijn, C.saffier],
    col: { kick: C.robijn, knal: C.amber, bas: C.saffier, tik: C.wit, klap: C.amber, perc: C.smaragd, akkoord: C.amethist, textuur: C.saffier, spanning: C.amber, diepte: C.saffier, melodie: C.robijn, stem: C.robijn } };
})();

// Testi modela kalkulatorja ABC vlaganja.
// Zagon: node --test tests/model.test.js
// Koda modela se prebere neposredno iz index.html (med oznakama MODEL-START in MODEL-END),
// zato testi vedno preverjajo isto kodo, kot jo uporablja objavljena stran.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const code = src.slice(src.indexOf('// MODEL-START'), src.indexOf('// MODEL-END'));
const M = new Function(code + ';return {best,inrSplit,FREQS,ETF_TER,mrate,capRate,capTax,inrTax,fundSim,infTier,infondFee,inrSplit,inrSim,OTP,ILI,ibFix,ibTier,ibkr,modro,withCap,freqInr,freqIb,runAll};')();

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} pričakovano ${b}, dobljeno ${a}`);

// ---------- Neodvisni izračuni ----------

test('obrestno obrestovanje brez stroškov = zaprta formula (vplačilo na začetku meseca)', () => {
  for (const [c, L, Y, g] of [[100, 0, 20, 0.08], [250, 5000, 7, 0.05], [25, 0, 35, 0.11], [1000, 100000, 5, 0.03]]) {
    const n = Y * 12, r = (1 + g) ** (1 / 12) - 1;
    const fv = L * (1 + r) ** n + c * ((1 + r) ** n - 1) / r * (1 + r);
    const R = M.fundSim(Array(n).fill(c), g, 0, L);
    near(R.value, fv, 1e-6 * fv, 'FV');
    near(R.yr[Y - 1], fv, 1e-6 * fv, 'zadnje leto v grafu');
  }
});

test('ničelni donos in ničelni stroški: vrednost = vplačila, davek 0', () => {
  const n = 60, R = M.fundSim(Array(n).fill(100), 0, 0, 1000);
  near(R.value, 7000, 1e-9);
  assert.equal(R.exit, 0);
});

test('mesečna obrestna mera odšteje TER od letnega donosa', () => {
  near((1 + M.mrate(0.08, 0.0005)) ** 12 - 1, 0.0795, 1e-12);
});

// ---------- Davek na navadnem računu (ZDoh-2) ----------

test('davčne stopnje po dopolnjenih 5, 10 in 15 letih (132. in 96. člen)', () => {
  const cases = [[0, 0.25], [4.99, 0.25], [5, 0.2], [9.99, 0.2], [10, 0.15], [14.99, 0.15], [15, 0], [30, 0]];
  for (const [h, rate] of cases) assert.equal(M.capRate(h), rate, `h=${h}`);
});

test('normirani stroški: primer FURS (1.000 € → 1.200 €, 9 let) = 35,60 €', () => {
  near(M.capTax([{ h: 9, cost: 1000, val: 1200 }]), 35.6, 1e-9);
});

test('normirani stroški ne ustvarijo izgube (majhen dobiček → davek 0)', () => {
  assert.equal(M.capTax([{ h: 2, cost: 1000, val: 1015 }]), 0);
});

test('izguba zmanjša dobiček istega leta (97. člen, 2. odstavek)', () => {
  // dobiček 500 − normirani 25 = 475; izguba 200 → osnova 275 × 25 %
  near(M.capTax([{ h: 3, cost: 1000, val: 1500 }, { h: 3, cost: 1000, val: 800 }]), 68.75, 1e-9);
});

test('osnova se sorazmerno razdeli po obdobjih imetništva (97. člen, 4. odstavek)', () => {
  // dva enaka dobička (h=2 in h=7), izguba polovice skupne osnove
  const b = 1000 - 0.01 * (1000 + 2000);
  const t = M.capTax([{ h: 2, cost: 1000, val: 2000 }, { h: 7, cost: 1000, val: 2000 }, { h: 1, cost: b, val: 0 }]);
  near(t, 0.5 * b * 0.25 + 0.5 * b * 0.2, 1e-9);
});

test('izguba po 15 letih ne zmanjšuje osnove (96. člen, 3. odstavek)', () => {
  near(M.capTax([{ h: 3, cost: 1000, val: 1500 }, { h: 16, cost: 1000, val: 500 }]), 475 * 0.25, 1e-9);
});

test('davčni prehod pri 5, 10 in 15 letih za enkraten vložek', () => {
  const g = 0.08, L = 10000;
  for (const [Y, rate] of [[4, 0.25], [5, 0.2], [9, 0.2], [10, 0.15], [14, 0.15], [15, 0]]) {
    const n = Y * 12, R = M.fundSim(Array(n).fill(0), g, 0, L);
    const val = L * (1 + g) ** Y, gain = val - L;
    near(R.exit, Math.max(gain - 0.01 * (L + val), 0) * rate, 1e-6, `Y=${Y}`);
  }
});

// ---------- INR (ZINR, 5. člen; ZDoh-2, 104.b člen) ----------

test('INR odprt januarja: 20.000 € v letu odprtja, nato 5.000 € na leto, enakomerno po mesecih', () => {
  const s = M.inrSplit(2000, 36, 0, 0);
  const year = y => s.inr.slice(12 * y, 12 * y + 12).reduce((a, b) => a + b, 0);
  near(year(0), 20000, 1e-6);
  near(year(1), 5000, 1e-6);
  near(year(2), 5000, 1e-6);
  near(s.inr[13], 5000 / 12, 1e-9);
});

test('INR odprt decembra: 20.000 € do 31. 12., nato 5.000 € v naslednjem letu', () => {
  const s = M.inrSplit(100, 24, 25000, 11);       // december + začetni vložek 25.000 €
  assert.equal(s.inr[0], 20000);                    // v decembru do meje 20.000 €
  assert.equal(s.overL, 5000);                      // presežek začetnega vložka (v INR ni upoštevan)
  assert.equal(s.over[0], 100);                     // tudi decembrsko mesečno vplačilo je nad mejo
  const y1 = s.inr.slice(1, 13).reduce((a, b) => a + b, 0);
  assert.equal(y1, 1200);                           // januar–december naslednje leto: 12 × 100 €
  const big = M.inrSplit(25000, 14, 0, 11);
  assert.equal(big.inr[0], 20000);                  // december: celotnih 20.000 € v letu odprtja
  near(big.inr.slice(1, 13).reduce((a, b) => a + b, 0), 5000, 1e-6); // naslednje leto 5.000 €
});

test('INR: neporabljena meja se ne prenaša, meja se ponastavi vsakega 1. januarja', () => {
  const s = M.inrSplit(500, 48, 0, 6); // odprtje julija
  const cal = k => s.inr.slice(6 + 12 * (k - 1), 6 + 12 * k).reduce((a, b) => a + b, 0); // koledarska leta po letu odprtja
  assert.equal(s.inr.slice(0, 6).reduce((a, b) => a + b, 0), 3000); // julij–december 6 × 500 €
  near(cal(1), 5000, 1e-6);
  near(cal(2), 5000, 1e-6);
});

test('INR: skupaj največ 150.000 € vplačil', () => {
  const s = M.inrSplit(5000, 35 * 12, 20000, 0);
  near(s.inr.reduce((a, b) => a + b, 0), 150000, 1e-6);
  const paid = 5000 * 420 + 20000;
  near(s.over.reduce((a, b) => a + b, 0) + s.overL, paid - 150000, 1e-6);
});

test('INR davek: 15 % od donosa pred 15 leti, 0 % po 15 letih', () => {
  assert.equal(M.inrTax(14 * 12, 1000), 150);
  assert.equal(M.inrTax(15 * 12, 1000), 0);
  assert.equal(M.inrTax(10 * 12, -500), 0);
});

// ---------- Ceniki ----------

test('Sava Infond: od 100 € se naloži 98,52 € (KID: 244 € pri 10.000 € in 2,5 %)', () => {
  near(100 / (1 + M.infondFee(100, 0, false)), 98.52, 0.005);
  near(10000 - 10000 / (1 + M.infTier(10000)), 244, 0.5);
  assert.equal(M.infTier(3999), 0.03);
  assert.equal(M.infTier(4000), 0.025);
  assert.equal(M.infTier(100000), 0.01);
  assert.equal(M.infondFee(100, 150000, false), 0.01); // nad 100.000 € sredstev velja lestvica po sredstvih
});

test('provizije ponudnikov za nakup 1.000 € na Xetri', () => {
  near(M.OTP.buy(1000), 13, 1e-9);   // 3 € + 10 € (FinPortal: 13,00 €)
  near(M.ILI.buy(1000), 18, 1e-9);   // 3 € + 9 € + 6 € (Ilirika, tipski primeri: 18 €)
  near(M.ibFix(1000), 3, 1e-9);
  near(M.ibFix(10000), 5, 1e-9);
  near(M.ibTier(100), 1.25 + 0.9 + 0.02 + 0.0008 + 0.01, 1e-9);
  near(M.ibTier(100000), 29 + 7.2 + 0.02 + 0.8 + 0.01, 1e-9);
});

test('izgubljen donos med čakanjem: redkejši nakup brez provizije je vedno slabši', () => {
  // brez fiksne provizije (Trading212-like) mora biti mesečni nakup najboljši
  const zero = { buy: () => 0, cust: () => 0, pay: () => 0 };
  const dep = Array(240).fill(100);
  const nets = M.FREQS.map(f => M.inrSim(dep, 0.08, f, zero, false).net);
  for (let i = 1; i < nets.length; i++) assert.ok(nets[i] < nets[i - 1], `f=${M.FREQS[i]}`);
});

// ---------- Celoten izračun ----------

test('referenčne vrednosti (20 let, 8 %; neto €, model 29. 11. 2026)', () => {
  const ref = [
    // c, L, om, brez stroškov, T212, Infond, Modro, OTP (f), Ilirika (f), IBKR (f)
    // INR (Modro, OTP, Ilirika): samo vplačila do zakonskih mej, presežek ni vključen (29. 11. 2026)
    [100, 0, 0, 57266, 54327, 40935, 51651, 53921, 6, 53689, 6, 53540, 3],
    [100, 10000, 0, 103876, 100507, 69401, 91469, 98937, 6, 99076, 6, 99693, 3],
    [400, 25000, 0, 345588, 332760, 235562, 268105, 289525, 3, 290145, 3, 331459, 1],
    [475, 0, 0, 272014, 258055, 194643, 218461, 232422, 3, 232528, 3, 256818, 1],
    [2000, 20000, 11, 1238539, 1178909, 881164, 293548, 317503, 3, 318208, 3, 1177562, 1],
  ];
  for (const [c, L, om, base, t212, inf, modro, otp, fo, ili, fi, ib, fb] of ref) {
    const R = M.runAll(c, 20, 0.08, L, om), k = `c=${c} L=${L} om=${om}`;
    assert.equal(Math.round(R.base.value), base, k + ' base');
    assert.equal(Math.round(R.t212.net), t212, k + ' t212');
    assert.equal(Math.round(R.infond.net), inf, k + ' infond');
    assert.equal(Math.round(R.modro.net), modro, k + ' modro');
    assert.equal(Math.round(R.otp.best.net), otp, k + ' otp'); assert.equal(R.otp.best.f, fo);
    assert.equal(Math.round(R.ili.best.net), ili, k + ' ili'); assert.equal(R.ili.best.f, fi);
    assert.equal(Math.round(R.ibkr.best.net), ib, k + ' ibkr'); assert.equal(R.ibkr.best.f, fb);
  }
});

test('INR: presežek nad mejami ni vložen nikamor', () => {
  const R = M.runAll(475, 20, 0.08, 0, 0), n = 240;
  for (const r of [R.modro, R.otp.best, R.ili.best]) {
    near(r.paid + r.dropped, 475 * n, 1e-6);
    near(r.dropped, R.overInr, 1e-6);
    assert.ok(r.net < r.base, 'neto pod izidom brez stroškov');
  }
  near(R.otp.best.paid, 12 * 475 + 19 * 5000, 1e-6); // leto odprtja 12 × 475 €, nato 5.000 € na leto
  // brez presežka je izid enak kot prej (vplačano = c·n)
  const S = M.runAll(100, 20, 0.08, 0, 0);
  near(S.otp.best.paid, 100 * n, 1e-6); assert.equal(S.otp.best.dropped, 0);
});

test('najboljši razmik se z višjim zneskom ne podaljša (graf razmikov je monoton)', () => {
  for (const [Y, g, om] of [[20, 0.08, 0], [30, 0.05, 0], [35, 0.05, 5], [10, 0.11, 11]])
    for (const o of [M.OTP, M.ILI]) {
      let prev = 99;
      for (let c = 25; c <= 1000; c += 25) {
        const f = M.freqInr(c, Y * 12, g, o, 0, om).best.f;
        assert.ok(f <= prev, `Y=${Y} g=${g} om=${om} c=${c}: ${prev} -> ${f}`);
        prev = f;
      }
    }
});

test('robni primeri: kratko in zelo dolgo obdobje, najnižji in najvišji vnosi', () => {
  for (const [c, Y, g, L, om] of [[25, 5, 0, 0, 0], [25, 5, 0.03, 0, 11], [5000, 35, 0.11, 500000, 0], [1000, 35, 0, 0, 6], [50, 15, 0.08, 0, 0], [100, 50, 0.25, 0, 0], [5000, 50, 0.25, 500000, 11]]) {
    const R = M.runAll(c, Y, g, L, om);
    for (const k of ['t212', 'infond', 'modro']) if (R[k]) {
      assert.ok(Number.isFinite(R[k].net), k);
      assert.ok(R[k].net <= R.base.value + 1e-6, k + ' ne sme preseči izida brez stroškov');
    }
    for (const k of ['otp', 'ili', 'ibkr']) {
      assert.ok(Number.isFinite(R[k].best.net), k);
      assert.ok(R[k].best.net <= R.base.value + 1e-6, k);
      assert.equal(R[k].best.yr.length, Y);
    }
  }
});

test('ničelni donos trga: brez davka, vsi stroški zmanjšajo vplačila', () => {
  const R = M.runAll(100, 10, 0, 0, 0);
  assert.equal(R.t212.exit, 0);
  assert.ok(R.t212.net < R.paid && R.infond.net < R.t212.net);
});

test('višji donos da višji neto rezultat pri vseh možnostih', () => {
  const a = M.runAll(200, 20, 0.05, 0, 0), b = M.runAll(200, 20, 0.07, 0, 0);
  for (const k of ['t212', 'infond', 'modro']) assert.ok(b[k].net > a[k].net, k);
  for (const k of ['otp', 'ili', 'ibkr']) assert.ok(b[k].best.net > a[k].best.net, k);
});

// ---------- Revizija 29. 11. 2026: dodatni neodvisni testi ----------

test('Ilirika: vzdrževanje stanj tujih FI 0,054 % letno, najmanj 8,40 €, + ležarina ~0,01 %; nakazilo 1,20 € / 8,50 €', () => {
  near(M.ILI.cust(5000), 8.4 + 0.5, 1e-9);        // minimum velja
  near(M.ILI.cust(100000), 54 + 10, 1e-9);        // 0,054 % + 0,01 %
  assert.equal(M.ILI.pay(1000), 1.2);
  assert.equal(M.ILI.pay(60000), 8.5);
});

test('OTP: najmanjša provizija se nanaša na del tujega partnerja (0,02 %, najmanj 10 €), posredniška 0,3 % nima minimuma', () => {
  near(M.OTP.buy(100), 0.3 + 10, 1e-9);
  near(M.OTP.buy(100000), 300 + 20, 1e-9);
});

test('IBKR: stopnjevani cenik je cenejši pri majhnih nakupih, fiksni pri velikih (prelom okoli 4.000 €)', () => {
  assert.ok(M.ibTier(1000) < M.ibFix(1000));
  assert.ok(M.ibTier(10000) > M.ibFix(10000));
});

test('INR: odprtje sredi leta z začetnim vložkom – meja 20.000 € velja samo za preostale mesece leta', () => {
  const s = M.inrSplit(1000, 24, 15000, 6);         // julij, 15.000 € na začetku
  assert.equal(s.inr[0], 15000 + 5000 / 6);          // preostanek 5.000 € enakomerno na 6 mesecev
  near(s.inr.slice(0, 6).reduce((a, b) => a + b, 0), 20000, 1e-6);
  near(s.over.slice(0, 6).reduce((a, b) => a + b, 0), 6 * (1000 - 5000 / 6), 1e-6); // presežek nad mejo (v INR ni upoštevan)
  near(s.inr.slice(6, 18).reduce((a, b) => a + b, 0), 5000, 1e-6);                  // naslednje koledarsko leto
});

test('INR: pri odprtju oktobra se 20.000 € razdeli na 3 mesece, ne na 12', () => {
  const s = M.inrSplit(10000, 3, 0, 9);
  for (const x of s.inr) near(x, 20000 / 3, 1e-9);
});

test('INR: presežek nad mejami se v celoti prenese na navadni račun (vsota se ohrani)', () => {
  for (const [c, n, L, om] of [[700, 120, 0, 0], [2500, 360, 30000, 4], [5000, 600, 500000, 11]]) {
    const s = M.inrSplit(c, n, L, om);
    const tot = s.inr.reduce((a, b) => a + b, 0) + s.over.reduce((a, b) => a + b, 0) + s.overL;
    near(tot, c * n + L, 1e-6);
    assert.ok(s.inr.reduce((a, b) => a + b, 0) <= 150000 + 1e-6);
  }
});

test('razmik nakupov: neodvisna simulacija INR (OTP) da enak neto kot model za vse razmike', () => {
  // neodvisna implementacija: vplačilo na začetku meseca, nakup ob f-tem vplačilu, rast, skrbnina, prodaja, davek, izplačilo
  const sim = (c, n, g, f) => {
    const r = (1 + g - 0.0005) ** (1 / 12) - 1; let cash = 0, v = 0, k = 0;
    for (let m = 0; m < n; m++) {
      cash += c; k++;
      if (k === f) { v += cash - (0.003 * cash + Math.max(0.0002 * cash, 10)); cash = 0; k = 0; }
      v *= 1 + r; if (v > 0) v -= Math.max(0.000996 * v, 6) / 12; // skrbnina samo, ko so na računu papirji
    }
    const after = v - (0.003 * v + Math.max(0.0002 * v, 10));
    const tax = n >= 180 ? 0 : 0.15 * Math.max(after + cash - c * n, 0);
    return after + cash - tax - Math.min(Math.max(0.019 * (after - tax), 4), 120);
  };
  for (const [c, Y] of [[100, 20], [250, 10], [400, 30]]) {
    const n = Y * 12, dep = Array(n).fill(c);
    for (const f of M.FREQS) near(M.inrSim(dep, 0.08, f, M.OTP, false).net, sim(c, n, 0.08, f), 1e-6, `c=${c} Y=${Y} f=${f}`);
  }
});

test('razmik nakupov: izbrani razmik je res največji neto; pri izenačenju se izbere pogostejši nakup', () => {
  for (const c of [50, 100, 300, 800]) {
    const r = M.freqInr(c, 240, 0.08, M.OTP, 0, 0);
    const mx = Math.max(...r.all.map(x => x.net));
    assert.ok(r.best.net >= mx - Math.max(1, mx * 1e-4));
    for (const x of r.all) if (x.net >= mx - Math.max(1, mx * 1e-4)) assert.ok(r.best.f <= x.f);
  }
  const t = M.best([{ f: 6, net: 1000 }, { f: 3, net: 1000 }]);
  assert.equal(t.best.f, 3);
});

test('Ilirika Modro: 0,60 % + DDV letno je dražje od ETF-jev in cenejše od Sava Infond', () => {
  const R = M.runAll(100, 20, 0.08, 0, 0);
  assert.ok(R.modro.net < R.t212.net && R.modro.net > R.infond.net);
});

test('mesečni vložek 0 €: samo začetni vložek, en nakup, brez stroškov praznih nakupov', () => {
  const R = M.runAll(0, 20, 0.08, 10000, 0);
  assert.equal(R.paid, 10000);
  assert.equal(R.modro, null);                 // Modro zahteva najmanj 50 € na mesec
  near(R.base.value, 10000 * 1.08 ** 20, 1e-6);
  for (const r of [R.otp.best, R.ili.best, R.ibkr.best]) {
    assert.ok(r.net > 0.9 * R.base.value && r.net < R.base.value, 'neto blizu izida brez stroškov');
  }
  for (const all of [R.otp.all, R.ili.all]) {   // razmik ne vpliva, ker ni mesečnih nakupov
    const v = all.map(r => r.net);
    near(Math.max(...v), Math.min(...v), 1e-6);
  }
  const Z = M.runAll(0, 20, 0.08, 0, 0);       // brez vplačil ni ničesar
  for (const x of [Z.base.value, Z.t212.net, Z.infond.net, Z.otp.best.net, Z.ili.best.net, Z.ibkr.best.net]) assert.equal(x, 0);
});

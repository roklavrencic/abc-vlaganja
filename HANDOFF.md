# ABC vlaganja – tehnični dokument za predajo projekta

Stanje: 28. 11. 2026, posodobljeno po strokovnem pregledu in popravkih istega dne (razdelki 2, 3, 4, 5, 6, 9, 10) ter po drugi reviziji 29. 11. 2026 (razdelki 4, 5, 6, 9, 10) in tretjem pregledu 29. 11. 2026 (usklajena besedila, viri in dokumentacija z neodvisno revizijo in preverjanjem cenikov; model in številke nespremenjeni; razdelki 6, 9, 10). Izvorni dokument: Claude Docs »ABC vlaganja – tehnični dokument za predajo projekta«.

## 0. Povzetek za Claude Code

ABC vlaganja je ena sama statična spletna stran (`index.html`, HTML + CSS + JavaScript v eni datoteki, brez build koraka in brez strežnika), ki začetniku v slovenščini primerja stroške mesečnega vlaganja pri šestih načinih vlaganja v Sloveniji in pokaže 15-letne donose ETF-jev ter skladov Sava Infond. Stran je bila v celoti razvita v Claude Chatu 28. 11. 2026.

- **Javna stran:** https://roklavrencic.github.io/abc-vlaganja/ (GitHub Pages).
- **Repozitorij:** `roklavrencic/abc-vlaganja`. Uporabnik je datoteke nalagal ročno prek spletnega vmesnika GitHub (Add file → Upload files). GitHub Pages objavlja iz veje `main`, mapa `/ (root)`; to v repozitoriju preveri.
- **Obstajata dve različici iste strani:** zasebni Claude artefakt »Primerjava mesečnega vlaganja« in javna GitHub različica. Do 28. 11. 2026 sta se razlikovali le v štirih besedilnih podrobnostih (razdelek 3); po pregledu 28. 11. 2026 artefakt ni več usklajen.
- **Vsebinska pravila projekta:** vsak finančni podatek mora imeti vir in datum; besedilo je za začetnike; stran mora jasno povedati, da ni finančni nasvet in da jo je pripravila umetna inteligenca; številk ne spreminjaj brez preverjanja v ceniku ponudnika.
- **V tem dokumentu** je vse, kar je implementirano, opisano v razdelkih 2–7; razdelek 9 našteva znane težave in razlike z GitHubom, razdelek 10 pa samo načrtovane, še neizvedene izboljšave.

Vse vrednosti, formule in imena funkcij v tem dokumentu ustrezajo `index.html` po pregledu 28. 11. 2026.

## 1. Namen projekta

Stran pokaže, koliko denarja vlagatelju v Sloveniji ostane po 5 do 35 letih pri šestih načinih mesečnega vlaganja, če imajo vsi enak donos trga in se razlikujejo le stroški in davki.

- **Komu je namenjena:** začetniku v vlaganju, ki piše in bere slovenščino. Prvotno avtorju, od 28. 11. 2026 pa javno vsem, tudi ljudem brez Clauda.
- **Katere težave rešuje:**
  - Pokaže, koliko v 20 letih pojedo letni stroški (TER), vstopne provizije, provizije za nakup, skrbnina, izplačilo in davek.
  - Primerja navaden trgovalni račun z individualnim naložbenim računom (INR) in vzajemnimi skladi.
  - Pove, kako pogosto se pri ponudniku s fiksno provizijo splača kupovati ETF-je glede na mesečni znesek.
  - Razloži osnovne pojme (ETF, TER, INR, davek po letih imetništva).
  - Pokaže dejanske 15-letne donose najboljših ETF-jev in skladov Sava Infond na enak način in za isto obdobje.
- **Kaj stran ni:** ni finančni nasvet, ne priporoča konkretnega nakupa in ne vsebuje avtorjevih osebnih zneskov ali skladov.

## 2. Trenutna struktura strani

Stran nima podstrani: je ena dolga stran z navigacijo na sidra (`#id`). Spodnja tabela opisuje razdelke v vrstnem redu, kot so v `index.html`. »Dinamično« pomeni, da se vsebina izračuna v JavaScriptu iz vnosov; »statično« pomeni besedilo, zapisano v HTML.

| # | Razdelek (id) | Kaj vsebuje | Ključni elementi (id) | Vrsta |
| --- | --- | --- | --- | --- |
| 1 | Glava (brez id) | `h1` »ABC Vlaganja« (enako v `<title>`); štirje uvodni odstavki z razredom `lead` in krepkimi uvodnimi besedami: »Kaj je sklad?«, »Kaj je ETF?«, »Razlika?« (vzajemni sklad proti ETF, povezava na `#pojmi`) in »Kaj pokaže ta stran?«; opomba o umetni inteligenci | – | statično |
| 2 | Lepljiva vrstica | Na zaslonih do 900 px prikaže vložek, obdobje in najboljšo možnost | `sbar` | dinamično |
| 3 | Kalkulator (`kalkulator`) | Rumeno polje z najboljšim rezultatom in realno vrednostjo (`slabR`); pod njim okvir `inrWarn` (»Pozor: INR ne sprejme celotnega zneska«), viden samo, ko vplačila presežejo meje INR; vnosi (tudi inflacija `inf` in mesec odprtja INR `om`); črtni graf vrednosti skozi leta s pojasnilom ob dotiku; opombe; tabela rezultatov | `slabK`, `slabV`, `slabS`, `c`, `cr`, gumbi `.pre` (50, 100, 250, 400, 1.000 €), `L`, `Lr`, `y`/`yv`, `g`/`gv`, `reset`, `legend`, `fig1` > `ch1`, `tip1`, `notes`, `res`/`resb`, `baseLine` | dinamično |
| 4 | Navigacija (`nav.nav`) | Povezave na razdelke 5–12 | – | statično |
| 5 | Kaj si zapomniti (`na-kratko`) | Pet kratkih kartic s sklepi; številke v njih veljajo za 100 € na mesec, 20 let, 8 % | – | statično |
| 6 | Osnovni pojmi (`pojmi`) | Slovar 14 pojmov (delnica, indeks, ETF, vzajemni sklad, TER, vstopna provizija, provizija za nakup, skrbnina, obrestno obrestovanje, davek na dobiček z normiranimi stroški in Doh-KDVP, INR, borzni posrednik, inflacija in realna vrednost, akumulacijski ETF) | – | statično |
| 7 | Koliko pojedo stroški (`stroski`) | Vodoravni pasovi: razlika med idealnim izidom brez stroškov in neto izidom za vsako možnost | `costH`, `costP`, `costs` | dinamično |
| 8 | Kako pogosto kupovati (`pogostost`) | Razlaga fiksne provizije in čakanja ter stopničasti graf (dva stolpca); pod njima v celi širini »Koliko stane en nakup«: tabela provizij za nakupe na 1, 3, 6 in 12 mesecev za OTP, Iliriko, IBKR fiksni in stopnjevani ter izgubljen donos zaradi čakanja; stopničasti graf najboljšega razmika glede na mesečni vložek (25–1.000 €) za vseh šest možnosti (Trading212, Sava Infond in Ilirika Modro od 29. 11. 2026; vse tri so pri vsakem mesečnem vložku pri »vsak mesec«); trije pasovni prikazi izgube pri slabšem razmiku | `feeT`/`feeB`, `feeNote`, `fig2` > `ch2`, `fqO`/`fqOH`, `fqI`/`fqIH`, `fqB`/`fqBH` | dinamično (razen razlage) |
| 9 | Šest možnosti (`moznosti`) | Pod naslovom opozorilo, da je tabela samo primer za tri ETF-je iz izračuna in da se stroški pri drugih ETF-jih lahko razlikujejo (29. 11. 2026, uporabnik); tabela vseh šestih možnosti: kaj kupuješ, letni stroški, stroški ob nakupu, davek, za in proti | – | statično |
| 10 | Donosi 15 let (`donosi`) | Tri ploščice s povprečjem najboljših 10; trije stolpci lestvic (IBKR in Trading212, INR, Sava Infond) s črtkano oznako 8 %; tabela »Isti trg: Sava Infond proti ETF-ju«; zložljiva tabela z ISIN oznakami; opombe | `retTiles`, `retCols`, `pairT`/`pairB`, `detT`/`detB` | iz fiksnih podatkov v JS (ne odvisno od vnosov) |
| 11 | Pravila INR (`etf`) | Seznam pravil INR (en račun, meje vplačil, posebni podračun, pravilo za ETF-je po ZINR 7. členu, 150.000 €, davek, predlog novele). Tabeli treh ETF-jev in regij, alternative in tabela 10-letnih donosov so bile odstranjene 29. 11. 2026 (uporabnik); ETF-ji v izračunu so še navedeni v »Predpostavke in viri« | – | statično |
| 12 | Predpostavke in viri (`predpostavke`) | Seznam predpostavk, tabela virov `srcT` (podatek, vrednost, vir s povezavo in členom zakona, oznake »nepreverjeno«), opozorilo, da ni finančni nasvet | – | statično |

**Kalkulator, vnosi:**

| Vnos | Element | Obseg | Privzeto | Spremenljivka |
| --- | --- | --- | --- | --- |
| Mesečni vložek | `#c` (število), `#cr` (drsnik), gumbi `.pre` | 0–5.000 €, zaokroženo na 5 €; drsnik do 1.500 € (0 € od 30. 11. 2026) | 100 € | `st.c` |
| Začetni vložek | `#L`, `#Lr` | 0–500.000 €, zaokroženo na 50 €; drsnik do 50.000 € | 0 € | `st.L` |
| Obdobje | `#y` | 5–50 let | 20 let | `st.Y` |
| Letni donos trga pred stroški | `#g` | 0–15 % (od 30. 11. 2026; prej do 25 %), korak 0,5; pod drsnikom označen pas 7–10 % (`.histband`) in besedilo `gHint` (pod, v okviru, nad dolgoročnim povprečjem) | 8 % | `st.g` (v odstotkih) |
| Inflacija | `#inf` | 0–5 %, korak 0,5 | 2 % | `st.inf` |
| Mesec odprtja INR | `#om` (seznam) | januar–december | januar | `st.om` (0–11) |

**Kalkulator, izhodi:** šest črt v grafu `ch1` (nominalna vrednost pred prodajo po letih) in črtkana črta »vplačano«; tabela `res` (vplačano, vrednost pred prodajo, prodaja, izplačilo in davek, neto, neto v današnjih evrih, zaostanek za najboljšo, razmik nakupov in pri IBKR cenik); opombe v `notes`, ki se prikažejo pod pogoji (razdelek 4).

## 3. Tehnična arhitektura

Projekt je ena statična datoteka `index.html` z vgrajenim CSS in JavaScriptom, brez ogrodja, knjižnic, build koraka, strežnika ali baze.

- **Jeziki:** HTML5, CSS (spremenljivke, `light-dark()`, `color-mix()`, grid), JavaScript (ES2020+, brez modulov).
- **Knjižnice in ogrodja:** jih ni. Grafi so ročno risan SVG (`draw1()`, `draw2()`), velikost spremlja `ResizeObserver` (`ro1`, `ro2`). Pasovni prikazi so HTML vrstice s širino v %.
- **Zunanji viri:** samo pisava Manrope z Google Fonts (`fonts.googleapis.com`, teže 400–800). Brez nje se uporabi sistemska pisava.
- **Shranjevanje:** `localStorage`, ključ `vlaganje-povzetek`, vrednost JSON `{c, L, Y, g, om, inf}` (ob branju se preverijo spodnje in zgornje meje). Branje in pisanje sta v `try/catch`, zato stran deluje tudi brez shrambe. Drugih podatkov ne shranjuje in ničesar ne pošilja.
- **Podatki:** vsi ceniki in donosi so zapisani neposredno v kodi: konstante `OTP`, `ILI`, `ETF_TER`, `INF_TER`, `INF_TIERS`, `INR_FIRST`, `INR_YEAR`, `INR_LIFE`, funkciji `ibFix` in `ibTier`, polji `RET` in `PAIRS` ter besedilo v HTML.
- **Testi:** `tests/model.test.js` (Node.js, vgrajeni `node:test`, brez knjižnic); zagon `node --test tests/model.test.js`.
- **Tema:** od 30. 11. 2026 samo temna, na vseh zaslonih (uporabnik: na računalniku se graf na beli podlagi ni videl dobro). Barve so v `:root` zapisane neposredno (brez `light-dark()`), `color-scheme: dark`, `<meta name="color-scheme" content="dark">`. Svetle vrednosti so ohranjene v tabeli barv v razdelku 7, če bi se svetla tema vrnila.
- **Dva skripta:** v `<head>` je `MutationObserver`, ki celicam tabel z razredom `.stack` doda `data-l` (oznaka stolpca za mobilni prikaz). Glavni skript je na koncu `<body>`, ovit v blok `{ … }`.

**Datoteke v repozitoriju `roklavrencic/abc-vlaganja` (stanje po pregledu 28. 11. 2026):**

| Datoteka | Velikost | Vsebina |
| --- | --- | --- |
| `index.html` | – | Celotna stran |
| `README.md` | – | Namen, objava, testi, viri |
| `CLAUDE.md`, `HANDOFF.md` | – | Navodila za Claude Code in ta dokument |
| `tests/model.test.js` | – | Testi modela |

Zadnji commit pred predajo je bil `ad9091b` (index.html), nato `f4b5bd8` (dodana `CLAUDE.md` in `HANDOFF.md`), oba z dne 28. 11. 2026.

**Kako teče izračun (shema):**

```
Vnosi (st.c, st.L, st.Y, st.g)  →  upd()  →  save() → localStorage "vlaganje-povzetek"
                                     │
                                     ▼
                         compute() → runAll(c, Y, g, L)
              ┌──────────────────────┼───────────────────────────┐
              ▼                      ▼                           ▼
   normal()                withCap() + inrSim()          freqIb() + ibkr()
   Trading212, Sava        OTP INR, Ilirika INR;         Interactive Brokers
   Infond, base            modro(): Ilirika Modro
              └──────────────────────┼───────────────────────────┘
                                     ▼
                   rows → renderText() in draw1()

Ločeno: draw2() ← data2() (predpomnjeno po Y in g, brez L)
        renderRet() ← RET, PAIRS (fiksni podatki, enkrat ob nalaganju)
```

**Gostovanje in različici:**

| | Javna različica | Claude artefakt |
| --- | --- | --- |
| Kje | GitHub Pages, https://roklavrencic.github.io/abc-vlaganja/ | claude.ai, zasebni artefakt »Primerjava mesečnega vlaganja« |
| Kdo jo vidi | vsi | samo lastnik |
| `<meta name="description">` | da (začne se z »ABC Vlaganja:«) | ne |
| Opomba pod uvodom »Pripravljeno s pomočjo umetne inteligence (Claude) …« | da | ne |
| Povezava na zasebno tabelo »ETF-ji na OTP INR« (claude.ai) | ne | da |
| Opozorilo na dnu | »Stran ni finančni nasvet … pripravila umetna inteligenca … preveri cenike« | »Nisem finančni svetovalec …« |

Pred pregledom 28. 11. 2026 drugih razlik ni bilo (preverjeno z ukazom `diff`). Po pregledu je GitHub različica bistveno novejša (model, vsebina, viri). **Predlog:** vzdrževati samo javno različico na GitHubu kot glavni vir.

**Delovne datoteke iz Claude seje, ki jih v repozitoriju ni:** Python skripte `calc.py`–`calc5.py`, `infond15.py`, prototipa modela `model.js` in `model2.js`, tabele `otp_inr_etfs.csv`, `perf.csv`, `us.csv` ter Excel `otp_inr_etf_statistika.xlsx`. Do njih Claude Code nima dostopa; vsa pomembna logika je že v `index.html`.

## 4. Logika kalkulatorja

Kalkulator simulira vsak mesec posebej za vseh šest možnosti in vrne vrednost pred prodajo, stroške prodaje in izplačila z davkom ter neto znesek. Vse funkcije modela so v `index.html` med oznakama `// MODEL-START` in `// MODEL-END`; testi (`tests/model.test.js`) berejo prav to kodo.

**Splošne predpostavke (implementirane):**

- Vplačilo je na začetku vsakega meseca; začetni vložek `L` je vplačan in kupljen v mesecu 0. Simulacija se začne v mesecu odprtja INR `om` (0 = januar).
- Donos trga je konstanten: `g` na leto pred stroški, enak za vse možnosti, brez nihanja. `g` je lahko 0–15 % (od 30. 11. 2026; prej 0–25 %), obdobje 5–50 let. Mesečni vložek je lahko 0 € (samo začetni vložek, en nakup v mesecu 0). Pas 7–10 % je samo oznaka (vir: MSCI World 8,98 % na leto od 31. 12. 1987, factsheet 30. 10. 2026; S&P 500 1928–2025 okoli 10,0 %, izračun iz tabele Damodaran, NYU Stern).
- Ob koncu obdobja (`n = Y × 12` mesecev) se vse proda in izplača. Prodaja je natanko `Y` let po prvem vplačilu.
- Inflacija `inf` (0–5 %, privzeto 2 %) vpliva samo na prikaz: realni neto = `net / (1 + inf)^Y`.
- Pri ETF-jih je povsod isti tehtani TER `ETF_TER = 0.0005`, ETF-ji so akumulacijski (ni dividend).

**Mesečna obrestna mera** `mrate(g, ter) = (1 + g − ter)^(1/12) − 1`.

**Davek na navadnem računu** (`capRate(h)`, `capTax(lots)`; ZDoh-2, 96., 97., 132. člen):

- `capRate(h)`: 25 %; `h ≥ 5` → 20 %; `h ≥ 10` → 15 %; `h ≥ 15` → 0 % (»po dopolnjenih« letih; prej je bilo `h > 5` in `h > 10`).
- Vsak lot: `d = val − cost`. Če `d > 0`, je osnova `max(d − 0,01·(cost + val), 0)` (normirani stroški, največ do razlike). Izgube (`d < 0`) zmanjšajo vsoto pozitivnih osnov; ostanek se sorazmerno razdeli po obdobjih imetništva. Loti z `h ≥ 15` se ne upoštevajo (ne dobiček ne izguba).
- `cost` je nabavna vrednost: pri Trading212 in Infondu bruto vplačilo (z vstopnimi stroški), pri IBKR vrednost kupljenih enot brez provizije (dejanske provizije nadomestijo normirani stroški).

**Navaden račun** (`fundSim(con, g, ter, L, entry)`): `v ← (v + x/(1+e))·(1+r)`; `entry(x, v, isL)` vrne vstopno stopnjo `e`.

- Trading212 in presežek INR: brez `entry`.
- Sava Infond (`infondFee`): mesečno 1,5 % (varčevalni načrt), začetni vložek po lestvici `INF_TIERS` (3 % do 0,25 %); ko sredstva z vplačilom presežejo 100.000 €, velja `min(stopnja, lestvica(sredstva))`. Stopnja se obračuna od vrednosti kupljenih enot (`x/(1+e)`): od 100 € se naloži 98,52 € (potrjeno s KID Infond ZDA: 244 € pri 10.000 € in 2,5 %). TER `INF_TER = 0.025`.

**INR omejitve** (`inrSplit(c, n, L, om)`, `withCap(c, n, g, fn, L, om)`; ZINR, 5. člen): koledarsko leto `y = floor((om + m)/12)`; v letu 0 do 20.000 €, nato do 5.000 € na koledarsko leto, skupaj do 150.000 €. Začetni vložek ima prednost v mesecu 0. Mesečna vplačila so enakomerno razporejena: v letu odprtja največ `(20.000 − L_INR)/(12 − om)`, nato največ `5.000/12` na mesec (od 29. 11. 2026; prej so šla polna vplačila do dosežene meje, kar je povzročalo skakanje grafa razmikov). Meja se ne prenaša. To je predpostavka o razporedu: kdor vplačuje cel mesečni znesek do dosežene meje, ima v INR enako letno vsoto, le prej; rezultat INR bi bil do okoli 0,3 % višji (preverjeno 29. 11. 2026), graf razmikov pa ne bi bil monoton. Presežek (`over`, `overL`) se od 29. 11. 2026 v INR možnostih ne upošteva nikjer (odločitev uporabnika; prej je šel v `fundSim(…, ETF_TER, …)`, tj. Trading212). `withCap` rezultatu doda `paid` (vplačano v INR), `dropped` (neupoštevani presežek) in `base` (isti tok vplačil brez stroškov). `runAll` vrne tudi `overInr` (skupni presežek) za opombo. Posledica: pri vložkih nad mejami imajo vrstice INR manj vplačanega denarja kot druge možnosti in niso neposredno primerljive; tabela to označi (»samo do meje INR«), stolpec »Vplačano« je po vrsticah, razdelek »Koliko pojedo stroški« pa INR izgubo računa od lastnega `base`.

**INR z nakupi na `f` mesecev** (`inrSim(dep, g, f, o, f0)`): denar se zbira v `cash`, nakup, ko se nabere `f` vplačil, ko naslednji mesec ni vplačila (npr. dosežena skupna meja) ali v mesecu 0 pri začetnem vložku; skrbnina `o.cust(v)/12` mesečno; ob koncu prodaja `o.buy(v)`, davek `inrTax(n, after + cash − paid)` (15 %, 0 % pri `Y ≥ 15`; ZDoh-2, 104.b člen), izplačilo `o.pay`.

- `OTP.buy(x) = 0,003x + max(0,0002x, 10)`, `OTP.cust(v) = max(0,000996v, 6)`, `OTP.pay(x) = min(max(0,019x, 4), 120)`.
- `ILI.buy(x) = max(0,003x, 1) + max(0,0005x, 9) + 6`, `ILI.cust(v) = max(8,40, 0,00054v) + 0,0001v` (0,0045 % povprečne mesečne vrednosti tujih FI = 0,054 % letno, najmanj 8,40 €, + ležarina tujega skrbnika ~0,01 %), `ILI.pay(x) = x > 50.000 ? 8,50 : 1,20`. Vir: Ilirika, cenik za INR (5. 3. 2026), točke 2.2, 2.3, 3.1, 4.2, 8.2.1.

**Interactive Brokers** (`ibkr(dep, g, f, f0, fee)`, `freqIb`): oba cenika, `ibFix(x) = max(0,0005x, 3)` in `ibTier(x) = min(max(0,0005x, 1,25), 29) + min(max(0,000072x, 0,90), 72) + 0,02 + min(0,000008x, 4) + 0,01`. `freqIb` izbere cenik in razmik z najvišjim neto; rezultat ima `plan`. Provizija ob prodaji `fee(tot)`, davek `capTax`.

**Ilirika Modro** (`modro(dep, g)`): letni strošek `0,006·1,22 + ETF_TER` (0,60 % + DDV po ceniku za INR, točka 7.2; prej 1,25 % + DDV iz oglasov 2025), vsako vplačilo in končna prodaja −0,12 %, mesečno `ILI.cust(v)/12`, davek kot INR, izplačilo `ILI.pay`, skozi `withCap`; samo pri `c ≥ 50`.

**Najboljši razmik** (`freqInr`, `freqIb`, `best`): simulacija za `FREQS = [1, 2, 3, 4, 6, 12]`; razlike pod 0,01 % neto zneska štejejo kot izenačenje in izbere se pogostejši nakup (graf razmikov je zato monoton). Izgubljen donos med čakanjem je v simulaciji vedno vključen (`cash` ne raste); tabela provizij ga prikaže kot `Σ_{k=0}^{f−1} c·((1+r)^k − 1)`.

**Združitev** (`runAll(c, Y, g, L, om)`): `base` (brez stroškov, samo `.value`), `t212`, `infond`, `modro` (ali `null`), `otp`, `ili`, `ibkr` (`.best`, `.all`), `paid`, `overInr`.

**Prikaz:** `compute()` → `rows`; `renderText()` uporablja rezultate iz `runAll` (z začetnim vložkom) tudi za razmike in opombe; `draw2()` / `data2()` (40 zneskov 25–1.000 €, brez začetnega vložka, predpomnjeno po `Y|g|om`). Za Trading212, Sava Infond in Ilirika Modro (zunaj modela) `aggDep(dep, f)` zbere vplačila f mesecev (denar ne raste) in jih kupi naenkrat; `freqPlain` izbere najboljši razmik z istim pravilom izenačenja (`best`). Pri Sava Infond velja za f > 1 lestvica enkratnih vplačil (`infondFee(x, v, true)`), pri Modro samo `c ≥ 50`.

**Opozorilo pod rumenim poljem** (`inrWarn`, od 29. 11. 2026): presežek nad mejami INR (`overInr > 0`): koliko je izračunano do meje in koliko ni upoštevano. **Opombe pod grafom** (`notes`): `L > 0` (stopnja Infond po lestvici); `Y < 15`; `c < 50`; `c > 1.000`; zelo nizek donos (`g ≤ 3,5 %`); donos nad dolgoročnim povprečjem (`g > 10 %`).

**Referenčne vrednosti** (neto €, 20 let, 8 %, model po drugi reviziji 29. 11. 2026; v oklepaju najboljši razmik v mesecih). Iste vrednosti preverja `tests/model.test.js`.

| Mesečno | Začetni | Odprtje | Brez stroškov | Trading212 | Sava Infond | Ilirika Modro | OTP INR | Ilirika INR | IBKR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 100 € | 0 € | jan | 57.266 | 54.327 | 40.935 | 51.651 | 53.921 (6) | 53.689 (6) | 53.540 (3, stopnjevani) |
| 100 € | 10.000 € | jan | 103.876 | 100.507 | 69.401 | 91.469 | 98.937 (6) | 99.076 (6) | 99.693 (3, stopnjevani) |
| 400 € | 25.000 € | jan | 345.588 | 332.760 | 235.562 | 268.105* | 289.525 (3)* | 290.145 (3)* | 331.459 (1, stopnjevani) |
| 475 € | 0 € | jan | 272.014 | 258.055 | 194.643 | 218.461* | 232.422 (3)* | 232.528 (3)* | 256.818 (1, stopnjevani) |
| 2.000 € | 20.000 € | dec | 1.238.539 | 1.178.909 | 881.164 | 293.548* | 317.503 (3)* | 318.208 (3)* | 1.177.562 (1, stopnjevani) |

\* Samo vplačila do mej INR (111.200 €, 100.700 € oziroma 119.583 €); presežek ni vključen (od 29. 11. 2026). Prej, s presežkom na Trading212: 312.602 / 334.023 / 334.642; 247.030 / 260.991 / 261.097; 1.155.657 / 1.179.612 / 1.180.317.

Prejšnje referenčne vrednosti (do 28. 11. 2026, pred popravki) so bile npr. za 100 €/0 €: 54.221 / 40.845 / 47.749 / 53.921 / 54.228 / 53.339.

**Testi:** `node --test tests/model.test.js` (Node.js 18+). Pokrivajo zaprto formulo obrestnega obrestovanja, ničelni donos, davčne prehode pri 5, 10 in 15 letih, normirane stroške (primer FURS), pobot izgub, INR pri odprtju januarja, julija in decembra, ponastavitev letne meje, mejo 150.000 €, monotonost grafa razmikov, odprtje sredi leta in oktobra, ohranitev vsote pri prenosu presežka, neodvisno simulacijo nakupov OTP, pravilo izenačenja, cenike (Ilirika, OTP, IBKR), izgubljen donos med čakanjem, referenčne vrednosti, mesečni vložek 0 € in robne primere.

## 5. Finančna in davčna logika

Stran upošteva dva davčna režima: navaden trgovalni račun z lestvico po letih imetništva in INR s 15 % davkom ob izplačilu oziroma brez davka po 15 letih. Vsa pravila so bila preverjena v primarnih virih 28. 11. 2026.

**Navaden račun (Trading212, IBKR, Sava Infond)**

| Pravilo | Vir | V kodi |
| --- | --- | --- |
| 25 %; po dopolnjenih 5 letih 20 %; po dopolnjenih 10 letih 15 % | ZDoh-2, 132. člen | `capRate`: `h ≥ 5`, `h ≥ 10` |
| Po 15 letih imetništva oproščeno; izguba takega kapitala ne zmanjšuje osnove | ZDoh-2, 96. člen (1. in 3. odstavek) | `h ≥ 15` → 0, lot izpuščen |
| Osnova = razlika, pri pozitivni razliki zmanjšana za normirane stroške (1 % nabavne + 1 % odsvojitvene vrednosti), največ do razlike | ZDoh-2, 97. člen (1. odstavek); FURS, primer 35,60 € | `capTax` |
| Izguba zmanjša dobiček istega leta; osnova se sorazmerno razdeli po obdobjih imetništva | ZDoh-2, 97. člen (2. in 4. odstavek) | `capTax` |
| Zaloge po metodi FIFO | ZDoh-2, 103. člen | ni potrebno (prodaja vsega naenkrat) |
| Napoved Doh-KDVP do 28. februarja za preteklo leto | eDavki, navodilo; ZDavP-2, 326. člen | samo besedilo |
| Davek na dividende | – | ni modeliran (akumulacijski ETF-ji) |

**INR (OTP INR, Ilirika INR, Ilirika Modro)**

| Pravilo | Vir | V modelu |
| --- | --- | --- |
| V koledarskem letu odprtja do 20.000 €, nato do 5.000 € na koledarsko leto (osnovni podračun) | ZINR, 5. člen (1); MF, dodatna pojasnila 14. 5. 2026 | da, `inrSplit` z mesecem odprtja |
| Dodatnih 5.000 € na leto (od leta po odprtju) samo za slovenske izdajatelje | ZINR, 5. člen (2) | ne (ETF-ji niso slovenski) |
| Skupaj največ 150.000 € vplačil | ZINR, 5. člen (3) | da, `INR_LIFE` |
| 15 % od izplačanega donosa; donos = vrednost na INR − vplačila na dan izplačila; izplačilo nad donosom je vračilo vplačil (ni obdavčeno) | ZDoh-2, 104.a in 104.c člen; FURS | da, `inrTax`, vendar samo za eno končno izplačilo celotnega računa (delna in vmesna izplačila niso modelirana) |
| Prvo izplačilo po najmanj 15 letih od odprtja brez davka, če prej ni bilo izplačil; prav tako izplačilo najmanj 15 let po prejšnjem | ZDoh-2, 104.b člen | prvo da (`Y ≥ 15`), naslednja samo v besedilu |
| En INR na osebo; prenos k drugemu ponudniku ni izplačilo | gov.si; ZDoh-2 | samo besedilo |
| ETF mora kotirati na organiziranem trgu ali MTF v EU, EGP ali OECD in po naložbeni politiki vlagati samo v izdajatelje s sedežem v EU, EGP ali OECD; ponudnik presodi, katere ETF-je ponuja (novela predvideva presojo ob vsaki pridobitvi po dejanski sestavi) | ZINR, 7. člen (1., 2. odst.); predlog ZINR-A | vpliva na izbor ETF-jev |
| Predlog novele ZINR-A: 40.000 € / 20.000 € / 300.000 €, ukinitev posebnega podračuna. Status 28. 11. 2026: javna obravnava 19. 10.–2. 11. 2026, vlada sprejela predlog 26. 11. 2026 (nujni postopek), DZ ni sprejel, ni objave v UL, ne velja | MF, RTV SLO | ne |

**ETF-ji**

- V modelu so vsi ETF-ji akumulacijski, zato ni dividend in ne provizij za dividende (OTP 0,95 %, najmanj 2 €, največ 29 € po izvlečku cenika).
- Košarica: State Street SPDR S&P 500 UCITS ETF (Acc) (SPYL, IE000XZSV718, Irska, TER 0,03 %) 70 %, Amundi Core STOXX Europe 600 UCITS ETF Acc (LYP6, LU0908500753, Luksemburg, TER 0,07 %) 20 %, Amundi Core MSCI Japan UCITS ETF Acc (LCUJ, LU1781541252, Luksemburg, TER 0,12 %) 10 %.
- Košarica pokrije okoli 82 % FTSE All-World (ZDA 62,7 %, Evropa okoli 13,7 %, Japonska 5,9 %; factsheet 30. 10. 2026). Manjkajo Kanada, Koreja, Avstralija, drugi razviti trgi (okoli 8 %) in trgi v razvoju (9,6 %). Razmerje 70/20/10 ni tržno uteženo (tržno bi bilo okoli 76/17/7).

**Vzajemni skladi Sava Infond**

- Objavljeni donosi skladov so že po tekočih stroških, ne vključujejo pa vstopnih stroškov.
- Vstopni stroški se obračunajo od vrednosti kupljenih enot (KID Infond ZDA: 244 € pri 10.000 € in 2,5 %), zato je od 100 € pri 1,5 % naloženih 98,52 €.
- V modelu: TER 2,5 %, varčevalni načrt 1,5 %, enkratna vplačila po lestvici (do 4.000 € 3 %, 4.000–20.000 € 2,5 %, 20.000–40.000 € 2 %, 40.000–100.000 € 1,5 %, 100.000–200.000 € 1 %, 200.000–400.000 € 0,5 %, nad 0,25 %), nad 100.000 € sredstev lestvica po sredstvih; izstopnih stroškov ni.

**Metoda 15-letnih donosov (razdelek `donosi`)**

- Obdobje 1. 1. 2011 – 31. 12. 2025, v evrih, nominalno, po TER, z reinvestiranimi dividendami.
- ETF-ji: »Annualisiert (per 31.12.2025), 15 Jahre« s fynup.at (podatki FWW). 28. 11. 2026 ponovno preverjena: iShares Core S&P 500 14,63 %, Invesco Technology 21,02 %.
- Sava Infond: (∏(1 + R_leto))^(1/15) − 1 iz sprememb VEP po koledarskih letih.
- Pravila izbora: le skladi s celimi 15 leti zgodovine, en ETF na indeks, brez vzvoda; INR seznam = OTP seznam.
- Primerljivost parov je približna (aktivni skladi odstopajo od indeksa; Infond Globalni uravnoteženi je mešani sklad).

## 6. Ponudniki in stroški

Preverjeno 28. 11. 2026, ceniki OTP in Ilirike ter OTP seznam instrumentov za INR ponovno 29. 11. 2026. Stolpec »V kodi« pove, ali in kako je postavka v modelu. »Nepreverjeno« pomeni, da podatka ni bilo mogoče potrditi v primarnem viru.

| Ponudnik | Postavka | Vrednost | V kodi | Vir |
| --- | --- | --- | --- | --- |
| Trading212 | Provizija, skrbnina | 0 € | da | [Trading212, Terms and fees](https://www.trading212.com/terms/invest) |
| Trading212 | Menjava valute | 0,15 % | ne (ETF-ji v EUR) | isti |
| Trading212 | Plačilo s kartico nad 2.000 (kumulativno) | 0,7 % | ne | isti |
| IBKR (Irska) | Nemčija, fiksni, SmartRouting | 0,05 %, najmanj 3 € | da, `ibFix` | [IBKR](https://www.interactivebrokers.ie/en/pricing/commissions-stocks-europe.php) |
| IBKR | Nemčija, stopnjevani | 0,05 %, 1,25–29 € + tretje osebe | da, `ibTier` | isti |
| IBKR | Xetra borza (ETF, standardna naročila) | 0,0072 %, 0,90–72 € | da, `ibTier` (retail tarifa nepreverjena) | [IBKR Xetra](https://www.interactivebrokers.ie/en/accounts/fees/IBIS-StkFees.php) |
| IBKR | Kliring, regulator | 0,02 € + 0,0008 % (največ 4 €), 0,01 € | da, `ibTier` | isti |
| IBKR | Skrbnina | 0 € | da | |
| OTP INR | Posredniška provizija (spletno) | 0,3 %, brez minimuma | da, `OTP.buy` | [OTP izvleček cenika 21. 9. 2026](https://www.otpbanka.si/downloadfile.ashx?fileid=341243) (preverjeno 29. 11. 2026) |
| OTP INR | Posredniška provizija (spletno), paket Premium ali Private Banking | 0,20 %, brez minimuma | ne (izračun uporablja 0,30 %) | izvleček in celoten cenik 21. 9. 2026 (preverjeno 29. 11. 2026) |
| OTP INR | Tuji partner Baader, Gettex | 3,00 € na transakcijo (na OTP seznamu za INR je na Gettexu samo SPYL; LYP6 in LCUJ samo Xetra) | ne (izračun uporablja Xetro) | celoten cenik 21. 9. 2026, točka 2.2; [OTP seznam instrumentov za INR](https://www.otpbanka.si/downloadfile.ashx?fileid=339595) (oba preverjena 29. 11. 2026) |
| OTP INR | Prenos tujih vrednostnih papirjev | 20,00 € + strošek skrbniške banke (splošna postavka; posebne postavke za prenos INR ni) | ne | celoten cenik 21. 9. 2026 |
| OTP INR | Tuji izvršilni partner (Baader, Xetra) | 0,02 %, najmanj 10 € (poravnava vključena v minimum) | da, `OTP.buy` | [OTP celoten cenik 21. 9. 2026](https://www.otpbanka.si/downloadfile.ashx?fileid=333212), točka 2.2 b |
| OTP INR | Skrbnina tujih VP | 0,0996 % na leto, skupaj najmanj 6 € | da, `OTP.cust` | izvleček cenika |
| OTP INR | Vodenje INR | brez nadomestila | da (0) | izvleček cenika |
| OTP INR | Domači VP pri KDD | 12 € + 0,0276 % | ne (ni domačih VP) | izvleček cenika |
| OTP INR | Izplačilo | 1,9 %, 4–120 € | da, `OTP.pay` (vpliv največ 120 € v celotnem obdobju) | Postavka je bila v prejšnjem izvlečku cenika (razdelek 7.1 »Nadomestilo za obdelavo izplačila povezanega z INR«: 1,90 %, najmanj 4 €, največ 120 €; za izplačilo na zahtevo imetnika, ob mirovanju INR in dediču). V veljavnem izvlečku (razdelki 1–5) in celotnem ceniku od 21. 9. 2026 je ni. Sekundarno: FinPortal.si, Obrestuj.si. Preverjeno 29. 11. 2026 |
| OTP INR | Popust 2026 | 50 % na posredniško provizijo | ne (začasen) | izvleček cenika |
| Ilirika INR | Obračun nadomestil | na posamezno naročilo; več transakcij z istim instrumentom v istem dnevu ima eno poravnavo; najmanjša posredniška provizija se računa na vse transakcije v dnevu | model: en nakup = eno naročilo | cenik za INR 5. 3. 2026, točki 3 in 4 (preverjeno 29. 11. 2026) |
| Ilirika INR | Prenos k novemu ponudniku INR | brez nadomestila Ilirike (prenos FI in nakazilo denarja); neposredni stroški po Prilogi 1 niso preverjeni | ne | cenik za INR, točki 5.1.2 in 8.2.1 |
| Ilirika INR | Posredniška provizija (spletno) | 0,3 %, najmanj 1 € | da, `ILI.buy` | [Ilirika, cenik za INR 5. 3. 2026](https://www.ilirika.si/Data/Documents/CENIK%20STORITEV%20ILIRIKE%20D.D.%20LJUBLJANA%20-%20INR.pdf), točka 3.1 |
| Ilirika INR | Tuji izvršilni partner | najmanj 9 € (0,05 % po FinPortal, nepreverjeno) | da, `ILI.buy` | isti |
| Ilirika INR | Poravnava na tujih trgih | 6 € na posel | da, `ILI.buy` | cenik za INR, točka 4.2 |
| Ilirika INR | Vzdrževanje stanj tujih FI | 0,0045 % povprečne mesečne vrednosti (≈ 0,054 % letno), najmanj 8,40 € na leto (0,0096 % velja za domače VP v KDD) | da, `ILI.cust` | cenik za INR, točki 2.2, 2.3 |
| Ilirika INR | Ležarina tujega skrbnika | okoli 0,01 % (0,50 € pri 5.000 €) | da, `ILI.cust` | isti |
| Ilirika INR | KDD | pri samo tujih VP se ne zaračuna | ne | isti |
| Ilirika INR | Nakazilo (izplačilo) | 1,20 € do 50.000 €, nad tem 8,50 €; vodenje INR brezplačno | da, `ILI.pay` | cenik za INR, točki 1 in 8.2.1 |
| Ilirika | Ilirika Global UCITS ETF (WORLD, SI0027400025) | upravljavska provizija 0,60 %, kotira od 28. 7. 2026 | ne | Ilirika, Ljubljanska borza |
| Ilirika | Modro varčevanje (v INR) | 0,60 % + DDV na leto, 0,12 % na transakcijo, vzdrževanje stanj po točki 2, najmanj 50 € na mesec | da, `modro()` (TER naložb nepreverjen) | cenik za INR, točka 7.2 |
| Sava Infond | Tekoči stroški 2025 | ZDA 2,52 %, Globalni delniški okoli 2,4–2,5 % | da, poenostavljeno 2,5 % | [infond.si](https://www.infond.si/infond-zda?tab=6) |
| Sava Infond | Vstopni stroški | lestvica 3 % do 0,25 %; varčevalni načrt 25–1.000 € polovični (1,5 %) | da, `infondFee` | isti, KID |
| Sava Infond | Izstopni stroški | 0 % | da | isti |

**ETF-ji v izračunu**

| ETF | ISIN | Domicil | Indeks | Delež | TER | Vir |
| --- | --- | --- | --- | --- | --- | --- |
| SPYL | IE000XZSV718 | Irska | S&P 500 | 70 % | 0,03 % | State Street factsheet 31. 10. 2026 |
| LYP6 | LU0908500753 | Luksemburg | STOXX Europe 600 | 20 % | 0,07 % | Amundi factsheet 31. 10. 2026, justETF |
| LCUJ | LU1781541252 | Luksemburg | MSCI Japan | 10 % | 0,12 % | indexfonds.eu 20. 11. 2026 |

Razpoložljivost teh treh ETF-jev na Trading212 ni bila preverjena; na OTP seznamu za INR so.

## 7. Oblikovne odločitve

Stran je oblikovana kot finančno poročilo: najprej ime strani in kratka razlaga, takoj pod njo delujoč kalkulator z velikim grafom, nato tabele. Na začetku `<style>` je komentar z zasnovo (VOICE, IDEA, PICTURE, COLOUR, TYPE, LAYOUT).

**Barve** (CSS spremenljivke v `:root`; od 30. 11. 2026 se uporablja samo stolpec »Temna«, `--grid` je #2c353f; stolpec »Svetla« je za morebitno vrnitev svetle teme):

| Spremenljivka | Svetla | Temna | Uporaba |
| --- | --- | --- | --- |
| `--bg` | #ffffff | #101418 | ozadje |
| `--ink` | #101418 | #eef1f4 | besedilo |
| `--mute` | #57626d | #a1abb5 | drugotno besedilo |
| `--slab` | #ffd84a | #ffd84a | rumeno polje z glavno številko (besedilo `--slabink` #101418) |
| `--s1` | #257de0 | #338ced | Trading212 |
| `--s2` | #f47230 | #e76624 | Sava Infond |
| `--s3` | #00b894 | #00a888 | Ilirika Modro |
| `--s4` | #f2a600 | #d28e05 | OTP INR |
| `--s5` | #ee7fac | #e24d8b | Ilirika INR |
| `--s6` | #008a17 | #0aac23 | IBKR |

- Barva vedno pripada ponudniku, tudi v razdelku z donosi (zelena IBKR in Trading212, rumena INR, oranžna Sava Infond).
- Paleta je bila preverjena z validatorjem za razlikovanje pri barvni slepoti. Rumena in roza imata na beli podlagi nizek kontrast, zato imajo črte oznake z imeni na koncu, obstajata pa tudi legenda in tabela.
- Ostale spremenljivke: `--rule`, `--panel`, `--grid`, `--axis`, `--link`, `--hi` (svetlo rumeno ozadje najboljše vrstice).

**Tipografija:** Manrope (Google Fonts), naslov `h1` 30–48 px (`clamp`), `h2` 24–32 px, besedilo 16 px, najmanj 13 px. Številke s pikami za tisočice (lastna funkcija `grp`, ker `sl-SI` pri štirimestnih številkah pike ne doda) in z nedeljivim presledkom pred € in %.

**Uporabniška izkušnja:**

- Kalkulator se odpre v delujočem stanju (100 €, 0 €, 20 let, 8 %) in si zapomni zadnje vnose (`localStorage`).
- Hitri gumbi za zneske, gumb za ponastavitev, rumeno polje z `aria-live`, vidni fokus (`:focus-visible`), cilji za dotik okoli 44 px.
- Graf ima navpično črto in okence z vrednostmi ob premiku miške ali dotiku (`pointermove`, `pointerdown`).
- Podrobna tabela z ISIN oznakami je zložena v `<details>`.

**Odzivnost:**

| Širina | Sprememba |
| --- | --- |
| pod 900 px | kalkulator v enem stolpcu, graf nad vnosi, lepljiva temna vrstica `#sbar` z rezultatom; razdelki `.split` v enem stolpcu |
| pod 600 px | tabele z razredom `.stack` (tudi `#feeT`) se prikažejo kot kartice (oznaka stolpca iz `data-l`); grafi nižji (320 px) |
| pod 560 px (graf `ch1`) | brez oznak na koncu črt, manj oznak na osi |
| pod 520 px (graf `ch2`) | krajše oznake, manj oznak na osi |

Preverjeno z zaslonskimi posnetki v brskalniku Chrome brez glave pri 1280 px in 390 px (od 30. 11. 2026 samo temna tema, tudi ko ima sistem svetlo): brez napak v konzoli in brez vodoravnega drsenja strani.

## 8. Doslej sprejete odločitve

Vse odločitve so bile sprejete 28. 11. 2026 v pogovoru med avtorjem in Claudom; tiste z oznako »uporabnik« je izrecno zahteval avtor.

| # | Odločitev | Razlog |
| --- | --- | --- |
| 1 | Ena samostojna datoteka HTML brez knjižnic | Enostavno gostovanje kot Claude artefakt in na GitHub Pages z ročnim nalaganjem |
| 2 | Vsem možnostim isti donos trga, privzeto 8 % | Primerjava izolira učinek stroškov in davkov; 8 % je bolj previdno od zadnjih 10 let |
| 3 | Pri Trading212, IBKR, OTP INR in Ilirika INR isti trije ETF-ji (uporabnik) | Poštena primerjava ponudnikov; ETF-ji so na OTP seznamu za INR |
| 4 | Košarica SPYL 70 %, LYP6 20 %, LCUJ 10 % | ETF-ji za cel svet v INR niso dovoljeni; trije ETF-ji pokrijejo okoli 82 % indeksa FTSE All-World |
| 5 | Dodan Interactive Brokers (uporabnik) | Širša izbira; fiksni cenik 0,05 %, najmanj 3 € |
| 6 | Ilirika Global odstranjen iz glavne primerjave in nadomeščen z istimi ETF-ji (uporabnik) | Enaki ETF-ji pri vseh ponudnikih; Ilirika Global ostane le kot omemba |
| 7 | Razmik nakupov se izbere s simulacijo med 1, 2, 3, 4, 6 in 12 meseci | Najboljši razmik je odvisen od vložka in fiksne provizije; prikaz, da se pri višjem vložku splača pogosteje kupovati (uporabnik) |
| 8 | Presežek nad mejo INR se v INR možnostih ne upošteva (29. 11. 2026, uporabnik; prej je šel na Trading212) | Vrstica INR pokaže samo tisto, kar INR zakonsko sprejme; opomba in oznaka »samo do meje INR« opozorita, da vrstice niso neposredno primerljive |
| 9 | Odstranjena primerjava paketov OTP Komplet in Premium (uporabnik) | Ni pomembna za namen strani |
| 10 | Dodan začetni vložek (uporabnik) | Upošteva enkratno večjo naložbo na začetku |
| 11 | Dodani 15-letni donosi treh skupin (uporabnik): 2011–2025, en ETF na indeks, brez vzvoda | Primerljivost: enako obdobje, valuta in metoda; leto 2026 še ni končano |
| 12 | Ob tabeli 10-letnih donosov pojasnilo, da so to ETF-ji iz INR, drugi ETF-ji pa so pri Trading212 in IBKR (uporabnik) | Bralec ne sme misliti, da so to vsi ETF-ji |
| 13 | Osebni podatki avtorja (njegovi skladi in zneski) niso na strani (uporabnik) | Vprašanje o preklopu iz Sava Infond je bilo izrecno izločeno iz povzetka |
| 14 | Javna različica: brez povezave na zasebni artefakt, z opombo o umetni inteligenci in opozorilom »Stran ni finančni nasvet« | Javni bralci nimajo dostopa do Clauda; enako kot pri projektu Ortopedski utrip |
| 15 | Objava prek GitHub Pages z ročnim nalaganjem `index.html` (uporabnik) | V Claude Chatu ni bil povezan GitHub; repozitorij `abc-vlaganja` |
| 16 | Začetnikom prijazen jezik: slovar pojmov, razlage pod grafi, sklepi v naslovih | Ciljni bralec je začetnik (uporabnik) |
| 17 | Pregled 28. 11. 2026 (uporabnik): popravki davkov, INR po koledarskem letu, cenikov, inflacija, viri z datumi | Strokovna pravilnost in preglednost |
| 18 | 98,52 € pri Sava Infond ostane (uporabnik je predlagal 98,50 €) | KID Infond potrjuje obračun od vrednosti enot |
| 19 | Razvoj v veji `claude/abc-vlaganja-review-s1uslb`, združitev v `main` po pregledu | Varnejše objave |

## 9. Znane težave in razlike z GitHubom

**Stanje repozitorija:** od 28. 11. 2026 se razvija v veji `claude/abc-vlaganja-review-s1uslb`; v `main` pride šele po pregledu in združitvi. Claude artefakt ni več usklajen z GitHub različico (pregled 28. 11. 2026 je spremenil model in vsebino).

**Pregled in popravki 28. 11. 2026 (implementirano):**

| # | Kaj je bilo napačno | Popravek | Vir |
| --- | --- | --- | --- |
| P1 | Pri natanko 5 in 10 letih imetništva je model uporabil 25 % oziroma 20 % namesto 20 % oziroma 15 % | `capRate`: `h ≥ 5`, `h ≥ 10` | ZDoh-2, 132. člen (»po dopolnjenih«) |
| P2 | Normirani stroški (1 % + 1 %) niso bili upoštevani; izgube niso zmanjšale dobička | `capTax` | ZDoh-2, 97. člen; FURS primer |
| P3 | Prvo leto INR je bilo prvih 12 mesecev, ne koledarsko leto odprtja; letna meja enakomerno 416,67 € | `inrSplit` po koledarskih letih, vnos »Mesec odprtja INR« | ZINR, 5. člen; MF pojasnila |
| P4 | Ni bilo omejitve 150.000 € | `INR_LIFE` | ZINR, 5. člen |
| P5 | Ilirika INR: manjkala poravnava 6 € na nakup; zaračunan KDD 4,80 €, ki se pri samo tujih VP ne zaračuna; manjkala ležarina tujega skrbnika | `ILI` | Ilirika, tipski primeri stroškov (cenik 5. 3. 2026) |
| P6 | IBKR samo fiksni cenik | Fiksni in stopnjevani, izbere cenejšega | IBKR Irska |
| P7 | Sava Infond: začetni vložek vedno 3 %, ni lestvice | Lestvica enkratnih vplačil in pravilo nad 100.000 € | infond.si |
| P8 | Tabela provizij je IBKR računala na znesek, omejen z mejo INR | IBKR na `c × f` | – |
| P9 | Razmiki in opomba v razdelku »Pogostost« niso upoštevali začetnega vložka; podvojeni izračuni | Uporaba rezultatov `runAll` | – |
| P10 | Ni bilo inflacije | Vnos inflacije, stolpec »V današnjih evrih« | ECB cilj 2 % |
| P11 | Trditev, da trije ETF-ji »pokrijejo razviti svet« | Tabela regij proti FTSE All-World | FTSE Russell factsheet 30. 10. 2026 |
| P12 | Ilirika Global »TER 1,29 %, okoli 6.000 € manj« brez vira | Nadomeščeno s preverjenimi podatki o skladu WORLD (od 28. 7. 2026, upravljavska provizija 0,60 %) | Ilirika, Ljubljanska borza |
| P13 | Viri brez datumov, nekateri podatki brez vira | Tabela virov z datumom, oznake »nepreverjeno« | – |
| P14 | Statični začetni znesek 13.383 € | Polje se napolni iz izračuna | – |
| P16 | Donos trga samo do 11 %, obdobje do 35 let | Donos 0–25 % z označenim zgodovinskim pasom 7–10 % in opozorilom nad 10 %; obdobje do 50 let; številke nad milijardo (»mrd«) in manjša pisava dolgih zneskov v rumenem polju (29. 11. 2026) | MSCI, Damodaran |
| P17 | »Davek na vplačila zadnjih 15 let« (napačno: davek je od dobička) | Besedila: davek od dobička vsakega nakupa, normirani stroški, FIFO, stopnje po letih (29. 11. 2026) | ZDoh-2, 96., 97., 103., 132. člen |
| P18 | Ilirika: vzdrževanje stanj 0,0096 % (to je stopnja za domače VP); izplačilo vedno 1,20 € | 0,054 % letno za tuje FI, najmanj 8,40 €; nakazilo nad 50.000 € 8,50 € | Ilirika, cenik za INR 5. 3. 2026 |
| P19 | Ilirika Modro: 1,25 % + DDV, brez skrbnine in prodajnih stroškov | 0,60 % + DDV, skrbnina, 0,12 % ob prodaji, nakazilo | Ilirika, cenik za INR 5. 3. 2026, točka 7.2 |
| P20 | »Več kot četrtino« pri skladih: TER sam poje 24,8 %, skupaj s stroški in davkom 28,5 % | Natančnejše besedilo z razčlenitvijo | izračun modela |
| P21 | IBKR stopnjevani »okoli 2,20 €« | Točni zneski po velikosti nakupa, prelom okoli 4.000 € | IBKR |
| P22 | »Trgi v razvoju v INR niso dovoljeni«, VWCE »zaradi trgov v razvoju« | Natančno pravilo iz ZINR 7. člena (sedež izdajateljev, kotacija, seznam ponudnika) | ZINR |
| P23 | Tabela 10-letnih donosov (extraETF, do 11/2026, padec 5 let) nepreverljiva | Nadomeščena s fynup (2016–2025, leto 2022) z ISIN | fynup.at |
| P24 | Pari »Isti trg« brez ISIN; status novele nejasen | ISIN dodani; status po korakih | fynup, MF |
| P15 | Graf »Najboljši razmik« je pri INR nad 417 € skakal med 2 in 3 meseci (polna vplačila do meje, nato nič; denar je čakal na nakup do naslednjega termina; izenačenja) | Enakomerna razporeditev vplačil v letu, takojšnji nakup, ko vplačil ni več, toleranca 0,01 % (29. 11. 2026) | – |
| P25 | Presežek nad mejami INR je bil v vrsticah INR vložen na Trading212, zato vrstica INR ni kazala samo INR | Vrstice INR upoštevajo samo vplačila do mej; vplačano, stroški in opomba po vrsticah (29. 11. 2026, na željo uporabnika) | ZINR, 5. člen |
| P26 | Razdelek »Trije ETF-ji, ki so v izračunu pri vseh ponudnikih« (tabela ETF-jev, regije proti FTSE All-World, alternative) in tabela »Donosi širokih indeksov v zadnjih 10 letih« sta podvajala vsebino zgoraj | Odstranjeno; razdelek `etf` se zdaj imenuje »Pravila INR«, pravilo ZINR 7. člena je ena od točk; iz tabele virov odstranjeni uteži FTSE All-World in 10-letni donosi (29. 11. 2026, uporabnik) | – |
| P27 | Graf »Najboljši razmik med nakupi« je kazal samo OTP INR, Ilirika INR in IBKR | Dodani Trading212, Sava Infond in Ilirika Modro (simulacija z zbiranjem vplačil; pri vseh je najboljši nakup vsak mesec); večji zgornji rob grafa, zadnja oznaka osi na telefonu ni več odrezana (29. 11. 2026, uporabnik) | – |
| P28 | OTP izplačilo 1,9 % označeno samo kot podatek iz primerjalnikov; ni bilo omenjeno OTP Premium 0,20 % ne Gettex; model brez pojasnila, da je en nakup eno naročilo; neenotno besedilo o enem končnem izplačilu; datumi preverjanja | Besedila in viri usklajeni (izplačilo iz prejšnjega izvlečka, Premium, Gettex, Ilirika »na posamezno naročilo« in prenos, predpostavka o enem naročilu, enotno besedilo o enem izplačilu, datumi in »zadnji poskus« pri nepreverjenih podatkih); primer vpliva treh naročil v predpostavkah (100 € na mesec: OTP −1.485 €, Ilirika −1.712 €; 417 € na mesec: −3.043 € in −3.569 €; 20 let, 8 %, razmik ponovno izbran); pod tabelo rezultatov povezava »Predpostavke izračuna« (`#predpostavke-izracuna`); vsebina celic tabele virov ovita v `<span>`, da se na telefonu besedilo s povezavami ne razbije v stolpce; model nespremenjen (29. 11. 2026, tretji pregled) | OTP cenik in izvleček 21. 9. 2026, OTP seznam za INR, Ilirika cenik za INR 5. 3. 2026 |
| P29 | Na računalniku s svetlo temo se graf kalkulatorja na beli podlagi ni videl dobro | Stran je zdaj vedno v temni temi (barve brez `light-dark()`), mreža grafa nekoliko svetlejša (`--grid` #2c353f) (30. 11. 2026, uporabnik) | – |
| P30 | Mesečni vložek najmanj 25 €; donos do 25 % (nerealno) | Mesečni vložek 0–5.000 € (pri 0 €: »enkrat na začetku«, tabela provizij »–«, sporočilo, če sta oba vložka 0 €, graf brez deljenja z 0); donos 0–15 %, pas 7–10 % na drsniku premaknjen; shramba sprejme `c ≥ 0` in `g ≤ 15`; nov test za 0 € (30. 11. 2026, uporabnik) | – |

**Preverjeno in ohranjeno (tudi 29. 11. 2026):** vseh 24 ETF-jev s fynup in 11 skladov Sava Infond (CAGR preračunan iz letnih sprememb VEP) se ujema na dve decimalki; OTP tuji partner v celotnem ceniku; IBKR fiksni/stopnjevani; davčna pravila. 98,52 € pri 100 € in 1,5 % vstopnih stroških je pravilno (KID Infond ZDA: 244 € pri 10.000 € in 2,5 %, torej provizija od vrednosti enot). OTP cenik (izvleček 21. 9. 2026). TER treh ETF-jev. 15-letna donosa iShares Core S&P 500 (14,63 %) in Invesco Technology (21,02 %) na fynup.at.

**Odprte težave in nepreverjeni podatki:**

| # | Področje | Težava | Posledica |
| --- | --- | --- | --- |
| 1 | Podatki Ilirika | Cenik navaja »0,0045 % povprečne mesečne vrednosti« (razlaga: mesečno, ≈ 0,054 % letno); 0,05 % tujega partnerja in odstotek ležarine tujega skrbnika (Priloga 1) nista potrjena | Možna manjša napaka |
| 2 | Podatki OTP | Izplačilo 1,9 % (4–120 €) je bilo v prejšnjem izvlečku cenika (7.1), v veljavnem izvlečku in celotnem ceniku od 21. 9. 2026 ga ni (preverjeno 29. 11. 2026); izračun ga zaenkrat upošteva, vpliv največ 120 €; ali se fiksni del 12 € (domači VP pri KDD) zaračuna tudi brez domačih VP, ni jasno; Priloga cenika navaja tudi pristojbino Xetra 0,0036 % (min. 0,60 €), za katero ni jasno, ali velja pri Baader | Možna manjša napaka |
| 3 | IBKR stopnjevani | Uporabljena borzna tarifa Xetra za standardna naročila; za »retail« naročila je lahko nižja ali je ni | Stopnjevani cenik je morda nekoliko precenjen |
| 4 | Sava Infond | Ali se pri sredstvih nad 100.000 € 50 % popust varčevalnega načrta prišteje lestvici, ni jasno; uporabljen je nižji od obeh | Možna manjša napaka |
| 5 | Model ETF | Košarica treh ETF-jev je en ETF in en nakup je eno naročilo (ustreza nakupu samo enega ETF-ja, najbolj pod ciljnim deležem); ni celih enot. Pri OTP in Iliriki se nadomestila obračunajo na naročilo, zato kdor ob vsakem nakupu kupi vse tri, plača približno trikrat več fiksnih provizij (Ilirika, cenik za INR, točka 4) | Pri majhnih zneskih in nakupu vseh treh ETF-jev optimistično |
| 6 | Ilirika Modro | TER ETF-jev v portfelju ni preverjen (v izračunu 0,05 %); če Modro vlaga v Ilirikine ETF-je (npr. WORLD, provizija 0,60 %), so stroški višji | Rezultat za Modro je lahko previsok |
| 7 | Model splošno | Enak donos za vse; dejanski zaostanek skladov za trgom je bil 1,6–4,7 točke na leto | Razlika do skladov podcenjena |
| 8 | Model splošno | Ni nihanja, delnih dvigov, obresti na gotovino, spreada, davka na tuje dividende v skladih | Poenostavljeno |
| 9 | INR | Posebni podračun (5.000 € za slovenske naložbe) ni modeliran; predlog novele ZINR (Vlada 26. 11. 2026: 40.000 / 20.000 / 300.000 €) ni upoštevan, ker še ni sprejet | Ob sprejetju novele posodobi `INR_FIRST`, `INR_YEAR`, `INR_LIFE` |
| 10 | Podatki | Da so ETF-ji iz 10-letne tabele (npr. iShares MSCI Korea) še na OTP seznamu za INR, ni bilo ponovno preverjeno | Opomba na strani |
| 11 | Podatki | Razpoložljivost ETF-jev na Trading212 ni preverjena | Opomba na strani |
| 12 | Kalkulator | Graf `ch2` je brez začetnega vložka in za 25–1.000 € (pri mesečnem vložku 0 € oznaka stoji pri 25 €) | – |
| 13 | Koda | Drsniki brez zamika (debounce); `data2()` ob spremembi `Y`, `g` ali `om` izvede okoli 1.000 simulacij | Lahko počasno na starejših telefonih |
| 14 | Dostopnost | Grafa nimata tabelnega prikaza; okence deluje samo z miško ali dotikom | – |
| 15 | Zasebnost | Pisava z Google Fonts | Zunanji zahtevek |
| 16 | Vzdrževanje | Ceniki so zapisani v kodi; ni licence; Claude artefakt ni usklajen | Ročna letna posodobitev |
| 17 | Podatki OTP | Stroški prenosa INR z OTP k drugemu ponudniku: cenik nima posebne postavke; splošna postavka za prenos tujih vrednostnih papirjev je 20 € in strošek skrbniške banke. Ni jasno, ali velja za INR in ali se zaračuna za vsak ETF posebej | Ni v izračunu (izračun ne modelira prenosa) |

## 10. Načrt nadaljnjega razvoja

Nič od spodaj naštetega še ni implementirano (implementirano je opisano v razdelkih 2–9). Pred vsako spremembo številk preveri cenik ponudnika in posodobi vir ter datum na strani in v tabeli virov.

**Prednost 1: pravilnost in vzdrževanje**

- [x] `HANDOFF.md` in `CLAUDE.md` v repozitoriju (28. 11. 2026).
- [x] Testi modela (`tests/model.test.js`, 28. 11. 2026).
- [ ] Odloči, ali je GitHub edini vir ali se vzdržuje tudi Claude artefakt (odprto vprašanje za uporabnika).
- [x] Uradni cenik Ilirike za INR (5. 3. 2026) prebran; vzdrževanje stanj, poravnava, nakazilo in Modro popravljeni (29. 11. 2026).
- [ ] Preberi Ilirikino Prilogo 1 (tuji partner, ležarina tujega skrbnika).
- [x] OTP tuji partner potrjen v celotnem ceniku (29. 11. 2026).
- [ ] Potrdi OTP strošek izplačila z INR (1,9 %).
- [ ] Preveri, v kaj vlaga Ilirika Modro varčevanje, in popravi `modro()`.
- [ ] Preveri razpoložljivost ETF-jev na Trading212.
- [ ] Ko bo novela ZINR sprejeta (40.000 / 20.000 / 300.000 €, ukinitev posebnega podračuna), posodobi konstante `INR_*`, besedila in vire; predvidi tudi prehodno določbo za že odprte račune.
- [ ] Po 1. 1. 2027 posodobi 15-letno obdobje na 2012–2026 in na novo preveri vse donose.
- [x] Tabela 10-letnih donosov nadomeščena s preverjenimi podatki fynup (29. 11. 2026).
- [ ] Odloči, ali naj INR vplačila sledijo celotnemu mesečnemu znesku do meje (natančneje, a graf razmikov ni monoton) ali enakomerni razporeditvi (zdaj).
- [ ] Izloči cenike in donose v en objekt z virom in datumom za vsako vrednost.
- [ ] Potrdi pri OTP, ali izplačilo z INR še stane 1,9 % (4–120 €), in ali se pri prenosu INR k drugemu ponudniku zaračuna 20 € (in za vsak ETF posebej).

**Prednost 2: nove funkcije**

- [ ] Način z zgodovinskimi mesečnimi donosi (s padci, npr. 2020 in 2022).
- [ ] Scenarij dviga pred 15 leti in delnih dvigov v INR.
- [ ] Izbira »en ETF za cel svet« (VWCE, TER 0,14 %) za Trading212 in IBKR.
- [x] Mesečni vložek 0 € (30. 11. 2026).
- [ ] Možnost Gettex za SPYL pri OTP (Baader 3,00 € na transakcijo namesto 0,02 %, najmanj 10 € na Xetri).
- [ ] Izbira »vsi trije ETF-ji ob vsakem nakupu« (tri naročila, pri OTP in Iliriki trikrat fiksne provizije).

**Prednost 3: uporabniška izkušnja in tehnika**

- [ ] Zamik (debounce) pri drsnikih.
- [ ] Dostopnost grafov: tabelni prikaz, upravljanje okenca s tipkovnico.
- [ ] Pisava Manrope lokalno.
- [ ] Povezava za deljenje z vnosi v naslovu.
- [ ] Licenca.

## Viri

- [Javna stran ABC vlaganja](https://roklavrencic.github.io/abc-vlaganja/) in [repozitorij roklavrencic/abc-vlaganja](https://github.com/roklavrencic/abc-vlaganja)
- [gov.si – zaživeli individualni naložbeni računi](https://www.gov.si/novice/2026-03-05-zaziveli-individualni-nalozbeni-racuni/)
- [gov.si – obdavčitev INR](https://www.gov.si/novice/2026-05-26-odprtih-ze-10-000-individualnih-nalozbenih-racunov-inr/)
- [OTP banka – seznam finančnih instrumentov za INR](https://www.otpbanka.si/downloadfile.ashx?fileid=339595)
- [Obrestuj.si – primerjalnik INR](https://obrestuj.si/inr-primerjalnik)
- [Ilirika – ceniki in akti](https://www.ilirika.si/ceniki-in-akti)
- [Interactive Brokers – provizije za evropske delnice in ETF-je](https://www.interactivebrokers.ie/en/pricing/commissions-stocks-europe.php)
- [Trading212 – stroški računa Invest](https://helpcentre.trading212.com/hc/en-us/articles/11471996799517-What-are-the-fees-in-the-Invest-and-ISAs)
- [Sava Infond – tečajnica in donosi skladov](https://www.infond.si/tecajnica-vzajemnih-skladov), [primer letnih donosov: Infond Tehnologija](https://www.infond.si/infond-tehnologija), [Infond ZDA – stroški](https://infond.si/infond-zda-en)
- [fynup – letni in 15-letni donosi ETF-jev (primer: Invesco Technology)](https://www.fynup.at/f/ie00b3vssl01)
- [Vanguard – FTSE All-World, razporeditev po državah](https://www.nl.vanguard/professional/product/etf/equity/9679/ftse-all-world-ucits-etf)

# ABC vlaganja – tehnični dokument za predajo projekta

Stanje: 28. 11. 2026. Izvorni dokument: Claude Docs »ABC vlaganja – tehnični dokument za predajo projekta«.

## 0. Povzetek za Claude Code

ABC vlaganja je ena sama statična spletna stran (`index.html`, HTML + CSS + JavaScript v eni datoteki, brez build koraka in brez strežnika), ki začetniku v slovenščini primerja stroške mesečnega vlaganja pri šestih načinih vlaganja v Sloveniji in pokaže 15-letne donose ETF-jev ter skladov Sava Infond. Stran je bila v celoti razvita v Claude Chatu 28. 11. 2026.

- **Javna stran:** https://roklavrencic.github.io/abc-vlaganja/ (GitHub Pages).
- **Repozitorij:** `roklavrencic/abc-vlaganja`. Uporabnik je datoteke nalagal ročno prek spletnega vmesnika GitHub (Add file → Upload files). GitHub Pages objavlja iz veje `main`, mapa `/ (root)`; to v repozitoriju preveri.
- **Obstajata dve različici iste strani:** zasebni Claude artefakt »Primerjava mesečnega vlaganja« in javna GitHub različica. Razlikujeta se le v štirih besedilnih podrobnostih (razdelek 3).
- **Vsebinska pravila projekta:** vsak finančni podatek mora imeti vir in datum; besedilo je za začetnike; stran mora jasno povedati, da ni finančni nasvet in da jo je pripravila umetna inteligenca; številk ne spreminjaj brez preverjanja v ceniku ponudnika.
- **V tem dokumentu** je vse, kar je implementirano, opisano v razdelkih 2–7; razdelek 9 našteva znane težave in razlike z GitHubom, razdelek 10 pa samo načrtovane, še neizvedene izboljšave.

Vse vrednosti, formule in imena funkcij v tem dokumentu so prepisani iz zadnje različice `index.html` (28. 11. 2026).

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
| 1 | Glava (brez id) | `h1` »Poceni ETF-ji v 20 letih prinesejo tretjino več kot vzajemni skladi«, uvodni odstavek; v javni različici še opomba o umetni inteligenci | – | statično |
| 2 | Lepljiva vrstica | Na zaslonih do 900 px prikaže vložek, obdobje in najboljšo možnost | `sbar` | dinamično |
| 3 | Kalkulator (`kalkulator`) | Rumeno polje z najboljšim rezultatom; vnosi; črtni graf vrednosti skozi leta s pojasnilom ob dotiku; opombe; tabela rezultatov | `slabK`, `slabV`, `slabS`, `c`, `cr`, gumbi `.pre` (50, 100, 250, 400, 1.000 €), `L`, `Lr`, `y`/`yv`, `g`/`gv`, `reset`, `legend`, `fig1` > `ch1`, `tip1`, `notes`, `res`/`resb`, `baseLine` | dinamično |
| 4 | Navigacija (`nav.nav`) | Povezave na razdelke 5–12 | – | statično |
| 5 | Kaj si zapomniti (`na-kratko`) | Pet kratkih kartic s sklepi; številke v njih veljajo za 100 € na mesec, 20 let, 8 % | – | statično |
| 6 | Osnovni pojmi (`pojmi`) | Slovar 13 pojmov (delnica, indeks, ETF, vzajemni sklad, TER, vstopna provizija, provizija za nakup, skrbnina, obrestno obrestovanje, davek na dobiček, INR, borzni posrednik, akumulacijski ETF) | – | statično |
| 7 | Koliko pojedo stroški (`stroski`) | Vodoravni pasovi: razlika med idealnim izidom brez stroškov in neto izidom za vsako možnost | `costH`, `costP`, `costs` | dinamično |
| 8 | Kako pogosto kupovati (`pogostost`) | Razlaga fiksne provizije in čakanja; tabela provizij za nakupe na 1, 3, 6 in 12 mesecev za OTP, Iliriko in IBKR; stopničasti graf najboljšega razmika glede na mesečni vložek (25–1.000 €); trije pasovni prikazi izgube pri slabšem razmiku | `feeT`/`feeB`, `feeNote`, `fig2` > `ch2`, `fqO`/`fqOH`, `fqI`/`fqIH`, `fqB`/`fqBH` | dinamično (razen razlage) |
| 9 | Šest možnosti (`moznosti`) | Tabela vseh šestih možnosti: kaj kupuješ, letni stroški, stroški ob nakupu, davek, za in proti | – | statično |
| 10 | Donosi 15 let (`donosi`) | Tri ploščice s povprečjem najboljših 10; trije stolpci lestvic (IBKR in Trading212, INR, Sava Infond) s črtkano oznako 8 %; tabela »Isti trg: Sava Infond proti ETF-ju«; zložljiva tabela z ISIN oznakami; opombe | `retTiles`, `retCols`, `pairT`/`pairB`, `detT`/`detB` | iz fiksnih podatkov v JS (ne odvisno od vnosov) |
| 11 | Uporabljeni ETF-ji in INR (`etf`) | Tabela treh ETF-jev (SPYL, LYP6, LCUJ); alternative; tabela 10-letnih donosov 7 širokih indeksov (vir extraETF); pravila INR | – | statično |
| 12 | Predpostavke in viri (`predpostavke`) | Seznam predpostavk, viri s povezavami, opozorilo, da ni finančni nasvet | – | statično |

**Kalkulator, vnosi:**

| Vnos | Element | Obseg | Privzeto | Spremenljivka |
| --- | --- | --- | --- | --- |
| Mesečni vložek | `#c` (število), `#cr` (drsnik), gumbi `.pre` | 25–5.000 €, zaokroženo na 5 €; drsnik do 1.500 € | 100 € | `st.c` |
| Začetni vložek | `#L`, `#Lr` | 0–500.000 €, zaokroženo na 50 €; drsnik do 50.000 € | 0 € | `st.L` |
| Obdobje | `#y` | 5–35 let | 20 let | `st.Y` |
| Letni donos trga pred stroški | `#g` | 3–11 %, korak 0,5 | 8 % | `st.g` (v odstotkih) |

**Kalkulator, izhodi:** šest črt v grafu `ch1` (vrednost pred prodajo po letih) in črtkana črta »vplačano«; tabela `res` (vplačano, vrednost ob koncu, prodaja in davek, neto, zaostanek za najboljšo, razmik nakupov); opombe v `notes`, ki se prikažejo pod pogoji (razdelek 4).

## 3. Tehnična arhitektura

Projekt je ena statična datoteka `index.html` z vgrajenim CSS in JavaScriptom, brez ogrodja, knjižnic, build koraka, strežnika ali baze.

- **Jeziki:** HTML5, CSS (spremenljivke, `light-dark()`, `color-mix()`, grid), JavaScript (ES2020+, brez modulov).
- **Knjižnice in ogrodja:** jih ni. Grafi so ročno risan SVG (`draw1()`, `draw2()`), velikost spremlja `ResizeObserver` (`ro1`, `ro2`). Pasovni prikazi so HTML vrstice s širino v %.
- **Zunanji viri:** samo pisava Manrope z Google Fonts (`fonts.googleapis.com`, teže 400–800). Brez nje se uporabi sistemska pisava.
- **Shranjevanje:** `localStorage`, ključ `vlaganje-povzetek`, vrednost JSON `{c, L, Y, g}`. Branje in pisanje sta v `try/catch`, zato stran deluje tudi brez shrambe. Drugih podatkov ne shranjuje in ničesar ne pošilja.
- **Podatki:** vsi ceniki in donosi so zapisani neposredno v kodi: konstante `OTP`, `ILI`, `ETF_TER`, funkcija `ibFee`, polji `RET` in `PAIRS` ter besedilo v HTML.
- **Teme:** svetla in temna po `prefers-color-scheme` ali atributu `data-theme` na `<html>`.
- **Dva skripta:** v `<head>` je `MutationObserver`, ki celicam tabel z razredom `.stack` doda `data-l` (oznaka stolpca za mobilni prikaz). Glavni skript je na koncu `<body>`, ovit v blok `{ … }`.

**Datoteke v repozitoriju `roklavrencic/abc-vlaganja` (veja `main`, preverjeno 28. 11. 2026, pred dodajanjem tega dokumenta):**

| Datoteka | Velikost | Vsebina |
| --- | --- | --- |
| `index.html` | 56.760 B, 630 vrstic | Celotna stran |
| `README.md` | 14 B | Samo vrstica `# abc-vlaganja` |

Zadnji commit pred predajo je `ad9091b` z dne 28. 11. 2026 ob 15:47 (+01:00), sporočilo »Add files via upload«.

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
| `<meta name="description">` | da | ne |
| Opomba pod uvodom »Pripravljeno s pomočjo umetne inteligence (Claude) …« | da | ne |
| Povezava na zasebno tabelo »ETF-ji na OTP INR« (claude.ai) | ne | da |
| Opozorilo na dnu | »Stran ni finančni nasvet … pripravila umetna inteligenca … preveri cenike« | »Nisem finančni svetovalec …« |

Drugih razlik ni: z ukazom `diff` je bilo preverjeno, da se datoteki razlikujeta samo v teh štirih vrsticah. **Predlog:** vzdrževati samo javno različico na GitHubu kot glavni vir.

**Delovne datoteke iz Claude seje, ki jih v repozitoriju ni:** Python skripte `calc.py`–`calc5.py`, `infond15.py`, prototipa modela `model.js` in `model2.js`, tabele `otp_inr_etfs.csv`, `perf.csv`, `us.csv` ter Excel `otp_inr_etf_statistika.xlsx`. Do njih Claude Code nima dostopa; vsa pomembna logika je že v `index.html`.

## 4. Logika kalkulatorja

Kalkulator simulira vsak mesec posebej za vseh šest možnosti in vrne vrednost pred prodajo, stroške prodaje z davkom ter neto znesek. Vse funkcije so v glavnem skriptu `index.html`.

**Splošne predpostavke (implementirane):**

- Vplačilo je na začetku vsakega meseca; začetni vložek `L` je vplačan in kupljen v mesecu 0.
- Donos trga je konstanten: `g` na leto pred stroški, enak za vse možnosti. Ni nihanja, ni inflacije.
- Ob koncu obdobja (`n = Y × 12` mesecev) se vse proda in obdavči.
- Pri ETF-jih je povsod isti tehtani TER `ETF_TER = 0.0005` (0,05 %), ETF-ji so akumulacijski (ni dividend).

**Mesečna obrestna mera** (`mrate(g, ter)`), kjer je TER odbit od letnega donosa:

```
r = (1 + g − TER)^(1/12) − 1
```

**Navaden račun** (`normal(con, g, ter, entry, L, le)`; `con` je polje mesečnih vplačil, `entry` vstopna provizija mesečnih vplačil, `le` vstopna provizija začetnega vložka):

```
v_0     = L / (1 + le)
v_(m+1) = (v_m + con_m / (1 + entry)) · (1 + r)
```

Davek se izračuna za vsako vplačilo (lot) posebej; osnova je bruto vplačilo z vstopno provizijo vred, stopnja `capRate(h)` je odvisna od let imetništva `h = (n − m)/12`:

```
davek = Σ_m max( con_m/(1+entry) · (1+r)^(n−m) − con_m , 0 ) · capRate((n−m)/12)
```

Začetni vložek je dodaten lot z imetništvom `n/12` let.

**INR z nakupi na `f` mesecev** (`inrSim(dep, g, f, o, f0)`; `o` je ponudnik `OTP` ali `ILI`, `f0` vsili nakup v mesecu 0, če obstaja začetni vložek):

1. Denar se zbira v `cash`. Nakup se izvede, ko je `(m+1) % f === 0` ali (`m === 0` in `f0`); naloži se `cash − o.buy(cash)`.
2. Vrednost raste z `r`, nato se vsak mesec odšteje skrbnina `o.cust(v)/12`.
3. Ob koncu: prodaja `sell = o.buy(v)` (enaka formula kot nakup), davek `inrTax(n, after + cash − paid)`, izplačilo `o.pay(after − tax)`.

**INR omejitev vplačil** (`inrSplit(c, n, L)`, `withCap(c, n, g, fn, L)`): začetni vložek gre v INR do 20.000 €; v prvih 12 mesecih gre mesečno največ `(20000 − L_INR)/12`, nato največ `5000/12` ≈ 416,67 € (`CAP`). Ves presežek (`over`, `overL`) se simulira na Trading212 z `normal(…, ETF_TER, …)` in prišteje rezultatu (`add`).

**Interactive Brokers** (`ibkr(dep, g, f, f0)`): enako zbiranje in nakupi na `f` mesecev, provizija `ibFee(x) = max(0,0005·x, 3 €)`, brez skrbnine. Vsak nakup je svoj lot; provizija ob prodaji `ibFee(tot)` se razdeli na lote sorazmerno z vrednostjo, davek pa po `capRate` za vsak lot.

**Ilirika Modro** (`modro(dep, g)`): letni strošek `0.0125 × 1.22 + ETF_TER` (1,25 % + 22 % DDV + TER), vsako vplačilo zmanjšano za 0,12 %, davčno kot INR, brez stroška izplačila. Na voljo samo, če je `c ≥ 50`; vplačila gredo skozi `withCap`.

**Najboljši razmik nakupov** (`freqInr(c, n, g, o, L)`, `freqIb(c, n, g, L)`, `best(all)`): simulacija se izvede za vsak `f` iz `FREQS = [1, 2, 3, 4, 6, 12]` in izbere najvišji neto. Analitična formula √(2F / (c · r_m)), ki je bila uporabljena v razlagi v pogovoru, v kodi **ni** implementirana.

**Združitev** (`runAll(c, Y, g, L)`):

| Ključ | Izračun | Opomba |
| --- | --- | --- |
| `base` | `normal(flat, g, 0, 0, L, 0)` | brez stroškov in davka se uporabi samo `.value` |
| `t212` | `normal(flat, g, ETF_TER, 0, L, 0)` | brez provizij |
| `infond` | `normal(flat, g, 0.025, 0.015, L, 0.03)` | TER 2,5 %, vstopna 1,5 % mesečno, 3 % začetni vložek |
| `modro` | `withCap(… modro …)` | `null`, če `c < 50` |
| `otp` | `freqInr(c, n, g, OTP, L)` | rezultat `.best` in `.all` |
| `ili` | `freqInr(c, n, g, ILI, L)` | rezultat `.best` in `.all` |
| `ibkr` | `freqIb(c, n, g, L)` | rezultat `.best` in `.all` |
| `paid` | `c × n + L` | vplačano skupaj |

**Prikaz:** `compute()` iz `runAll` sestavi `rows` po vrstnem redu polja `S` (Trading212, Sava Infond, Ilirika Modro, OTP INR, Ilirika INR, IBKR; `MULTI = ['otp','ili','ibkr']` vzame `.best`). `renderText()` napolni rumeno polje, tabele, opombe, pasove stroškov, tabelo provizij in pasove razmikov. `draw1()` nariše črtni graf, `tipAt()` pojasnilo ob dotiku, `draw2()` stopničasti graf iz `data2()` (40 zneskov od 25 do 1.000 €, predpomnjeno po kombinaciji `Y|g`, brez začetnega vložka). `upd()` po vsaki spremembi vnosa zažene `syncInputs()`, `compute()`, `renderText()`, `draw1()`, `draw2()` in `save()`.

**Opombe pod grafom** (`notes`) se prikažejo, če: `c > CAP`; `L > 0` in `L + 12c > 20.000`; `L > 0`; `Y < 15`; `c < 50`; `c > 1.000`.

**Tabela provizij** v razdelku `pogostost`: znesek nakupa = `min(c, CAP) × f` za `f` = 1, 3, 6, 12; provizija `OTP.buy`, `ILI.buy`, `ibFee`; povprečno čakanje `(f − 1)/2` meseca.

**15-letni donosi** (`renderRet()`): fiksni podatki `RET` in `PAIRS`; povprečje skupine je aritmetična sredina 10 letnih donosov, rast 1.000 € je `grow(r) = 1000 · (1 + r)^15`. Lestvica pasov ima maksimum `MAXR = 22` (%).

**Pomožne funkcije za oblikovanje:** `grp` (pike za tisočice), `nf.format`, `nf1`, `nf2` (Intl `sl-SI`), `eur`, `eur2`, `pct`, `fl`, `flS` (besedilo razmika), `yl` (sklanjanje »leto/leti/leta/let«), `fk` (oznake osi »tis.«, »mio«), `niceStep`.

**Referenčne vrednosti za teste** (neto €, 20 let, 8 %, izračunano z istim modelom v Node.js; v oklepaju najboljši razmik v mesecih):

| Mesečno | Začetni | Brez stroškov | Trading212 | Sava Infond | Ilirika Modro | OTP INR | Ilirika INR | IBKR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 100 € | 0 € | 57.266 | 54.221 | 40.845 | 47.749 | 53.921 (6) | 54.228 (6) | 53.339 (3) |
| 100 € | 10.000 € | 103.876 | 100.401 | 69.172 | 82.451 | 98.927 (6) | 100.046 (6) | 99.478 (3) |
| 400 € | 25.000 € | 345.588 | 332.335 | 234.198 | 288.707 | 334.023 (3) | 337.586 (3) | 330.613 (1) |
| 475 € | 0 € | 272.014 | 257.552 | 194.012 | 229.823 | 260.929 (3) | 263.401 (3) | 255.913 (1) |

Vrednost »Brez stroškov« je `base.value`, vse druge so `net`.

## 5. Finančna in davčna logika

Stran upošteva dva davčna režima: navaden trgovalni račun z lestvico po letih imetništva in INR s 15 % davkom ob izplačilu oziroma brez davka po 15 letih.

**Navaden račun (Trading212, IBKR, Sava Infond, presežek nad mejo INR)**

| Leta imetništva vplačila | Davek od dobička | V kodi (`capRate(h)`) |
| --- | --- | --- |
| do 5 | 25 % | točno 5,0 leta še 25 % |
| nad 5 do 10 | 20 % | `h > 5` |
| nad 10 do 15 | 15 % | `h > 10` |
| 15 ali več | 0 % | `h >= 15` |

- V modelu: vsako vplačilo je svoj lot; dobiček = vrednost lota − bruto vplačilo (z vstopno provizijo); pri IBKR se od dobička odšteje delež provizije ob prodaji.
- Ni v modelu: pobot izgub, davek na dividende, oddaja davčne napovedi (Doh-KDVP) pri tujem posredniku, delne prodaje pred koncem obdobja.

**INR (OTP INR, Ilirika INR, Ilirika Modro)** – vir: [gov.si, zaživeli INR](https://www.gov.si/novice/2026-03-05-zaziveli-individualni-nalozbeni-racuni/), [gov.si, obdavčitev INR](https://www.gov.si/novice/2026-05-26-odprtih-ze-10-000-individualnih-nalozbenih-racunov-inr/)

| Pravilo | V modelu | Samo v besedilu |
| --- | --- | --- |
| Davek 15 % od donosa (vrednost − vplačila) ob izplačilu | da, `inrTax(n, gain)` za `Y < 15` | |
| Prvo izplačilo po najmanj 15 letih od odprtja je brez davka | da, `Y ≥ 15` → 0 | |
| V koledarskem letu odprtja do 20.000 € | da, a kot prvih 12 mesecev (ne koledarsko leto) | |
| Nato do 5.000 € na leto | da, enakomerno 416,67 € na mesec | |
| Dodatnih 5.000 € na leto za naložbe slovenskih izdajateljev | ne | da |
| Skupaj največ 150.000 € | ne | da |
| En INR na osebo; prenos k drugemu ponudniku po enem letu | ne | da |
| ETF-ji morajo vlagati v podjetja iz EU, EGP ali držav OECD | ne (vpliva le na izbor ETF-jev) | da |

**ETF-ji**

- V modelu so vsi ETF-ji akumulacijski, zato ni dividend in ne provizij za dividende.
- Samo v besedilu: OTP za vsako izplačilo dividend zaračuna 0,95 % (najmanj 2 €, največ 29 € po [Obrestuj.si](https://obrestuj.si/inr-primerjalnik)), zato stran priporoča Acc razrede.
- Košarica v izračunu: SPDR S&P 500 Acc (SPYL, IE000XZSV718) 70 %, Amundi Core Stoxx Europe 600 Acc (LYP6, LU0908500753) 20 %, Amundi Core MSCI Japan Acc (LCUJ, LU1781541252) 10 %; tehtani TER okoli 0,05 %.

**Vzajemni skladi Sava Infond**

- Objavljeni donosi skladov so že po letnih stroških (TER), ne vključujejo pa vstopne provizije.
- V modelu: TER 2,5 %, vstopna provizija 1,5 % za mesečna vplačila (trajnik 25–1.000 €), 3 % za začetni vložek, izstopna 0 %, navaden davčni režim.

**Metoda 15-letnih donosov (razdelek `donosi`)**

- Obdobje 1. 1. 2011 – 31. 12. 2025 (15 celih koledarskih let), v evrih, po TER, z reinvestiranimi dividendami.
- ETF-ji: vrednost »Annualisiert (per 31.12.2025), 15 Jahre« s strani fynup.at (podatki FWW). Za tri ETF-je je bilo preverjeno, da se ujema z letnimi donosi 2011–2025.
- Sava Infond: izračunano kot (∏(1 + R_leto))^(1/15) − 1 iz sprememb VEP po koledarskih letih na straneh skladov. Na straneh so vrednosti brez jasnih oznak let, zato so bile pripisane od zadnje (tekoče leto 2026) nazaj; preverjeno s 10-letnim donosom (preostanek za december 2016 med −0,2 % in +5,9 %).
- Pravila izbora: le skladi s celimi 15 leti zgodovine, en ETF na indeks, brez ETF-jev z vzvodom; INR seznam = OTP seznam, pri INR akumulacijski razredi, kjer obstajajo.

## 6. Ponudniki in stroški

Vsi ceniki veljajo za november 2026. Stolpec »V kodi« pove, ali in kako je postavka v modelu.

| Ponudnik | Postavka | Vrednost | V kodi | Vir |
| --- | --- | --- | --- | --- |
| Trading212 | Provizija za nakup in prodajo | 0 € | da (brez stroškov) | [Trading212](https://helpcentre.trading212.com/hc/en-us/articles/11471996799517-What-are-the-fees-in-the-Invest-and-ISAs) |
| Trading212 | Skrbnina | 0 € | da | isti |
| Trading212 | Menjava valute | 0,15 % | ne (ETF-ji v EUR) | isti |
| Trading212 | Plačilo s kartico nad 2.000 € | 0,7 % | ne | isti |
| IBKR (Irska) | Xetra, fiksni cenik, SmartRouting | 0,05 %, najmanj 3 € na naročilo | da, `ibFee` | [IBKR](https://www.interactivebrokers.ie/en/pricing/commissions-stocks-europe.php) |
| IBKR | Xetra, fiksni, direktno usmerjanje | 0,10 %, najmanj 4 € | ne | isti |
| IBKR | Xetra, stopnjevani cenik | 0,05 %, najmanj 1,25 €, največ 29 € (+ borzni stroški) | ne | isti |
| IBKR | Delne enote | najmanj 1,25 € | ne | isti |
| IBKR | Skrbnina | 0 € | da | |
| OTP INR | Provizija za nakup ali prodajo na Xetri | 0,3 % + max(0,02 %, 10 €) | da, `OTP.buy` | [OTP seznam instrumentov](https://www.otpbanka.si/downloadfile.ashx?fileid=339595), [Obrestuj.si](https://obrestuj.si/inr-primerjalnik) |
| OTP INR | Skrbnina tujih VP | 0,0996 % na leto, najmanj 6 € | da, `OTP.cust` (na celoten račun) | isti |
| OTP INR | Izplačilo | 1,9 %, najmanj 4 €, največ 120 € | da, `OTP.pay` | isti |
| OTP INR | Provizija za dividende | 0,95 %, najmanj 2 €, največ 29 € | ne | isti |
| OTP INR | Skrbnina domačih VP | 12 € + 0,0276 % na leto | ne (bila v starejšem modelu za Ilirika Global) | isti |
| OTP | Paket Komplet / Premium | 6,00 € / 16,49 € na mesec | ne; razdelek odstranjen | pogovor |
| Ilirika INR | Provizija | 0,3 %, najmanj 1 € | da, `ILI.buy` | [Ilirika ceniki](https://www.ilirika.si/ceniki-in-akti) |
| Ilirika INR | Tuji trg (Xetra) | 6 € + 0,05 %, najmanj 9 € | da, `ILI.buy` | iz cenika, zbranega v pogovoru; spletni PDF ni berljiv |
| Ilirika INR | Vodenje | 0,0096 % na leto, najmanj 8,40 € | da, `ILI.cust` | isti |
| Ilirika INR | KDD | 4,80 € na leto | da, `ILI.cust` | isti |
| Ilirika INR | Izplačilo | 1,20 € | da, `ILI.pay` | isti |
| Ilirika | Ilirika Global (WORLD, SI0027400025) | TER 1,29 % | ne (samo omemba: okoli 6.000 € manj pri 100 € na mesec) | |
| Ilirika | Modro varčevanje | 1,25 % + 22 % DDV na leto, 0,12 % na transakcijo, najmanj 50 € na mesec | da, `modro()` | |
| Sava Infond | TER (tekoči stroški 2025) | Globalni delniški 2,54 %, ZDA 2,52 %, Kitajska 2,97 %, Razviti trgi 2,40 %, Select 2,73 % | da, poenostavljeno na 2,5 % | [Sava Infond](https://www.infond.si/fund-prices-and-performance) |
| Sava Infond | Vstopna provizija | največ 3 %; 1,5 % za trajnik 25–1.000 € | da: 1,5 % mesečno, 3 % začetni vložek | isti |
| Sava Infond | Izstopna provizija | 0 % | da | isti |

**ETF-ji v izračunu** (vsi ponudniki):

| ETF | ISIN | Delež | TER |
| --- | --- | --- | --- |
| SPDR S&P 500 Acc (SPYL) | IE000XZSV718 | 70 % | 0,03 % |
| Amundi Core Stoxx Europe 600 Acc (LYP6) | LU0908500753 | 20 % | 0,07 % |
| Amundi Core MSCI Japan Acc (LCUJ) | LU1781541252 | 10 % | 0,12 % |

Razpoložljivost teh treh ETF-jev na Trading212 ni bila preverjena; na OTP seznamu za INR so.

## 7. Oblikovne odločitve

Stran je oblikovana kot finančno poročilo: najprej ugotovitev v naslovu, takoj pod njo delujoč kalkulator z velikim grafom, nato tabele. Na začetku `<style>` je komentar z zasnovo (VOICE, IDEA, PICTURE, COLOUR, TYPE, LAYOUT).

**Barve** (CSS spremenljivke v `:root`, oblika `light-dark(svetla, temna)`):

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
| pod 600 px | tabele z razredom `.stack` se prikažejo kot kartice (oznaka stolpca iz `data-l`); skrit stolpec »Čakanje« v `#feeT`; grafi nižji (320 px) |
| pod 560 px (graf `ch1`) | brez oznak na koncu črt, manj oznak na osi |
| pod 520 px (graf `ch2`) | krajše oznake, manj oznak na osi |

Preverjeno z zaslonskimi posnetki v brskalniku Chrome brez glave pri 1280 px (svetla tema) in 390 px (temna tema): brez napak v konzoli in brez vodoravnega drsenja strani.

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
| 8 | Presežek nad mejo INR gre na Trading212 v iste ETF-je | Realističen scenarij za vložke nad 417 € na mesec |
| 9 | Odstranjena primerjava paketov OTP Komplet in Premium (uporabnik) | Ni pomembna za namen strani |
| 10 | Dodan začetni vložek (uporabnik) | Upošteva enkratno večjo naložbo na začetku |
| 11 | Dodani 15-letni donosi treh skupin (uporabnik): 2011–2025, en ETF na indeks, brez vzvoda | Primerljivost: enako obdobje, valuta in metoda; leto 2026 še ni končano |
| 12 | Ob tabeli 10-letnih donosov pojasnilo, da so to ETF-ji iz INR, drugi ETF-ji pa so pri Trading212 in IBKR (uporabnik) | Bralec ne sme misliti, da so to vsi ETF-ji |
| 13 | Osebni podatki avtorja (njegovi skladi in zneski) niso na strani (uporabnik) | Vprašanje o preklopu iz Sava Infond je bilo izrecno izločeno iz povzetka |
| 14 | Javna različica: brez povezave na zasebni artefakt, z opombo o umetni inteligenci in opozorilom »Stran ni finančni nasvet« | Javni bralci nimajo dostopa do Clauda; enako kot pri projektu Ortopedski utrip |
| 15 | Objava prek GitHub Pages z ročnim nalaganjem `index.html` (uporabnik) | V Claude Chatu ni bil povezan GitHub; repozitorij `abc-vlaganja` |
| 16 | Začetnikom prijazen jezik: slovar pojmov, razlage pod grafi, sklepi v naslovih | Ciljni bralec je začetnik (uporabnik) |

## 9. Znane težave in razlike z GitHubom

**GitHub je usklajen z zadnjo različico:** `index.html` na veji `main` (commit `ad9091b`) je bajt za bajtom enak zadnji javni datoteki iz Claude seje (MD5 `8abd95d7654221cd2cc77097d599cb46`, 56.760 B). Objavljena stran na GitHub Pages že vsebuje začetni vložek in razdelek »Donosi 15 let«. Nobena sprememba kode iz pogovora ni ostala neobjavljena. Edina razlika do Claude artefakta so štiri namerne besedilne razlike iz razdelka 3.

**Znane pomanjkljivosti (vse obstajajo v trenutni kodi):**

| # | Področje | Težava | Posledica |
| --- | --- | --- | --- |
| 1 | Model INR | Ni omejitve 150.000 € skupaj | Pri vložku nad 417 € na mesec in obdobju 28 let ali več model v INR dovoli več, kot zakon |
| 2 | Model INR | Ni dodatnih 5.000 € za slovenske izdajatelje | Ni možno modelirati večjih vplačil v INR |
| 3 | Model INR | Prvo leto = prvih 12 mesecev, zakon pa šteje koledarsko leto odprtja | Pri odprtju pozno v letu model preceni prvo leto |
| 4 | Model INR | Pri `c` nad 1.666,67 € in brez začetnega vložka ni opombe o presežku v prvem letu | Uporabnik ne vidi, da je del vplačil na Trading212 |
| 5 | Model ETF | Košarica treh ETF-jev je modelirana kot en ETF; ni celih enot (whole shares) in ni rotacije »en ETF na nakup« | Pri majhnih zneskih in IBKR (cele enote) je model optimističen |
| 6 | Model OTP | Najmanjša skrbnina 6 € je računana na celoten račun; ni preverjeno, ali velja za vsak vrednostni papir | Možno podcenjena skrbnina pri treh ETF-jih |
| 7 | Podatki Ilirika | Stroški za tuje trge v INR niso preverjeni na spletu (PDF cenika ni berljiv) | Ilirika INR je v rezultatih morda nepravilno na prvem mestu |
| 8 | Podatki Ilirika Modro | Predpostavka, da Modro varčevanje drži ETF-je s TER 0,05 %, ni preverjena | Rezultat za Modro je lahko previsok |
| 9 | Model Sava Infond | En TER 2,5 % za vse sklade; popusti na vstopno provizijo za večje zneske niso upoštevani | Približek |
| 10 | Model splošno | Enak donos za vse; dejanski zaostanek skladov za trgom je bil 1,6–4,7 točke na leto, več kot TER | Kalkulator razliko do skladov podcenjuje |
| 11 | Model splošno | Ni inflacije, nihanja, delnih dvigov, davka na dividende ali pobota izgub | Rezultati so nominalni in poenostavljeni |
| 12 | Podatki | Razpoložljivost ETF-jev na Trading212 (košarica in lestvica 15 let) ni preverjena | Bralec mora preveriti sam (na strani je opomba) |
| 13 | Podatki | Ceniki in donosi so zapisani v kodi in veljajo za november 2026 oziroma 31. 12. 2025 | Potrebna ročna letna posodobitev |
| 14 | Vsebina | Tabela 10-letnih donosov (extraETF, november 2026) in razdelek 15-letnih donosov uporabljata različni obdobji in vira | Lahko zmede bralca |
| 15 | Vsebina | Statične številke: naslov `h1`, kartice »Kaj si zapomniti«, uvod v tabelo »Isti trg«, začetno besedilo v `slabV`/`slabS` (13.383 € namesto izračunanih 13.384 €) | Veljajo le za privzete vnose |
| 16 | Kalkulator | Najmanjši mesečni vložek je 25 € | Ni možno izračunati samo enkratnega vložka |
| 17 | Kalkulator | Graf `ch2` in ploščice razmikov upoštevajo samo mesečni vložek (brez začetnega); os `ch2` gre do 1.000 €, vnos do 5.000 € | Delno neskladje z glavnim izračunom |
| 18 | Kalkulator | Tabela provizij uporablja znesek, omejen z mejo INR, tudi za IBKR | Pri IBKR nad 417 € prikaz ni točen (na strani je opomba) |
| 19 | Koda | `renderText()` ponovno izračuna `freqInr` in `freqIb` (dvakrat za vsakega); drsniki nimajo zamika (debounce); `data2()` ob spremembi `Y` ali `g` izvede okoli 720 simulacij | Lahko počasno na starejših telefonih; ni bilo izmerjeno |
| 20 | Dostopnost | Grafa sta SVG z `role="img"` in `aria-label`; okence z vrednostmi deluje samo z miško ali dotikom; za `ch2` ni tabelnega prikaza | Slabša dostopnost s tipkovnico in bralniki zaslona |
| 21 | Zasebnost | Javna stran naloži pisavo z Google Fonts | Zunanji zahtevek do Googla |
| 22 | Vzdrževanje | Dve različici se usklajujeta ročno; ni testov; `README.md` je skoraj prazen; ni licence | Tveganje za neskladje in napake ob spremembah |

## 10. Načrt nadaljnjega razvoja

Nič od spodaj naštetega še ni implementirano. Vrstni red je predlog: najprej pravilnost in vzdrževanje, nato nove funkcije, na koncu izboljšave uporabniške izkušnje. Pred vsako spremembo številk preveri cenik ponudnika in posodobi vir ter datum na strani.

**Prednost 1: pravilnost in vzdrževanje**

- [ ] V repozitorij dodaj ta dokument (`HANDOFF.md`) in `CLAUDE.md` (pripravljeno 28. 11. 2026; preveri, ali sta že v repozitoriju).
- [ ] Odloči, ali je GitHub edini vir ali se vzdržuje tudi Claude artefakt (odprto vprašanje za uporabnika).
- [ ] Izloči podatke iz kode: cenike (`OTP`, `ILI`, `ibFee`, `ETF_TER`, Infond) in donose (`RET`, `PAIRS`) v en objekt ali datoteko JSON z virom in datumom za vsako vrednost.
- [ ] Dodaj teste modela (Node.js) z referenčnimi vrednostmi iz razdelka 4, preden spremeniš karkoli v `normal`, `inrSim`, `ibkr`, `modro`, `withCap` ali `runAll`.
- [ ] Preveri stroške Ilirike za tuje ETF-je v INR (tuji trg, skrbnina tujih VP) in po potrebi popravi `ILI`.
- [ ] Preveri, ali Ilirika Modro varčevanje lahko drži poceni ETF-je, in popravi `modro()` ali opis.
- [ ] Preveri, ali so SPYL, LYP6 in LCUJ ter ETF-ji iz lestvice 15 let na voljo na Trading212.
- [ ] V model INR dodaj omejitev 150.000 € in opombo za presežek v prvem letu brez začetnega vložka.
- [ ] Statične številke (naslov, kartice, uvod v tabelo »Isti trg«) označi kot »pri 100 € na mesec, 20 let, 8 %« ali jih računaj dinamično.
- [ ] Po 1. 1. 2027 posodobi 15-letno obdobje na 2012–2026 (fynup, strani Sava Infond).

**Prednost 2: nove funkcije**

- [ ] Način z zgodovinskimi mesečnimi donosi (simulacija na dejanskih tečajih zadnjih 10 ali 15 let, s padci, npr. 2020 in 2022). Ponujeno v pogovoru, ni bilo naročeno.
- [ ] Izbira za realne vrednosti (inflacija).
- [ ] Scenarij dviga pred 15 leti in delnih dvigov v INR.
- [ ] Izbira »en ETF za cel svet« (npr. VWCE, TER 0,14 %) za Trading212 in IBKR namesto treh ETF-jev.
- [ ] Mesečni vložek 0 €, ko je vpisan začetni vložek.
- [ ] Dodatnih 5.000 € na leto za slovenske izdajatelje v INR.
- [ ] Odločitev o tabeli 10-letnih donosov: odstraniti ali uskladiti z obdobjem 15-letnih donosov.

**Prednost 3: uporabniška izkušnja in tehnika**

- [ ] Zamik (debounce) pri drsnikih in odstranitev podvojenih klicev `freqInr` in `freqIb` v `renderText()`.
- [ ] Dostopnost grafov: tabelni prikaz za `ch2`, upravljanje okenca s tipkovnico.
- [ ] Pisava Manrope lokalno v repozitoriju namesto Google Fonts.
- [ ] Povezava za deljenje z vnosi v naslovu (npr. `#c100-L0-Y20-g8`).
- [ ] Izpolnjen `README.md` (namen, kako objaviti, viri) in licenca.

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

# ABC vlaganja – navodila za Claude Code

Javna spletna stran v slovenščini, ki začetnikom primerja stroške mesečnega vlaganja (Trading212, Interactive Brokers, OTP INR, Ilirika INR, Ilirika Modro, Sava Infond) in prikazuje 15-letne donose ETF-jev in skladov.

Celoten kontekst projekta (struktura, formule, ceniki, odločitve, znane težave, načrt): @HANDOFF.md

## Projekt

- Ena statična datoteka `index.html` (HTML + CSS + JavaScript), brez knjižnic, build koraka in strežnika.
- Objava: GitHub Pages iz veje `main`, mapa `/ (root)`: https://roklavrencic.github.io/abc-vlaganja/
- Ko je sprememba združena v `main`, se stran posodobi v nekaj minutah.

## Komunikacija

- Z uporabnikom komuniciraj v slovenščini; o sebi govori v moški slovnični obliki (»preveril sem«, »pripravil sem«).
- Uporabnik ni programer; pojasnila naj bodo kratka in jasna.
- Pred večjimi spremembami (nov razdelek, sprememba modela, odstranitev vsebine) predlagaj načrt in počakaj na potrditev.

## Pravila za vsebino

- Vsak finančni podatek (cenik, TER, donos, zakonsko pravilo) mora imeti vir in datum. Ob spremembi posodobi razdelek »Predpostavke in viri« na strani.
- Številk si ne izmišljuj; če podatka ne moreš preveriti, to jasno napiši.
- Ohrani opozorilo »Stran ni finančni nasvet« in opombo, da je vsebino pripravila umetna inteligenca.
- Na strani ne objavljaj osebnih finančnih podatkov avtorja.
- Besedila piši za začetnike: kratki stavki, razloženi pojmi.

## Pravila za kodo

- Model je v `index.html` med oznakama `// MODEL-START` in `// MODEL-END` (`fundSim`, `capTax`, `inrSplit`, `inrSim`, `ibkr`, `modro`, `withCap`, `runAll`). Pred in po spremembi modela zaženi `node --test tests/model.test.js`; referenčne vrednosti so v `HANDOFF.md`, razdelek 4. Spremembo referenčnih vrednosti utemelji z virom.
- Ohrani eno datoteko in brez knjižnic, razen če uporabnik odloči drugače.
- Preveri prikaz pri 390 px in 1280 px širine, brez vodoravnega drsenja. Stran ima od 30. 11. 2026 samo temno temo (odločitev uporabnika), zato preveri tudi, da ostane temna, ko ima sistem nastavljeno svetlo temo.
- Ko spremeniš funkcionalnost, posodobi `HANDOFF.md` (razdelki 2, 4, 9 in 10) in jasno loči implementirano od načrtovanega.

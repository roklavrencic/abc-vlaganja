# ABC vlaganja

Javna spletna stran v slovenščini, ki začetnikom primerja stroške mesečnega vlaganja v Sloveniji (Trading212, Interactive Brokers, OTP INR, Ilirika INR, Ilirika Modro, Sava Infond) in prikazuje 15-letne donose ETF-jev in skladov.

- Stran: https://roklavrencic.github.io/abc-vlaganja/
- Stran ni finančni nasvet. Vsebino je pripravila umetna inteligenca (Claude), zato lahko vsebuje napake.

## Zgradba

- `index.html`: celotna stran (HTML, CSS in JavaScript v eni datoteki, brez knjižnic in build koraka).
- `tests/model.test.js`: testi modela kalkulatorja (berejo kodo med oznakama `MODEL-START` in `MODEL-END` v `index.html`).
- `HANDOFF.md`: tehnična dokumentacija (formule, ceniki, viri, znane težave, načrt).
- `CLAUDE.md`: navodila za Claude Code.

## Testi

Potreben je Node.js 18 ali novejši:

```
node --test tests/model.test.js
```

## Objava

GitHub Pages objavlja vejo `main`, mapo `/ (root)`. Spremembe se pripravijo v drugi veji in se po pregledu združijo v `main`; stran se posodobi v nekaj minutah.

## Viri

Vsi viri z datumom preverjanja so na strani v razdelku »Predpostavke in viri« in v `HANDOFF.md` (razdelka 5 in 6).

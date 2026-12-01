# Plan S0 stijlrichtingen ronde 3 (inline, kleine slice)
1. `web/` opnieuw opzetten vanuit het skelet van ronde 1 (Next.js 15 + Tailwind 4, tokens uit `docs/design-system.md` via `scripts/build-tokens.mjs`).
2. Tokenblokken Clubmakker / Rugnummer / Blauw uur in `docs/design-system.md`; contrast laten berekenen (`npm run contrast`) en tunen tot alles groen is.
3. Gedeelde voorbeelddata + regels in `app/s0/model.ts` (test-first: `tests/model.test.mjs`).
4. Per richting `app/s0/<richting>/ui.tsx` met Vandaag, Week, Voortgang; één route `app/s0/[dir]/[screen]`.
5. Signatuur-microinteractie per richting, gekoppeld aan `motion.signature` (0 ms bij minder beweging).
6. E2E op 390 px (`tests/e2e.test.mjs`), lint (`tsc` + `check-raw-values`).
7. Screenshot-lus (`npm run screenshots`), verbeterronde, verslag in de PR.
8. Verse reviewer-agent, bevindingen verwerken, PR met preview-URL's.

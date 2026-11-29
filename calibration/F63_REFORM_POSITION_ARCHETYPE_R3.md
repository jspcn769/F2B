# CCS 2.0 · R3 — Reforma posicional i d'arquetips
2026-11-29 · 2.0-RC1 · REVIEW_REQUIRED · DEC-176–179.
## Arquitectura
Canal B expert-computacional, 5 posicions, 15 rutes, 75 arquetips i 151 condicions originals. A immutable; C independent. [Posicions](position-operational-v2.json) · [Arquetips](archetype-operational-v2.json) · [Motor posicional](prototype/operational-position.mjs) · [Motor arquetips](prototype/operational-archetype.mjs).
## Propostes
| Jugador | Principal proposada | Selecció B | Arquetip proposat | Selecció B | Confiança arquetip |
|---|---|---|---|---|---|
| Jan Mølby | BA | — | BA-02 | — | LOW |
| David Beckham | AL | AL | AL-08 | AL-08 | LOW |
| Teun Koopmeiners | AP | AP | AP-13 | AP-13 | LOW |
| Josip Iličić | AL | AL | AL-08 | AL-08 | MEDIUM |
| Wout Weghorst | P | P | P-01 | P-01 | LOW |
4/5 propostes principals i arquetips seleccionats, 1 condicional, 0 secundàries. E01 A 0/5. No certificació ni validació empírica. [Entrades i fonts](golden-dataset/experiments/f63-r3-proposals.json) · [Sortides](golden-dataset/experiments/f63-r3-outputs.json).
## Criteris candidats
- Expert-led selection, not automatic ranking. One positive primary route-core signal, stage sustainability and contextual rationale; supporting-only route remains review.
- Secondary requires own core evidence, distinct observations/episode groups and two distinct episodes or season synthesis; uncalibrated candidate threshold; no tertiary in RC1.
- Archetype requires one supported defining condition and remaining plausible or unknown, contradiction blocks; at least one rival compared, others NOT_REVIEWED. Confidence LOW unless all conditions supported and position MEDIUM.
- Mølby conditional (eligibility, BA E/R crossing and route support-only). Weghorst P-01 chosen over P-05 because reference is more directly evidenced than sustained reorganization.
## Proves
19 estructurals +6 fronteres físiques +11 invariants +4 controls addicionals =40/40; 14/14 controls estàtics. Reexecució exacta 5/5 i 23/23 estructurals. Node pendent. 42 pins A, 8 R1, 9 R2 i 24 deutes preservats. [Casos](phase-06-3-r3-test-cases.json) · [Runner](prototype/test-r3-operational.mjs).
## Limitacions
- Single evaluator supplies interpretations; runtime checks structural links, physical grades and completeness, not semantic truth or actual sustainability. No ranking or automatic identification from raw data.
- Two previously recorded sources reopened for Mølby and one new source for Weghorst; supplemental qualitative context separately registered, not added to frozen R2 signals.
- No real secondary selected; positive secondary control is a mutated synthetic fixture only. No independence or representative season sampling established. Confidence guards uncalibrated.
- Archetype fit and numeric attributes/OVR/POT absent pending R4–R5. No authority registry or production integration yet; R6 must bind trusted inputs and handoffs. Native runner supplied, not executed; covers five outputs, six boundary and four additional controls, not entire suite. V8 replay verified all 23 structural cases and five outputs; repeats not independent.
- Initial fixture assembly failed before outputs (wrong argument slice); corrected and reexecuted. No effect on committed final outputs.
- No changes to v1 pins, labels, holdout, F6.4 or canonical roster. 24 preexisting debts preserved.
## Revisió
- A-R3-01 — Motor posicional operatiu, viabilitat física i polivalència: PENDING_USER_APPROVAL
- A-R3-02 — Motor d'arquetips, mecanismes i rivals plausibles: PENDING_USER_APPROVAL
- A-R3-03 — Cinc propostes provisionals i cas condicional Mølby: PENDING_USER_APPROVAL
- A-R3-04 — Proves, limitacions i autorització R4: PENDING_USER_APPROVAL

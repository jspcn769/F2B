# CCS 2.0 · R5 — OVR, POT i M2 operatius
2026-11-29 · 2.0-RC1 · REVIEW_REQUIRED · DEC-184–187.

## Arquitectura
[Contracte](operational-ratings-v2.json) · [Motor](prototype/operational-ratings.mjs). OVR = transformació F5.4 per trams sobre suma ponderada de les 35 capacitats R4 amb 175 pesos F5.3 congelats (10.000 BP per posició). M2 exclòs. Arrodoniment half-up; intervals extrems, sense probabilitat. Posició R3 fixa; alternatives plausibles i físicament viables només diagnòstiques. No eleva confiança ni autoritat. 0/95/96 abstenció en B RC1, 97 reservat a autoritat extraordinària i exclòs d'aquest motor.

POT: pic sostenible de l'escenari de referència, incloent OVR com a sòl, tres escenaris explícits amb fites hipotètiques i horitzó 10 anys. Mode retrospectiu d'etapa (no predicció contemporània, ni pic real observat); el motor bloqueja fonts prospectives sense data o futures. M2=POT operatiu; no migració llegat.

## Resultats
| Jugador | Pos. | OVR | Interval OVR | Escenaris POT C/R/F | POT/M2 | Interval POT | E0 ponderat |
|---|---|---:|---|---|---:|---|---:|
| Jan Mølby 1985/86 | BA condicional | — | — | — | — | — | — |
| David Beckham 1998/99 | AL | 74 | 54–91 | 75/79/83 | 79 | 55–96 | 57.61% |
| Teun Koopmeiners 2023/24 | AP | 78 | 58–94 | 79/82/86 | 82 | 59–96 | 59.74% |
| Josip Iličić 2019/20 | AL | 78 | 59–93 | 78/80/83 | 80 | 59–96 | 41.68% |
| Wout Weghorst 2020/21 | P | 75 | 54–93 | 75/77/80 | 77 | 54–96 | 71.43% |

Mølby: BA hipòtesi diagnòstica 77 [57–93], cap posició seleccionada ni OVR/POT/M2. Alternatives: Beckham ES 79 (+5), Koopmeiners AL 80 (+2), Iličić AP 73 (−5), Weghorst AP 74 (−1); no reassignació. Canal A E01: cap OVR/POT real; B R5: 4/4 casos elegibles provisionals. No es pot inferir encert ni superioritat.

## Proves i traçabilitat
49/49 controls V8, 9/9 pins d'entrada verificats i 6/6 lliurables llegits de GitHub. [Entrades](golden-dataset/experiments/f63-r5-rating-inputs.json) · [Sortides](golden-dataset/experiments/f63-r5-rating-outputs.json) · [Proves](phase-06-3-r5-test-results.json) · [Runner](prototype/test-r5-operational-ratings.mjs). Node natiu pendent.

## Limitacions i decisions candidates
- Un únic avaluador ha proposat els punts R4 i les fites POT R5. No són etiquetes independents ni prediccions calibrades.
- POT: només context d'etapa heretat de R4, no nova verificació de fonts ni trajectòria posterior. Les fites numèriques absolutes i les dates de les fites són hipòtesis expertes; no observacions ni trajectòries confirmades. La independència no està establerta; Weghorst només té un registre contextual seleccionat. Cal contrast específic abans de ratificar notes individuals.
- Els intervals són envolupants no probabilístiques, no intervals de confiança; E0 ponderat elevat, no penalització automàtica.
- Motor RC1 restringit a vectors provisionals de R4; pins verificats, però autenticació semàntica de fonts i protecció de camps aprovats a l'orquestrador R6/F7 pendents; no pot publicar ni seleccionar valor canònic.
- 49 controls executats al runtime V8 amb transformació equivalent; runner natiu Node preparat, no executat. Replay de la mateixa implementació no és prova independent. No prova de qualitat empírica.
- 24 deutes heretats preservats, F6.4 no iniciada, holdout en quarantena, cap actualització de fitxes ni main.

## Revisió
- A-R5-01 — Motor OVR operatiu, pesos congelats, transformació i diagnòstics: PENDING_USER_APPROVAL
- A-R5-02 — POT per tres escenaris, temporalitat, incertesa i M2 derivat: PENDING_USER_APPROVAL
- A-R5-03 — Quatre valoracions provisionals i diagnòstic condicional Mølby: PENDING_USER_APPROVAL
- A-R5-04 — Proves, deutes, limitacions i autorització R6: PENDING_USER_APPROVAL

## Ratificació 2026-11-29
A-R5-01–04 APPROVED (DEC-188–191), observacions cap. R5 CLOSED_WITH_TRACKED_DEBT; R6 READY. 15 pins verificats; no reexecució ni ratificació individual. Baseline de resultats: `c8b3763a9d8a91674688efba9e1f4827ad353c90`.

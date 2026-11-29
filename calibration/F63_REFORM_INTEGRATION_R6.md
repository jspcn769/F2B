# CCS 2.0 · R6 — Integració i experiment E02
2026-11-29 · 2.0-RC1 · REVIEW_REQUIRED · DEC-188–191.

## Arquitectura i execució
[Contracte](operational-integration-v2.json) · [Orquestrador](prototype/ccs-operational-e02.mjs). E02 encadena R1 (validació de política dins R2), R2 Evidence Bridge, R3 posició i arquetip, R4 estimador i R5 OVR/POT/M2. Les propostes semàntiques provenen de les entrades congelades; no es prenen sortides antigues com a input al motor següent. Identitat, elegibilitat, dates, fonts, col·lisions d'autoritat, integritat de traspàs i no publicació controlades. 31/31 pins verificats contra GitHub. Canal A preservat, comparació amb E01 congelat; C independent encara no iniciat.

## Resultats
| Jugador | Temporada | Posició | Arquetip | OVR | POT/M2 | E0 pes OVR |
|---|---|---|---|---:|---:|---:|
| Jan Mølby | 1985/86 | BA condicional | BA-02 condicional | — | — | — |
| David Beckham | 1998/99 | AL | AL-08 | 74 | 79 | 57.61% |
| Teun Koopmeiners | 2023/24 | AP | AP-13 | 78 | 82 | 59.74% |
| Josip Iličić | 2019/20 | AL | AL-08 | 78 | 80 | 41.68% |
| Wout Weghorst | 2020/21 | P | P-01 | 75 | 77 | 71.43% |

4/4 elegibles completes provisionals, 1 cas condicional; 175 atributs, 112 E0/63 E1. [Cinc fitxes llegibles](F63_E02_PLAYER_PROFILES.md) contenen tots els valors, rangs, nivells i diagnòstics. [Entrades](golden-dataset/experiments/f63-e02-inputs.json) · [Sortides i traces](golden-dataset/experiments/f63-e02-outputs.json).

## Contrast i diagnòstic
50/50 controls executats en V8, 25/25 comparacions exactes de sortides R2–R5 i 5/5 contrastos E01 de nul·litat estricta. 4/4 elegibles complets B vs 0/5 A; no és mesura d'encert. No s'ha reexecutat Node ni A. R6 no altera cap valor R5. Beckham 74 i ES alternatiu 79: revisar especialització i perfil; Koopmeiners AP-13 vs rol ofensiu híbrid; Iličić AL-08 vs anotador multivia; Weghorst 71,43% pes E0 i mancança de contrast interior; Mølby elegibilitat i BA físic unresolved. Cap ajust automàtic de notes, pesos o posicions.

## Limitacions
- S'executen les funcions originals recuperades de GitHub amb adaptació de sintaxi ESM en V8, no un checkout Node. El clon local falla per DNS; runner Node escrit amb comprovació de SHA Git i comparació de sortides, encara no executat.
- Els 25 contrastos de sortida són regressions contra les mateixes propostes congelades, no contrast empíric. El canal A és comparació amb E01 congelat; no s'ha reexecutat.
- No nova investigació de fonts ni etiquetatge independent; els cinc expedients són desenvolupament. Validació de referències i dates estructural, no autenticació de la veracitat o independència. R7 no autoritzada fins revisió E02.
- 35 atributs per cas, 112 E0/63 E1, zero E2/E3; pes E0 majoritari en tres dels quatre elegibles i intervals OVR amplis en tots quatre. POT són fites expertes, no prediccions estadístiques.
- Mølby no elegible resolt: hipòtesi BA-02 i OVR diagnòstic 77, cap posició/arquetip/OVR/POT/M2 seleccionats.
- L'allowlist d'autoritat es contrasta per nom i temporada i es bloquegen IDs canònics en E02; no és un gestor d'autoritat universal. Per F7 cal autenticar decisions i reconciliar identitats de fitxes reals.
- 24 deutes preservats. No canvis de pesos, fórmules, dades canòniques, main, F6.4 ni holdout.

## Revisió requerida
- A-R6-01 — Orquestrador integral, traçabilitat i protecció d'autoritat: PENDING_USER_APPROVAL
- A-R6-02 — Cinc fitxes E02, quatre completes i Mølby condicional: PENDING_USER_APPROVAL
- A-R6-03 — Contrast A/B, diagnòstics esportius i deutes abans d'escalar: PENDING_USER_APPROVAL
- A-R6-04 — Proves, limitacions i autorització condicionada R7: PENDING_USER_APPROVAL
R7 NO INICIADA. Proposta: revisar E02 i acordar criteris de diagnòstic abans d'aplicar el motor als 19 casos restants. No equiparar revisió metodològica a aprovació de notes individuals.

## Ratificació 2026-11-29
A-R6-01–04 APPROVED (DEC-192–195), observacions cap. R6 CLOSED_WITH_TRACKED_DEBT; R7 READY. 36 pins únics verificats; no reexecució ni ratificació individual. Baseline `552c2eed1e5404fdf5e0f7f37dad93c081d82fbe`.

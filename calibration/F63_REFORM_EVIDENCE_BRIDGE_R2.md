# CCS 2.0 · R2 — Evidence Bridge
2026-11-29 · 2.0-RC1 · REVIEW_REQUIRED · DEC-172–175.
## Coneixement
40 indicadors reals, 35 capacitats reals, 118 relacions candidates i 5 mecanismes suplementaris. Cada indicador conserva observable, pregunta, límit, proxy invàlid i selectors vàlids; cada capacitat conserva constructe, evidència, transferència, oportunitat, contraevidència, frontera i ancoratge F4.5. No fórmula de notes. M1 manté tres components; M2 diferit.
## Contracte i adaptador
[evidence-bridge-v2.json](evidence-bridge-v2.json) · [esquema](evidence-bridge-schema-v2.json) · [adaptador](prototype/evidence-bridge.mjs). Fonts, fets, anotacions i vectors separats. Un primari com a màxim per observació, contextuals no independents; camps d'atribut explícits amb justificació, no propagació automàtica. Temporalitat R1, agrupació per episodi, àmbit de cas autoritzat, no E0/E3 autodeclarats, no nota. 40+35 camps sempre presents, null quan no valorats; 15 diagnòstics de ruta.
## Recerca
P1 identitat/físic; P2 rol; P3 diferencials; P4 contrast. Pressupost candidat 12 consultes, 8 obertures, 15 minuts actius; una extensió revisable per bloqueig material. Residuals no exigeixen cerca individual. [Planificador](prototype/evidence-research-planner.mjs) i [9 consultes proposades no executades](golden-dataset/experiments/f63-r2-research-plans.json). Temps desconegut, no inventar mètriques. Sis fonts conegudes reobertes i 17 registres de font heretats, 0 noves fonts úniques. Sense acreditació d'independència.
## Cinc vectors
| Jugador | Estat | Observacions | Anotacions | Indicadors amb senyal | Atributs amb senyal |
|---|---|---:|---:|---:|---:|
| Jan Mølby | CONDITIONAL_BRIDGE_READY | 7 | 3 | 3 | 3 |
| David Beckham | BRIDGE_READY | 7 | 5 | 3 | 4 |
| Teun Koopmeiners | BRIDGE_READY | 5 | 4 | 5 | 4 |
| Josip Iličić | BRIDGE_READY | 4 | 3 | 5 | 5 |
| Wout Weghorst | BRIDGE_READY | 7 | 3 | 8 | 3 |
30 observacions, 18 anotacions, 10 grups d'episodi datats, 2 anotacions de finestra de temporada (Iličić). 4 BRIDGE_READY, Mølby CONDITIONAL_BRIDGE_READY. No equival a posició confirmada ni valoració. [Entrades](golden-dataset/experiments/f63-r2-bridge-inputs.json) i [vectors](golden-dataset/experiments/f63-r2-bridge-vectors.json).
## Proves
31/31 casos estructurals, 10/10 invariants, 10/10 controls planificador, 16/16 controls estàtics. Reexecució readback 5/5 vectors, 31/31 casos i 5/5 plans exactes (no sumar com independents). 42 pins originals i 8 R1 preservats, 24 deutes intactes. [Casos](phase-06-3-r2-test-cases.json), [runner Node](prototype/test-r2-evidence-bridge.mjs) no executat nativament.
## Limitacions
- Manual semantic coding with deterministic structural adapter; no automatic NLP extraction, source authentication or LLM generation pipeline. Mapping links guide review, not ratings.
- Six previously recorded source URLs reopened; remaining sources inherited and flagged, no claim of independent production or complete representative samples. No new unique source acquisition.
- Research/coding elapsed time unknown; no cost-reduction claim. Nine proposed search queries not executed. Budget 12 queries/8 opens/15 active minutes and packet allocations candidate; planner enforces global thresholds, not per-packet quotas; one extension suggested for review, not executed automatically.
- Competition season boundaries declared conventions, not exact membership; 2019/20 end extended to August. Mølby mixed eligibility remains unresolved. Current adapter is development caseId-only with externally supplied authorized identity list; no production authorization or source authenticity.
- 19 of 175 player-attribute slots have specific signals, not ratings; 24 of 200 player-indicator slots have signals, including contextual links. All role/capacity/execution and attribute points null pending R3/R4. No automatic transfer from map.
- 31 structural cases, 10 invariants, 10 planner checks, 16 static controls. Replay of same cases not independent. V8 with imports/exports adapted; Node runner supplied, not executed. Planner controls executed in V8, native runner covers bridge only.
- No F6.4, no labels/predictions, no holdout, no active v1 changes, no canonical writes.
## Revisió
- A-R2-01 — Catàleg de 40 indicadors, 35 capacitats i relacions condicionals: PENDING_USER_APPROVAL
- A-R2-02 — Contracte, adaptador i recerca adaptativa: PENDING_USER_APPROVAL
- A-R2-03 — Cinc vectors experimentals, traçabilitat i limitacions: PENDING_USER_APPROVAL
- A-R2-04 — Proves, tancament R2 i autorització R3: PENDING_USER_APPROVAL

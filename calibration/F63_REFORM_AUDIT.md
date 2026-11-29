# CCS 2.0 · F6.3-R0 — Auditoria estructural i mapa de reforma
2026-11-29 · REVIEW_REQUIRED · DEC-164–167. Cap canvi del motor A. No F6.4 ni holdout.

## Baseline congelada
Commit del pla original 50477385f1a02c5afdcc9f2be21d9e6817b50d4b. [Reexecució](golden-dataset/experiments/f63-r0-baseline-replay.json): 5 casos reals +5 repeticions +3 variants +3 controls sintètics =16 execucions; 26/26 controls de replay i 11/11 invariants. 42/42 pins Git comparats amb arbre; 24/24 consumits. Sortides E01 i sintètics exactes. Node v22.16.0 local però DNS GitHub indisponible; V8 adaptat (imports/exports), sense loader Node ni hashes de bytes. Script natiu nou: prototype/replay-f63-e01-baseline.mjs, pendent d'execució. 310 i 3365 proves històriques no reexecutades; no sumar-les a R0.

## Diagnòstic quantitatiu
- R0-F01 · HIGH: Strict F4 point requires LOWER+UPPER+POINT qualified with 2 groups/episodes for each anchor; expert proposal cannot populate selected when cp abstains. 34 direct capacities +3 M1 components =37 construct ratings; minimal 222 coded comparison records for all points, reusing sources/episodes across distinct constructs only with explicit dependence; not 222 distinct sources.
- R0-F02 · HIGH: Strict F3 requires all nuclear conditions and every rival resolved. Minimum 32–34 qualifying records for candidate 2–3 nuclear conditions plus 14 rivals with at least one contradicted condition each (2 per condition; assuming no conflicts). More may be needed. No strict position handoff in E01.
- R0-F03 · HIGH: Medium role=2 produces lower role=1 ->20; sole core 75% ->15. E01 Beckham lower 15 while unknown rivals retain upper up to100. Lowering only threshold65 will not cure margin8.
- R0-F04 · HIGH: F5 qualityIndex only point if weighted coverage=10000 BP and F2 accepted; F4 experts are not selected if cp abstains. B needs separate vector contract; no fake A status.
- R0-F05 · HIGH: CCS asOf currently serves research cutoff and POT reference date; E01 2026-11-29 is research date, not historical season reference. Separate stage reference/researchAsOf/cutoff and validate observation windows; no use of post-stage career as current OVR.
- R0-F06 · MEDIUM: Existing A code checks dates and declared scope but not independent semantic verification of season, source, opportunity, eligibility; B bridge needs explicit review and trust boundary.
- R0-F07 · MEDIUM: F3 is a gate for dossier completion, not mathematical OVR input; order actual A F1→F2→F4→F3→OVR→POT. B may propose arquetip earlier but must preserve separate constructs.
- R0-F08 · MEDIUM: Node v22.16.0 present in local container but github.com DNS unavailable; connector code cannot be mounted directly. V8 replay actual modules; full Node suite and byte-hash verification deferred. Native runner supplied but not executed.

## Inventari de gates (unitat: regla semàntica agrupada, no cada if)
41 grups: 18 integritat, 19 suficiència, 4 publicació. 22 preservats, 11 ampliats només a B, 8 bypass de dependència només a B (A segueix igual). 27 fonts de gate diferents.
| ID | Fase | Tipus | Regla | Decisió | Destí |
|---|---|---|---|---|---|
| R0-G01 | F1 | INTEGRITY | No equivalència literal futbol-bàsquet, fama ni proxy; posició, arquetip i valoració separats. | PRESERVE | R1/R2 |
| R0-G02 | F1 | INTEGRITY | Només MF/FW; híbrids per funció principal d'etapa. | PRESERVE | R1/R6 |
| R0-G03 | F1 | INTEGRITY | Fets REAL, interpretació F2B i SIM separats; null no zero; confiança no qualitat; no biaix per època. | PRESERVE | R1/R4 |
| R0-G04 | F1 | INTEGRITY | Derivació +15 cm/+7 kg, precisió, no força/salt de talla; viabilitat abans de posició. | PRESERVE | R1/R3 |
| R0-G05 | F1 | INTEGRITY | Etapa, disponibilitat, independència de plantilla, excepcions i precedència. | PRESERVE | R1/R3/R5 |
| R0-G06 | F1 | PUBLICATION | No publicació definitiva de camps no resolts; decisions individuals protegides. | PRESERVE | R8 |
| R0-G07 | F6.3 | SUFFICIENCY | Fets amb data i mecanisme; finestra insuficient o sense selector no entra al canal estricte. | EXTEND_B | R1/R2 |
| R0-G08 | F6.3 | SUFFICIENCY | Perfil adult i roster poden ser admissibles; discrepàncies no resoltes. | EXTEND_B | R1/R3 |
| R0-G09 | F2 | INTEGRITY | P <180 cm real (195 F2B) X; 180–182 inclòs E; altres E/R requereixen ratificació; U revisió. | PRESERVE | R3 |
| R0-G10 | F2 | INTEGRITY | Contracte identitat, clau de selector, enllaços, rang ordinal, duplicats i evidència de role=0. | PRESERVE | R2/R3 |
| R0-G11 | F2 | SUFFICIENCY | 40 indicadors, 10 dimensions; centralitat 0–4, capacitat i execució separades; context i traducció. | EXTEND_B | R2 |
| R0-G12 | F2 | SUFFICIENCY | Role MEDIUM rebaixa un esglaó; unknown [0,100]; ruta max parell independent 75/25; mínim lower 65 i marge 8. | BYPASS_B_ONLY | R3 |
| R0-G13 | F2 | SUFFICIENCY | Nucli qualificat roleLower>=2; líder únic per senyal; expert requereix nucli positiu per posició. | EXTEND_B | R3 |
| R0-G14 | F2 | SUFFICIENCY | Secundària lower60/gap40, 2 grups/episodis; terciària 65/35, 3 grups, 2 episodis/selectors; capacity/execution>=2; ordre robust. | EXTEND_B | R3 |
| R0-G15 | F2 | SUFFICIENCY | Alternativa pendent bloqueja llista; grups reservats, ordre i terciària pendents. | BYPASS_B_ONLY | R3 |
| R0-G16 | F2 | INTEGRITY | Referència protegida exacta; prohibició autoritat inventada i posició X. | PRESERVE | R3 |
| R0-G17 | F3 | SUFFICIENCY | Requereix handoff F2 aprovat/provisional estricte; si no, POSITION_GATE. | BYPASS_B_ONLY | R3 |
| R0-G18 | F3 | SUFFICIENCY | 2 episodis/grups per selector, tots els nuclis i 14 rivals de família resolts. | EXTEND_B | R3 |
| R0-G19 | F3 | SUFFICIENCY | Canal expert també necessita nucli SUPPORTED i enllaços; no resol abstenció de A. | BYPASS_B_ONLY | R3 |
| R0-G20 | F3 | INTEGRITY | Fit 60/30/10 diagnòstic, no determina identitat o qualitat; 75 arquetips. | PRESERVE | R3 |
| R0-G21 | F4 | INTEGRITY | 35 capacitats, rang 0–99, scope, metadades, duplicats i independència; data vàlida. | PRESERVE | R1/R4 |
| R0-G22 | F4 | SUFFICIENCY | 2 episodis/grups, MEDIUM+, ADEQUATE, comparació no CONTEXT; LOWER/UPPER/POINT per punt. | EXTEND_B | R4 |
| R0-G23 | F4 | SUFFICIENCY | Expert exigeix evidència usable independent; quan cp null, selected=cp; conflicte bloqueja. | BYPASS_B_ONLY | R4 |
| R0-G24 | F4 | SUFFICIENCY | M1 exigeix 3 components puntuals i mitjana igual. | EXTEND_B | R4 |
| R0-G25 | F4 | INTEGRITY | Extrems 0/99 requereixen autoritat; protecció de camps; M2 diferit; no inventar habilitats. | PRESERVE | R4 |
| R0-G26 | F5 | INTEGRITY | 175 pesos positius, 10000 BP per posició; M2 exclòs. | PRESERVE | R5 |
| R0-G27 | F5 | SUFFICIENCY | Handoff F2 estricte i 35 punts seleccionats MEDIUM/HIGH; incomplet -> interval/no punt. | BYPASS_B_ONLY | R5 |
| R0-G28 | F5 | INTEGRITY | Transformació per trams, half-up una vegada, rang 0–97, 0/95/96 contrast i 97 ratificació; no 98/99. | PRESERVE | R5 |
| R0-G29 | F5 | SUFFICIENCY | Expert OVR amb 2 IDs usables i coincidència computacional; discrepància o abstenció bloqueja. | BYPASS_B_ONLY | R5 |
| R0-G30 | F5 | INTEGRITY | POT>=OVR, 10 anys des de referència històrica, tres escenaris ordenats; pic futur no predicció; M2 alias. | PRESERVE | R5 |
| R0-G31 | F5 | SUFFICIENCY | OVR resolt, fites completes fins stop, >=2 grups per fita, dates exactes, expert no substitueix A. | EXTEND_B | R5 |
| R0-G32 | F5 | INTEGRITY | Contracte temps/rang, ordre escenaris, extrems, alias derivat i legacy separat. | PRESERVE | R5 |
| R0-G33 | INTEGRATION | INTEGRITY | Scope canònic o caseId exclusius, mode REAL_REVIEW/SYNTHETIC_TEST, autoritat externa no acceptada. | PRESERVE | R1/R6 |
| R0-G34 | INTEGRATION | SUFFICIENCY | Dates publicació/observació exactes; kind i scope; asOf barreja temps de recerca amb referència POT. | EXTEND_B | R1/R2/R5 |
| R0-G35 | INTEGRATION | SUFFICIENCY | Elegibilitat no resolta atura F4; F2 gate F3/OVR, F4 gate OVR, OVR gate POT; dossier requereix candidat F3. | BYPASS_B_ONLY | R6 |
| R0-G36 | INTEGRATION | INTEGRITY | 42 pins Git verificats pel loader natiu, dependències confiança; pin manifest immutable. | PRESERVE | R0/R6 |
| R0-G37 | INTEGRATION | PUBLICATION | Només read-only; estats A i selected; cap escriptura de cànon. | PRESERVE | R1/R6/R8 |
| R0-G38 | F6 | PUBLICATION | Holdout candidat QUARANTINED, cleared=0; F6.4 label independent, no reutilització. | PRESERVE | R6/R7/R8 |
| R0-G39 | F6 | SUFFICIENCY | Recerca exhaustiva referència; cost no instrumentat en E01. | EXTEND_B | R2/R7 |
| R0-G40 | GOVERNANCE | PUBLICATION | Ratificació per registre, RC1 històric immutable; F7/F8 gate. | PRESERVE | R8 |
| R0-G41 | GOVERNANCE | INTEGRITY | 16 heretats +8 workstreams residuals; OPEN/PARTIAL, no independència estadística. | PRESERVE | R0–R8 |

## ADR-CCS-02-R0 — Frontera d'implementació
Immutable A, versioned B operational contract and C independent; new adapters use shared mathematical helpers without forging A statuses; migrate only by explicit approval; no v1 mutations.
Alternatives descartades: Lower all existing thresholds globally (breaks baseline, invalidates controls); Use expert guesses as REAL evidence (false provenance); Replace formula with direct global OVR/POT guess (loses vector trace); Generate B and treat it as Golden reference (circular).
El nou canal B ha de tenir contracte propi de resultats, no suplantar modes o selected d'A. A continua immutable; C independent i quarantena intacta. Cap fix de fórmules aprovat aquí. L'arquitectura real A és F1→F2→F4→F3→OVR→POT; arquetip és diagnòstic de mecanisme, no input numèric d'OVR.

## Mapa de migració
### R1
Fonts preservades: universal-rules.json, golden-dataset/dossiers/master-dossier-contract.json, position-assignment-contract.json, ccs-input-contract.json, ccs-output-contract.json.
Fitxers nous proposats: evidence-policy-v2.json, temporal-contract-v2.json, conversion-operational-contract.json.
Criteri: DEC-164/165; extension only; E0–E3 per field; temporal separation; no publication.

### R2
Fonts preservades: functional-matrix.json, position-scoring.json, golden-dataset/dossiers/master-dossier-contract.json, phase-04-2-attributes.json, phase-04-3-attributes.json, phase-04-4-attributes.json.
Fitxers nous proposats: evidence-bridge-v2.json, evidence-bridge-schema-v2.json, prototype/evidence-bridge.mjs.
Criteri: 40 indicators and 35 attributes; source windows, dependence, search stop and trace; no unverified automatic inference.

### R3
Fonts preservades: physical-matrix.json, position-scoring.json, position-versatility.json, position-assignment-contract.json, phase-03-6-config.json, phase-03-5-fit.json, prototype/position-assignment.mjs, prototype/archetype-assignment.mjs.
Fitxers nous proposats: position-operational-v2.json, archetype-operational-v2.json, prototype/operational-position.mjs, prototype/operational-archetype.mjs.
Criteri: B proposal with gate A preserved; family 75; physical X forbidden.

### R4
Fonts preservades: phase-04-2-attributes.json, phase-04-3-attributes.json, phase-04-4-attributes.json, phase-04-5-anchors.json, phase-04-6-config.json, prototype/attribute-assignment-1.0.1.mjs.
Fitxers nous proposats: attribute-estimation-v2.json, prototype/operational-attributes.mjs.
Criteri: 35 capacities and 3 M1 subcomponents, per-field value/range/support/trace; no fake high confidence.

### R5
Fonts preservades: phase-05-3-weights.json, phase-05-4-config.json, phase-05-5-config.json, prototype/ovr-assignment.mjs, prototype/pot-assignment.mjs.
Fitxers nous proposats: operational-ratings-v2.json, prototype/operational-ratings.mjs.
Criteri: Same 175 weights, knots and rounding; separate operational wrapper; simplified three POT trajectories.

### R6
Fonts preservades: prototype/ccs-conversion.mjs, prototype/ccs-authority.mjs, prototype/ccs-load.mjs, phase-05-6-source-pins.json, golden-dataset/experiments/f63-e01-inputs.json.
Fitxers nous proposats: prototype/convert-operational.mjs, phase-06-3-e02-source-pins.json, phase-06-3-e02-results.json, golden-dataset/experiments/f63-e02-inputs.json, golden-dataset/experiments/f63-e02-outputs.json.
Criteri: 5 development cases, A/B trace and regression, Mølby conditional if unresolved.

### R7
Fonts preservades: phase-06-2-config.json, golden-dataset/dossiers/f63-l01d-pilot-master.jsonl, phase-06-3-l01d-results.json.
Fitxers nous proposats: phase-06-3-r7-results.json, golden-dataset/experiments/f63-r7-operational.jsonl.
Criteri: Only after E02 review; 24 pilot, cost, coverage, independence and sensitivity; no holdout.

### R8
Fonts preservades: phase-06-plan.json, phase-05-7-consolidation.json, phase-05-validation-debt.json, README.md.
Fitxers nous proposats: CCS_2_0_SYSTEM.md, phase-06-3-r8-review.json.
Criteri: Versioned consolidation and F7/F8 plan, no premature publication; update governance log by explicit review.

## Deutes
- D26-01 · OPEN · Cobertura i encert empíric → R3/R7/F6.6.
- D26-02 · OPEN · Evidència i rivals → R2/R3.
- D26-03 · OPEN · Incertesa i marge → R3/R7.
- D26-04 · OPEN · Polivalència → R3.
- D26-05 · OPEN · Físic i excepcions → R1/R3.
- D26-06 · OPEN · Independència → R1/F6.4.
- D36-01 · OPEN · Calibratge de llindars, cobertura i abstenció → R3/R7/F6.6.
- D36-02 · OPEN · Independència real i traducció funcional → R2/R3.
- D36-03 · PARTIAL · Integració i execució de runners → R6.
- D36-04 · OPEN · Protecció d'etiquetes individuals d'arquetip → R1/R3.
- D46-01 · OPEN · Contrast empíric dels ancoratges i llindars → R4/R7/F6.6.
- D46-02 · OPEN · Traçabilitat i interpretació de casos → R2/R4.
- D46-03 · PARTIAL · Execució Node i integració completa → R6.
- D46-04 · OPEN · Autoritat i procedència → R1/R4.
- D46-05 · OPEN · Temporalitat i projecció → R1/R5.
- D46-06 · OPEN · Robustesa de contractes i incertesa → R4/R6.
- D57-01 · OPEN · Calibratge OVR i especialització → R5/R7/F6.6.
- D57-02 · OPEN · POT, trajectòries i sostenibilitat → R5/R7.
- D57-03 · OPEN · Autoritat, extrems i identitat d'etapa → R1/R5/R6.
- D57-04 · OPEN · Traçabilitat semàntica i cobertura documental → R2/R4.
- D57-05 · OPEN · Node CLI, pins i integració executable → R6.
- D57-06 · OPEN · Temporalitat actual, disponibilitat i forma → R1/R5.
- D57-07 · OPEN · Incertesa, doble canal i robustesa de contractes → R3/R4/R5/R6.
- D57-08 · OPEN · Migració i publicació operativa M2/POT → R8/F8.
Tots 24 preservats, cap resolt. Els workstreams no són 24 errors independents.

## Gates de sortida i següent fase
11/11 controls del mapa superats; 26/26 reexecució; 11/11 invariants. [Resultats estructurats](phase-06-3-r0-results.json). R0 pendent ratificació; R1 proposada següent. No escalar recerca Golden Dataset ni iniciar F6.4.
- A-R0-01 — Baseline congelada, reexecució i límits Node: PENDING_USER_APPROVAL
- A-R0-02 — Inventari de gates i separació d'integritat/suficiència/publicació: PENDING_USER_APPROVAL
- A-R0-03 — ADR, mapa de migració i deutes preservats: PENDING_USER_APPROVAL
- A-R0-04 — Tancament R0 amb limitacions i autorització R1: PENDING_USER_APPROVAL
Limitacions: Audit covers semantic integrity, sufficiency and publication gates in scoped F1–F5 runtime/contracts and F6 boundary; not line-by-line proof of every historical helper/test or source claim. 42 Git blob IDs verified against tree; 24 consumed pins verified and actual V8 execution; no local byte hashes or native Node suite. Prior 310/310 and 3365/3365 results remain historical, not rerun here. No new player source research, labels, thresholds, active code, catalog changes or empirical accuracy claim. R1–R8 destination filenames are proposed; review R0 before activating.

# CCS 2.0 · R1 — Nova política d'evidència i autoritat
2026-11-29 · 2.0-RC1 · REVIEW_REQUIRED · DEC-164–171.
## Abast i precedència
R0 CLOSED_WITH_TRACKED_DEBT. Canal A immutable, B expert-computacional provisional, C referència independent. A i B no es fusionen automàticament; decisions individuals exactes protegides, no autoritat autodeclarada; no F6.4, holdout ni publicació.
## Contractes
- [Política E0–E3](evidence-policy-v2.json): E3 estricte acreditat, E2 font pertinent, E1 inferència amb mecanisme, E0 contextual secundari; tres classes de camp; confiança separada de qualitat; E0 rang mínim 20 i E1 8 com a candidats no calibrats. E0 no defineix identitat funcional, no és fet REAL ni prior estadístic calibrat. No extrems sense autoritat.
- [Temporalitat](temporal-contract-v2.json): stageReferenceDate, researchAsOf, knowledgeCutoff; prospectiu només publicació/observació fins tall, retrospectiu admet publicació posterior que descriu etapa; data desconeguda només en reconstrucció; finestres delimitades, cap data falsa. Evidència de desenvolupament separada, horitzó 10 anys. Referència intraetapa no pot veure observacions posteriors.
- [Contracte operatiu](conversion-operational-contract.json): identitat canònica o caseId provisional exclusius, elegibilitat, física reportada/estimació de pes B/null, estat de camp, autoritat, tres canals, preparació R2–R6. Estimacions amb punt, límits, suport, confiança, procedència, inferència, dependències i responsable. P <195 cm exclòs, 195–197 E; cap excepció automàtica. OVR/POT i M2 regits per R5; B no és C.
## Cas mínim
[Fixture sintètic](golden-dataset/experiments/f63-r1-minimum-dossier-synthetic.json), no futbolista real: C1 E2 82 [74,90], C5 E1 77 [66,86], R1 E0 43 [25,65]. Físic: alçada 180 cm reportada estipulada; pes 76 kg [69,83] estimat només B. Un informe de temporada sintètic amb data de publicació desconeguda és admissible en reconstrucció, no prospectivament. No OVR/POT calculat.
## Proves i lectura posterior
49/49 casos estructurals sintètics executats en V8 amb export adaptat; 49/49 reexecutats després de recuperar els fitxers; 15/15 controls d'integritat i governança. No sumar repeticions com casos independents. [Casos](phase-06-3-r1-test-cases.json), [sortides](phase-06-3-r1-policy-checks.json), [validator](prototype/r1-policy-validator.mjs), [runner Node](prototype/test-r1-policy-validator.mjs) pendent d'execució nativa. 42/42 pins originals confrontats amb arbre Git, 24 deutes preservats. No canvis als motors v1.
## Decisions candidates i limitacions
- E0 conditional interval minimum 20 points and E1 minimum 8; candidate, not calibrated; evaluate at R4/R7.
- E3 HIGH/MEDIUM, E2/E1 MEDIUM/LOW, E0 LOW only; candidate guards.
- R1 requires concrete supported stage window and a declared reference convention; incomplete stage dates stay preparatory.
- Allow B-only weight assumption with linked stage context and positive-width range; height remains reported/unknown. R3 adjudicates physical grade and thresholds.
- E0 requires linked stage-context dependency but not direct capacity evidence; defining classifications and verification are R3/R4.
- Structural validation only, not source authentication, semantics, authority verification or actual player conversion.
- E3 rejected pending trusted A-result adapter; no self-certified evidence.
- R1 requires concrete supported stage window to generate a draft; unresolved window is review, context archive may retain partial dates. Month precision calendar-bound checking and source-to-measurement verification remain R2 tasks.
- No physical grade adjudication, position, archetype, rating or development engine implementation yet; R2–R6.
- Native Node runner supplied, not executed.
- No allowlist or trusted registry authentication is implemented in R1 validator; policy defines it, R6 integrates. No E3 positive case or authorized extreme accepted by this validator.
- No empirical assessment of tier assignment, interval widths, truth of source assertions or cost reduction yet. Tests check structural declarations only.
- Actual field catalog IDs/defining flags, estimate dependencies and cross-field contradiction semantics are R2–R4 tasks. No publication or canonical write.
- Prior R0 and E01 replay counts not added to current R1 test count. 49 readback repeats not independent tests.
## Revisió
- A-R1-01 — Tres canals, autoritat i protecció de camps: PENDING_USER_APPROVAL
- A-R1-02 — Nivells E0–E3, suficiència i intervals provisionals: PENDING_USER_APPROVAL
- A-R1-03 — Temporalitat, físic i admissibilitat documental: PENDING_USER_APPROVAL
- A-R1-04 — Contractes, proves, limitacions i autorització R2: PENDING_USER_APPROVAL
R2 pendent ratificació R1. No escalat Golden Dataset ni etiquetatge.

# F2B Central Calibration System (CCS)
Inici: 2026-11-28. Pla de nou fases aprovat per l'usuari. Font de veritat: repositori. No substituir ni duplicar els catàlegs vigents. La branca parteix d'interficie-v0.22; no modifica main.
## Pla director
| Fase | Objectiu | Estat | Criteri de sortida |
|---|---|---|---|
| 0 | Recuperació del coneixement original | CLOSED_WITH_TRACKED_DEBT | Inventari, fonts, contradiccions i buits registrats; recuperar originals o acordar reconstrucció explícita |
| 1 | Principis universals | CLOSED | Regles i precedències aprovades |
| 2 | Matriu posicional | CLOSED_WITH_TRACKED_DEBT | Metodologia i proves tècniques aprovades; validació empírica pendent F6/F7 |
| 3 | 75 arquetips | CLOSED_WITH_TRACKED_DEBT | Matrius completes i aprovades |
| 4 | 36 atributs | CLOSED_WITH_TRACKED_DEBT | Definicions, escales i traducció funcional aprovades |
| 5 | OVR/POT | CLOSED_WITH_TRACKED_DEBT | Rating System 1.0 aprovat; contrast empíric F6/F7 pendent |
| 6 | Golden Dataset | IN_PROGRESS | Pla aprovat; F6.1 inventari autoritzat |
| 7 | Protocol universal | PENDING | Validació executable, proves i traçabilitat |
| 8 | Recalibratge 2008/09 | PENDING | 324 participacions revisades, regressions i artefacte regenerat |
## Governança
APPROVED: decisió explícita; REVIEWED: referència revisada; DRAFT: proposta; MISSING: original absent; CONFLICT: criteris incompatibles pendents de resolució. No elevar una proposta a cànon. Registrar decisió, font, data, camp, abast i substitucions al registre de governança. Cada fase actualitza aquest índex i deixa proves verificables. No alterar perfils aprovats sense decisió explícita. Vegeu [inventari F0](phase-00-inventory.md) i [registre de buits](phase-00-gaps.json).

## Punt de continuïtat
[Base mestra F0 v0.1](MASTER_BASELINE.md) és l'entrada obligatòria a F1. Tancament documental amb deute explícit, no recuperació exhaustiva. Reconstrucció F3 pendent de validació. [Auditoria de correccions](phase-00-correction-audit.json), [camps confirmats](confirmed-field-baseline.json), [conflictes](conflict-register.json).

## Fase 1 · v1.0 aprovada
[Principis universals](UNIVERSAL_PRINCIPLES.md) · [27 regles](universal-rules.json) · [27 casos d'acceptació](phase-01-acceptance-cases.json) · [6 grups aprovats](phase-01-review.json). 7 regles heretades i 20 aprovades explícitament (DEC-034–039), P01–P06 sense observacions. C01/G03 resolts en precedència general; C02/C03/C10 pendents F2. F1 tancada documentalment i F2 preparada. No s'han executat proves esportives ni compilació.

## Fase 2 · CLOSED_WITH_TRACKED_DEBT
[Contracte d'entrada F2](phase-02-entry.md). Bloc 2.1 aprovat (DEC-040); bloc 2.2 aprovat i tancat; bloc 2.3 aprovat i tancat; bloc 2.4 aprovat i tancat; bloc 2.5 aprovat i tancat; la matriu completa 1.0 està aprovada DEC-065–068, amb deute de validació.

[Identitats posicionals](POSITION_IDENTITIES.md) · [5 posicions, 10 fronteres, 75 codis referenciats](position-identities.json) · [18 referències confirmades i 12 casos sintètics](phase-02-1-cases.json). F2.1 APPROVED (DEC-040), F2.2 CLOSED; cap canvi de fitxes. Validació final de la matriu a F2.7.

[Viabilitat física](PHYSICAL_VIABILITY.md) · [matriu aprovada](physical-matrix.json) · [auditoria de 594 assignacions](phase-02-2-audit.json). Restricció P aprovada DEC-042, franges DEC-041, pes contextual DEC-043. Auditoria RC1: 65 E/R, cap X. C02/C10/G04 resolts; C03 parcial. [Validació final](phase-02-2-review.json): F01–F04 aprovats (DEC-041–044). F2.3 CLOSED; F2.4 CLOSED; F2.5 CLOSED; F2.6 CLOSED_WITH_TRACKED_DEBT; F2.7 CLOSED.

## Política transversal de referències (DEC-045)
[reference-policy.json](reference-policy.json): només camps de conversions explícitament validades com a exemples positius. Proves antigues i conversions provisionals són exclusivament material d'auditoria/recalibratge. La llista inicial conservadora conté 18 camps amb decisió documentada, no és exhaustiva. Els 39 flags de confirmació no equivalen a 39 aprovacions documentades. Aplica també a les referències il·lustratives de documents anteriors: no reutilitzar si no compleixen la política. No s'alteren fitxes ni catàlegs.

## F2.3 · v1.0 aprovada
[Matriu funcional](FUNCTIONAL_FIT.md) · [registre estructurat](functional-matrix.json) · [casos sintètics](phase-02-3-cases.json). 10 dimensions, 40 indicadors, 50 relacions qualitatives, 15 rutes descriptives i 20 casos sintètics. 8 comprovacions estructurals/físiques satisfactòries, no classificació funcional executada. DEC-045 aplicada: cap exemple individual ni ajust sobre conversions provisionals. M01–M04 aprovats (DEC-046–049), sense observacions. [Validació](phase-02-3-review.json). F2.4 definirà agregació, pesos, marges i incertesa; F2.5 polivalència. No canvis de fitxes; governança actualitzada.

## F2.4 · v1.0 aprovada
[Contracte d'entrada de puntuació](phase-02-4-entry.md). DEC-045 vinculant; C03 parcial. [Especificació](POSITION_SCORING.md) · [configuració](position-scoring.json) · [casos](phase-02-4-cases.json) · [resultats](phase-02-4-results.json) · [prototip](prototype/position-scoring.mjs). 28/28 hipòtesis, 23/23 invariants i 249/252 coincidències de sensibilitat, proves sintètiques no empíriques. Q01–Q04 aprovats (DEC-050–053), sense observacions. [Validació](phase-02-4-review.json). Fórmula i pesos aprovats, no validació empírica. F2.5 CLOSED; F2.6 CLOSED_WITH_TRACKED_DEBT; F2.7 CLOSED.

## F2.5 · v1.0 aprovada
[Contracte d'entrada de polivalència](phase-02-5-entry.md). [Especificació](POSITION_VERSATILITY.md) · [configuració](position-versatility.json) · [casos](phase-02-5-cases.json) · [resultats](phase-02-5-results.json) · [prototip](prototype/position-versatility.mjs). 31/31 casos i 28/28 invariants, 267/279 coincidències en sensibilitat; verificació de relectura. V01–V04 aprovats (DEC-054–057), [validació](phase-02-5-review.json); no validació empírica ni modificació de F2.4. DEC-045 vinculant; C03 parcial. F2.6 CLOSED_WITH_TRACKED_DEBT; F2.7 CLOSED.

## F2.6 · contrast parcial
[Contracte de contrast independent](phase-02-6-entry.md) · [manifest congelat](phase-02-6-freeze.json). 5 etiquetes posicionals explícitament documentades inicials; mostra nova proposada i regressions separades. Execució parcial: 25 expedients REAL, 0/25 recomanacions; no precisió calculable. F2.7 CLOSED.

[Informe F2.6](PHASE_02_6_CONTRAST.md) · [prediccions congelades](phase-02-6-predictions.json) · [contrast](phase-02-6-contrast.json) · [revisió](phase-02-6-review.json). 13 blobs verificats, 59/59 casos i 51/51 comprovacions; 43/1075 selectors codificats en expedients parcials. F2.6 tancada amb deute després de F2.6-B; no validació empírica ni canvi de fitxes. C03 parcial.

## F2.6-B · recontrast dirigit executat
[Informe](PHASE_02_6B_CONTRAST.md) · [referències explícites DEC-058–060](phase-02-6b-user-labels.json) · [expedients](phase-02-6b-dossiers.json) · [prediccions](phase-02-6b-predictions.json) · [contrast](phase-02-6b-contrast.json) · [revisió](phase-02-6b-review.json). 9 casos, 10→25 selectors de 387, 0 recomanacions; 4 superen mínim, 9 no superen marge. Els 3 senyals corregits coincideixen amb principals aprovades, prova dirigida no cega. 13 blobs originals intactes; 6 comprovacions agregades i 5 fixtures de priorització. F2.6 tancada amb deute DEC-064; F2.7 CLOSED. Contracte de traducció, investigació dirigida i doble canal aprovats DEC-061–063. No canvi de fitxes ni del classificador.

## Tancament aprovat · 2026-11-28
DEC-061–064: contracte de traducció funcional, investigació dirigida i doble canal aprovats; F2.6 CLOSED_WITH_TRACKED_DEBT; F2.7 CLOSED. [Registre de validació](phase-02-6b-review.json) · [sis deutes oberts](phase-02-validation-debt.json) · [contracte F2.7](phase-02-7-entry.md). La validació empírica no està acreditada. Contrast independent F6/F7 abans F8; C03 continua PARTIAL. Cap canvi de fórmules, classificadors, fitxes o catàlegs.

## F2.7 · Position Assignment 1.0 — APPROVED
[Document mestre](POSITION_ASSIGNMENT.md) · [índex versionat](position-matrix.json) · [contracte de traducció i doble canal](position-assignment-contract.json) · [prototip](prototype/position-assignment.mjs) · [suite integral](prototype/test-position-assignment.mjs) · [regressions](phase-02-7-regressions.json) · [resultats](phase-02-7-results.json) · [revisió](phase-02-7-review.json). 13/13 blobs originals intactes; 59/59 regressions, 51/51 invariants originals, 5/5 casos de priorització; 28/28 casos integrals nous i 8/8 invariants addicionals (inclou 8/8 consultes de referències aprovades). Implementació aprovada de DEC-061–063 (DEC-065–068); cap canvi numèric. Senyal exploratori amb nucli acreditat, proposta experta pendent de ratificació, candidatura computacional separada, discrepàncies i protecció de camps; sortides només lectura. Els sis deutes D26-01–06 i C03 parcial continuen oberts; no validació empírica ni publicació. C27-01–04 aprovats (DEC-065–068). F3 READY. No canvi de fitxes, catàlegs ni main.

## Tancament final F2 · 2026-11-28
C27-01–04 aprovats sense observacions (DEC-065–068). Position Assignment 1.0 APPROVED; F2.7 CLOSED; F2 CLOSED_WITH_TRACKED_DEBT; F3 READY. [Validació](phase-02-7-review.json) · [matriu](position-matrix.json) · [contracte F3](phase-03-entry.md). 21 pins RC1 verificats abans d'actualitzar metadades; fórmules, codi i resultats conservats. Sis deutes D26-01–06 oberts i C03 PARTIAL. Contrast independent F6/F7 abans F8; cap publicació automàtica ni validació empírica inferida. 75 noms/codis i perfils descriptius existents, 2/75 files de cadascuna de les dues matrius; 146 files mancants G01/G02 pendents de recuperació o reconstrucció candidata a F3. No canvi de catàlegs, fitxes, HTML ni main.

## F3.1 · Inventari i contracte identitari 1.0-RC1 — REVIEW_REQUIRED
[Inventari](phase-03-1-inventory.json) · [Contracte identitari](ARCHETYPE_IDENTITY_CONTRACT.md) · [Revisió](phase-03-1-review.json). 75/75 codis i perfils, 221 connexions vàlides, 129 referències audit-only per defecte (28 pilot, 101 contrast), 146 files mancants G01/G02. 9/9 comprovacions estructurals, no validació empírica. A31-01–04 pendents d'aprovació; F3.2 després de ratificació. Catàlegs i fitxes intactes; F2 i deutes preservats.

## F3.1 · Tancament aprovat 2026-11-28
A31-01–04 aprovats sense observacions (DEC-069–072). [Contracte identitari 1.0](ARCHETYPE_IDENTITY_CONTRACT.md) · [Inventari aprovat](phase-03-1-inventory.json) · [Validació](phase-03-1-review.json) · [Entrada F3.2](phase-03-2-entry.md). F3.1 CLOSED; F3.2 READY; F3 IN_PROGRESS. Quatre pins de fonts verificats; 9/9 comprovacions estructurals originals, no validació empírica ni ratificació individual. 146 files G01/G02 pendents; D26-01–06 oberts i C03 PARTIAL. No canvi de catàlegs, fitxes, HTML ni main.

## F3.2 · Identitats BA i ES 1.0-RC1 — REVIEW_REQUIRED
[Identitats](phase-03-2-identities.json) · [Fronteres](PHASE_03_2_BOUNDARIES.md) · [Casos](phase-03-2-cases.json) · [Revisió](phase-03-2-review.json). 30/30 identitats, 91 connexions originals revisades (33 no recíproques), 30 fronteres dirigides prioritzades (20 parelles), 44 referències audit-only, 64 casos sintètics especificats no executats, 10/10 i 4/4 controls estructurals. A32-01–04 pendents d'aprovació; F3.3 encara PENDING. No canvis de catàlegs, fitxes, HTML ni main; F6/F7 contrast empíric pendent.

## F3.2 · Tancament aprovat 2026-11-28
A32-01–04 aprovats DEC-073–076; tres blobs RC1 verificats i preservats. [Revisió aprovada](phase-03-2-review.json) · [Entrada F3.3](phase-03-3-entry.md). F3.2 CLOSED; F3.3 autoritzada directament. No validació empírica.

## F3.3 · Identitats AL/AP/P 1.0-RC1 — REVIEW_REQUIRED
[Identitats](phase-03-3-identities.json) · [Fronteres](PHASE_03_3_BOUNDARIES.md) · [Casos](phase-03-3-cases.json) · [Revisió](phase-03-3-review.json). 45/45 identitats, 130 connexions originals (48 no recíproques), 45 prioritats dirigides (32 parelles), 85 referències audit-only, 100 casos especificats no executats, 12/12 i 7/7 comprovacions estructurals. Total F3.2/F3.3: 75/75 identitats, 221 connexions, 129 referències, 52 parelles prioritzades, 164 casos especificats. A33-01–04 pendents; F3.4 PENDING. DEC-042 vinculant, D26-01–06 oberts i C03 PARTIAL. No canvis de catàlegs, fitxes, HTML ni main.

## F3.3 · Tancament aprovat 2026-11-28
A33-01–04 aprovats sense observacions (DEC-077–080). [Revisió aprovada](phase-03-3-review.json) · [Entrada F3.4](phase-03-4-entry.md). F3.3 CLOSED; F3.4 READY; F3 IN_PROGRESS. Sis blobs F3.2/F3.3 verificats i preservats; 75/75 identitats metodològiques aprovades, 164 casos especificats no executats, 33/33 controls estructurals originals. G01: 365 cel·les comparatives mancants; G02: 73 files d'encaix mancants. D26-01–06 oberts, C03 PARTIAL. No validació empírica, ni canvi de catàlegs, fitxes, HTML o main.

## F3.4 · Matriu comparativa 1.0-RC1 — REVIEW_REQUIRED
[Matriu](phase-03-4-comparison.json) · [Especificació](ARCHETYPE_COMPARISON.md) · [Auditoria](phase-03-4-audit.json) · [Revisió](phase-03-4-review.json). 75×5=375 cel·les, 10 originals preservades i 365 reconstruïdes candidates; G01 originals absents, recuperació limitada. 52 parelles contrastades (10 vectors idèntics), 221 connexions, 44 vectors diferents, 16 grups de coincidència. 9/9 i 5/5 controls estructurals. A34-01–04 pendents; F3.5 PENDING. G02 pendent; no validació empírica ni canvis de catàleg, fitxes, HTML o main.

## F3.4 · Tancament aprovat 2026-11-28
A34-01–04 aprovats DEC-081–084; G01 resolt per reconstrucció ratificada, originals absents. [Revisió](phase-03-4-review.json) · [Entrada F3.5](phase-03-5-entry.md). F3.4 CLOSED; F3.5 autoritzada.

## F3.5 · Matriu d'encaix 1.0-RC1 — REVIEW_REQUIRED
[Matriu](phase-03-5-fit.json) · [Especificació](ARCHETYPE_FIT.md) · [Auditoria](phase-03-5-audit.json) · [Revisió](phase-03-5-review.json). 75 files, 2 originals preservades, 73 reconstruïdes; 718 relacions, 35 codis, M2 exclòs. 60/30/10 candidat, mitjanes per grup, intervals i cobertura amb desconeguts. 10/10 controls estructurals i 8/8 proves aritmètiques; 52 parelles, 74 signatures, 1 coincidència completa AP-14/P-13. A35-01–04 pendents; G02 pendent de ratificació; F3.6 PENDING. No classificador, validació empírica ni modificació de catàlegs, fitxes, HTML o main.

## F3.5 · Tancament aprovat
DEC-085–088, G02 resolt per reconstrucció ratificada; F3.5 CLOSED.

## F3.6 · Tancament tècnic amb deute — 2026-11-28
[Contracte](ARCHETYPE_ASSIGNMENT.md) · [Resultats](phase-03-6-results.json) · [Revisió](phase-03-6-review.json) · [Entrada F3.7](phase-03-7-entry.md). DEC-089 autoritzat per l'usuari. 192/192 proves sintètiques adaptades, 9/9 combinacions de sensibilitat (675 execucions), 14/14 pins. F3.6 CLOSED_WITH_TRACKED_DEBT; F3.7 READY. D36-01–04 i D26-01–06 oberts, C03 PARTIAL; Node i integració F2 end-to-end pendents F3.7; cap validació empírica ni publicació.

## F3.7 · Consolidació integral 1.0-RC1 — REVIEW_REQUIRED
[Sistema mestre](ARCHETYPE_SYSTEM.md) · [Índex](phase-03-7-consolidation.json) · [Integració](phase-03-7-integration.json) · [Deutes](phase-03-validation-debt.json) · [Revisió](phase-03-7-review.json). 346/346 regressions, 449/449 integracions F2→F3, 12/12 controls estructurals, 35/35 verificacions de pins, 9/9 configuracions de sensibilitat. D36-03 PARTIAL: Node CLI pendent; 9 altres deutes oberts, C03 PARTIAL. A37-01–04 pendents; F3 IN_PROGRESS, F4 PENDING fins aprovació explícita. No validació empírica ni publicació, cap canvi de catàlegs, fitxes, HTML o main.

## F3.7 · Tancament definitiu aprovat 2026-11-28
DEC-090–093, A37-01–04 aprovats sense observacions; onze blobs verificats i preservats. [Revisió aprovada](phase-03-7-review.json) · [Deutes](phase-03-validation-debt.json) · [Entrada F4](phase-04-entry.md). F3.7 CLOSED; F3 CLOSED_WITH_TRACKED_DEBT; F4 READY. Nou deutes OPEN, D36-03 PARTIAL (Node CLI pendent), C03 PARTIAL. No validació empírica ni autorització de publicació; F8 subjecte a F6/F7 i resolució o acceptació explícita dels residuals. F4 preparada en set subfases, no executada.

## F4.1 · Inventari i contracte universal 1.0-RC1 — REVIEW_REQUIRED
[Inventari](phase-04-1-inventory.json) · [Contracte](ATTRIBUTE_CONTRACT.md) · [Casos](phase-04-1-cases.json) · [Revisió](phase-04-1-review.json). 36 codis preservats, 718 dependències, 35 elegibles, 6 indicacions històriques específiques, 12/12 controls estructurals, 24 casos especificats no executats. A41-01–04 pendents. M2 separació semàntica candidata, exclusió OVR F5; G05 CONFLICT, C09 PARTIAL, G08 MISSING. F4 IN_PROGRESS; F4.2 PENDING. No valoracions, ancoratges, canvis de catàleg ni publicació.

## F4.1 · Tancament aprovat
DEC-094–097, contracte universal aprovat, M2 semànticament separat; G05 PARTIAL, C09 PARTIAL, G08 MISSING. F4.1 CLOSED; F4.2/F4.3 autoritzades conjuntament.

## F4.2/F4.3 · Definicions funcionals 1.0-RC1 — REVIEW_REQUIRED
[Entrada](phase-04-2-3-entry.md) · [Tir i finalització](phase-04-2-attributes.json) · [Creació i defensa](phase-04-3-attributes.json) · [Document mestre](ATTRIBUTE_FUNCTIONS_42_43.md) · [Casos](phase-04-2-3-cases.json) · [Revisió](phase-04-2-3-review.json). 26 fitxes, 490 relacions d'encaix preservades, 10/10 controls de definició conjunts, 5/5 controls de casos, 6/6 controls de consolidació; 68 casos especificats no executats. A42-01–03, A43-01–03 i A423-01 pendents. F4.4 PENDING. No ancoratges, valoracions, validació empírica ni modificació de catàlegs, fitxes, HTML o main.

## F4.2/F4.3 · Tancament aprovat
DEC-098–104; 26 definicions ratificades, F4.2 CLOSED, F4.3 CLOSED. F4.4 autoritzada directament.

## F4.4 · Rebot, atletisme i mentals/potencial 1.0-RC1 — REVIEW_REQUIRED
[Entrada](phase-04-4-entry.md) · [Fitxes](phase-04-4-attributes.json) · [Document](ATTRIBUTE_FUNCTIONS_44.md) · [Casos](phase-04-4-cases.json) · [Revisió](phase-04-4-review.json). 10 fitxes (9 capacitats i M2 projecció), 228 relacions preservades; cobertura global 36/36 i 718 relacions. 12/12 controls definició, 5/5 casos, 6/6 consolidació; 38 casos nous, 130 acumulats especificats no executats. A44-01–04 pendents. F4.5 PENDING. M1 agregació pendent F4.5, M2 horitzó/escala/POT/OVR F5, G05/C09 PARTIAL i G08 pendent; deutes D26/D36 i C03 preservats. No canvis de catàleg, fitxes, HTML o main.

## F4.4 · Tancament aprovat
DEC-105–108, 36 definicions funcionals ratificades; F4.4 CLOSED, F4.5 autoritzada.

## F4.5 · Escales i ancoratges 1.0-RC1 — REVIEW_REQUIRED
[Entrada](phase-04-5-entry.md) · [Ancoratges](phase-04-5-anchors.json) · [Contracte](ATTRIBUTE_ANCHORS.md) · [Casos](phase-04-5-cases.json) · [Revisió](phase-04-5-review.json). 10 bandes disjuntes, 175 ancoratges de 35 capacitats, M1 mitjana igualitària candidata, M2 diferit F5. 10/10 controls, 6/6 controls de casos, 105/105 comprovacions aritmètiques, 195 casos nous i 325 acumulats especificats no executats com a motor. A45-01–04 pendents, F4.6 PENDING. No calibratge empíric, notes reals ni OVR/POT; G05/C09 PARTIAL, G08 pendent. Catàlegs, fitxes, HTML i main intactes.

## F4.5 · Tancament aprovat
DEC-109–112; escala, 175 ancoratges i M1 igualitari ratificats; F4.5 CLOSED; F4.6 autoritzada.

## F4.6 · Motor d'atributs 1.0-RC1 — REVIEW_REQUIRED
[Entrada](phase-04-6-entry.md) · [Configuració](phase-04-6-config.json) · [Motor](prototype/attribute-assignment.mjs) · [Proves](prototype/test-attribute-assignment.mjs) · [Resultats](phase-04-6-results.json) · [Contracte](ATTRIBUTE_ASSIGNMENT.md) · [Revisió](phase-04-6-review.json). 215/215 proves en V8 (170 ancoratges i 45 funcionament), Node CLI pendent. Consumidor de comparacions humanes estructurades, no traducció semàntica automàtica; 325 casos documentals no completament mapats/executats. Autoritat externa de confiança necessària, cap etiqueta individual real aprovada. M1, intervals F3, doble canal i abstenció. G08 parcial proposat, G05/C09 PARTIAL; D26/D36 i C03 preservats. A46-01–04 pendents; F4.7 PENDING. No canvis de catàlegs, fitxes, HTML o main.

## F4.6 · Tancament aprovat 2026-11-28
DEC-113–116; cinc blobs verificats i preservats, resultats 215/215 verificats sense reexecució. [Revisió aprovada](phase-04-6-review.json) · [Entrada F4.7](phase-04-7-entry.md). F4.6 CLOSED_WITH_TRACKED_DEBT; F4.7 READY; F4 IN_PROGRESS. G08 PARTIAL, G05/C09 PARTIAL; Node CLI, correspondència de 325 casos, regressions i contrast empíric pendents. No publicació.

## F4.7 · Tancament definitiu autoritzat 2026-11-28
DEC-117–120. [Attribute System 1.0](ATTRIBUTE_SYSTEM.md) · [Revisió](phase-04-7-review.json) · [Deutes](phase-04-validation-debt.json) · [Entrada F5](phase-05-entry.md). F4.7 CLOSED_WITH_TRACKED_DEBT; F4 CLOSED_WITH_TRACKED_DEBT; F5 READY. 1010/1010 regressions, 9/9 sensibilitats, 215/215 patch, 567/567 integració corregida (508/567 inicial). 325 casos inventariats (190 analogies parcials, 135 documentals); 16 deutes (14 OPEN,2 PARTIAL). Node CLI, autenticació i contrast empíric pendents. Motor 1.0.1 preserva original; no publicació.

## F5.1 · Inventari i contracte universal OVR/POT 1.0-RC1 — REVIEW_REQUIRED
[Inventari](phase-05-1-inventory.json) · [Contracte](RATING_CONTRACT.md) · [Casos](phase-05-1-cases.json) · [Revisió](phase-05-1-review.json). 324 participacions, 648 camps, 13 OVR aprovats DEC-016, 0 POT allowlisted, 8 flags sense decisió vinculada, 90 camps històrics/revisats audit-only; M2=POT 324/324 observació no regla. 10/10 controls inventari, 4/4 casos, 28 casos especificats no executats. A51-01–04 pendents; F5 IN_PROGRESS, F5.2 PENDING. G06 MISSING, G07 CONFLICT, C04/C08 OPEN, C05/C09/G05/G08 PARTIAL; 16 deutes preservats. No fórmules, pesos, sostre, notes noves ni publicació. Catàlegs, fitxes, HTML i main intactes.

## F5.1 · Tancament aprovat 2026-11-28
DEC-121–124; tres blobs verificats i preservats. [Revisió aprovada](phase-05-1-review.json) · [Entrada F5.2](phase-05-2-entry.md). F5.1 CLOSED; F5.2 READY; F5 IN_PROGRESS. C05 política conceptual ratificada, implementació pendent; C08 modes ratificats, POT F5.5 pendent. 13 OVR aprovats, 0 POT allowlisted; 28 casos especificats no executats; 16 deutes preservats. No canvis de fitxes ni publicació.

## F5.2 · Escala OVR i ancoratges 1.0-RC1 — REVIEW_REQUIRED
[Escala](phase-05-2-scale.json) · [Contracte](OVR_SCALE.md) · [Casos](phase-05-2-cases.json) · [Revisió](phase-05-2-review.json). Domini 0–97 candidat; 0–96 ordinari, 97 reservat, 98/99 fora OVR. 10 bandes, 50 ancoratges sintètics (10 per posició), 13 OVR aprovats, 1 amb posició ratificada, 8 camps candidats i 6 H07 audit-only; cap nova ratificació individual. 16/16 controls, 100/100 comprovacions de domini, 70 casos nous (98 acumulats) no executats semànticament. A52-01–04 pendents, ratificacions individuals opcionals separades, F5.3 PENDING; C04 candidat, G07 CONFLICT fins ratificació i resolució POT. 16 deutes preservats. No canvis de fitxes, catàlegs, HTML o main.

## F5.2 · Tancament aprovat 2026-11-28
DEC-125–128; tres blobs verificats i preservats. [Revisió aprovada](phase-05-2-review.json) · [Entrada F5.3](phase-05-3-entry.md). F5.2 CLOSED; F5.3 READY. Escala 0–97, 96 ordinari, 97 reservat, 50 ancoratges normatius. C04 RESOLVED normativament; G07 PARTIAL fins F5.5. 13 OVR previs, 0 POT allowlisted; cap ratificació individual opcional. 98 casos F5 documentals, 16 deutes preservats. No publicació.

## F5.3 · Matriu de ponderacions OVR 1.0-RC1 — REVIEW_REQUIRED
[Matriu](phase-05-3-weights.json) · [Contracte](OVR_WEIGHTS.md) · [Diagnòstics](phase-05-3-diagnostics.json) · [Casos](phase-05-3-cases.json) · [Revisió](phase-05-3-review.json). 175 pesos normatius, 5 vectors exactes de 10.000 punts bàsics, 35 capacitats; exclusió M2 candidata. 16/16 controls, 420/420 comprovacions aritmètiques, 8 perfils sintètics i 14 grups d'exposició combinada; 24 casos semàntics especificats no executats (122 acumulats F5). Índex diagnòstic no OVR, especialistes i calibratge F5.4/F6 pendents. A53-01–04 pendents, F5.4 PENDING. G06 pendent ratificació de reconstrucció, G05/C09/G07 PARTIAL; 16 deutes preservats. No canvis de fitxes, catàlegs, HTML o main, ni publicació.

## F5.3 · Tancament aprovat 2026-11-28
DEC-129–132; quatre blobs verificats. F5.3 CLOSED_WITH_TRACKED_DEBT; F5.4 READY. G06 RESOLVED normativament, G05/C09 PARTIAL fins POT. [Revisió](phase-05-3-review.json) · [Entrada F5.4](phase-05-4-entry.md). 16 deutes preservats; no publicació.

## F5.4 · Motor matemàtic OVR 1.0-RC1 — REVIEW_REQUIRED
[Configuració](phase-05-4-config.json) · [Motor](prototype/ovr-assignment.mjs) · [Proves](phase-05-4-results.json) · [Contracte](OVR_ENGINE.md) · [Revisió](phase-05-4-review.json). Tres models, B per trams candidat, 1054/1054 proves V8, 8 comparadors sintètics. 35 punts admissibles, intervals sense imputació, extrems 0/95/96 amb contrast, 97 exclusivament ratificat. No calibratge empíric, Node CLI, autenticació ni integració directa completa. A54-01–04 pendents; F5.5 PENDING. 16 deutes preservats. No canvis fitxes, catàlegs, HTML o main.

## F5.4 · Tancament aprovat 2026-11-28
DEC-133–136; cinc blobs verificats. F5.4 CLOSED_WITH_TRACKED_DEBT; F5.5 READY. [Revisió](phase-05-4-review.json) · [Entrada F5.5](phase-05-5-entry.md). 1054/1054 proves tècniques; 16 deutes preservats. No publicació.

## F5.5 · Sistema POT i desenvolupament 1.0-RC1 — REVIEW_REQUIRED
[Configuració](phase-05-5-config.json) · [Motor](prototype/pot-assignment.mjs) · [Contracte](POT_SYSTEM.md) · [Resultats](phase-05-5-results.json) · [Casos](phase-05-5-cases.json) · [Revisió](phase-05-5-review.json). POT sostenible futur amb sòl OVR, horitzó mòbil candidat 10 anys, tres escenaris, modes temporals, M2 alias derivat candidat; llegat preservat. 510/510 proves V8, 24 casos semàntics especificats no executats (146 acumulats F5). Cap calibratge empíric, fites OVR human-coded, Node CLI i integració completa pendents. A55-01–04 pendents; F5.6 PENDING. 16 deutes preservats. No canvis de fitxes, catàlegs, HTML o main, ni publicació.

## F5.5 · Tancament aprovat 2026-11-28
DEC-137–140; sis blobs verificats. [Revisió](phase-05-5-review.json) · [Entrada F5.6](phase-05-6-entry.md). F5.5 CLOSED_WITH_TRACKED_DEBT; F5.6 READY. 510/510 proves registrades; 16 deutes preservats; no publicació.

## F5.6 · Prototip integrat 1.0-RC1 — REVIEW_REQUIRED
[Contracte](CCS_INTEGRATION.md) · [Motor](prototype/ccs-conversion.mjs) · [Autoritat](prototype/ccs-authority.mjs) · [Proves](phase-05-6-results.json) · [Regressions](phase-05-6-regressions.json) · [Revisió](phase-05-6-review.json). 42 pins verificats, 310/310 proves integrals i 3365/3365 regressions V8 adaptades; 75/75 arquetips, 13/13 OVR protegits, 0 POT aprovats. Node CLI i contrast empíric pendents. A56-01–04 pendents, F5.7 PENDING, 16 deutes preservats. No publicació.

## F5.6 · Tancament aprovat 2026-11-28
DEC-141–144; 13 blobs verificats. [Revisió](phase-05-6-review.json) · [Entrada F5.7](phase-05-7-entry.md). F5.6 CLOSED_WITH_TRACKED_DEBT; F5.7 READY. 310/310 proves integrals i 3365/3365 regressions registrades. 16 deutes preservats; no publicació.

## F5.7 · Rating System 1.0-RC1 — REVIEW_REQUIRED
[Sistema mestre](RATING_SYSTEM.md) · [Consolidació](phase-05-7-consolidation.json) · [Traçabilitat](phase-05-7-case-traceability.json) · [Reexecució](phase-05-7-replay.json) · [Deutes](phase-05-validation-debt.json) · [Entrada F6](phase-06-entry.md) · [Revisió](phase-05-7-review.json). 24 decisions, 34 lliurables i 42 pins verificats; 310/310 reexecució V8 i 21/21 controls, 3365/3365 regressions F5.6 verificades documentalment. 146 casos: 39 analogies parcials, 107 documentals, 0 semàntics certificats. 16 deutes heretats + 8 workstreams F5 vinculats. C08/G07 RESOLVED normativament; C05/C09/G05 PARTIAL. A57-01–04 pendents, F5 IN_PROGRESS, F6 PENDING. No publicació.

## F5.7 · Tancament aprovat 2026-11-29
DEC-145–148; 8 blobs verificats. [Revisió](phase-05-7-review.json) · [Sistema mestre](RATING_SYSTEM.md) · [Deutes](phase-05-validation-debt.json) · [Entrada F6](phase-06-entry.md). F5.7 i F5 CLOSED_WITH_TRACKED_DEBT; Rating System 1.0 APPROVED. F6 PLANNING per ordre explícita: pla detallat abans d'executar; F6.1 NOT_STARTED. 24 entrades de deute vinculades; cap publicació.

## F6 · Pla director 0.1 — PROPOSED
[Pla detallat](GOLDEN_DATASET_PLAN.md) · [Configuració candidata](phase-06-plan.json). F6 PLANNING, F6.1–6.7 NOT_STARTED. Proposta de dimensionament 180 grups de jugador, 220 expedients, 30 casos límit potencialment solapats; partició per grup, independència i congelació; F6.2 confirmarà segons evidència. P6-01–04 pendents. No recollida ni etiquetatge, no publicació.

## Pla director F6 · APPROVED 2026-11-29
DEC-149–152; [pla](GOLDEN_DATASET_PLAN.md) i [configuració](phase-06-plan.json). F6.1 READY; F6.2–6.7 NOT_STARTED. No canvis de fitxes.

## F6.1 · Inventari Golden Dataset 1.0-RC1 — REVIEW_REQUIRED
[Informe](GOLDEN_DATASET_INVENTORY.md) · [Inventari](phase-06-1-inventory.json) · [Directori](golden-dataset/) · [Revisió](phase-06-1-review.json). 324 participacions / 323 jugadors; 12960 camps auditats, 18 aprovats al pilot + 3 caseId; 39 flags, 16 correccions, 9 marques parcials. 27 casos H02 nous recuperats audit-only; 463 files candidates no seleccionades; 28/28 comprovacions estàtiques. 296 conversions sense sourceId, 28 amb ID no registrat; 324 fonts de participació resoltes. A61-01–04 pendents. No labels nous, F6.2 NOT_STARTED.

## F6.1 · Tancament aprovat 2026-11-29
DEC-153–156; 10 lliurables verificats. F6.1 CLOSED_WITH_TRACKED_DEBT; F6.2 READY. 463 files candidates de procedència, no mostra independent. [Entrada F6.2](phase-06-2-entry.md).

## F6.2 · Mostreig 1.0-RC1 — REVIEW_REQUIRED
[Protocol](GOLDEN_DATASET_SAMPLING.md) · [Config](phase-06-2-config.json) · [Resultats](phase-06-2-results.json) · [Revisió](phase-06-2-review.json). 180 grups, 220 expedients, 108/27/45 grups, 30 casos límit, 24 expedients pilot, 15 reserves. 45 holdout candidats, 0 acreditats. 146 casos F5 + 634 files prèvies traçades, 24 deutes mapats. 23 controls estàtics superats. F6.3 NOT_STARTED; cap etiqueta ni predicció.

## F6.2 · Tancament aprovat 2026-11-29
DEC-157–160; 11 pins verificats. F6.2 CLOSED_WITH_TRACKED_DEBT; F6.3 READY (només primer lot de 24). [Revisió](phase-06-2-review.json) · [Entrada F6.3](phase-06-3-entry.md). Holdout candidat en quarantena; 24 deutes oberts; sense labels ni prediccions.

## F6.3 · Lot experimental L01 — REVIEW_REQUIRED_PARTIAL
[Informe](GOLDEN_DATASET_PILOT_L01.md) · [Resultats](phase-06-3-l01-results.json). 24/24 expedients amb evidència inicial parcial, 0 complets; 60 registres de font, 13/13 controls JS. F6.3 IN_PROGRESS; no etiquetatge, prediccions, holdout ni escalar fins revisió. No temps individual instrumentat ni validació empírica.

## F6.3 · L01B — REVIEW_REQUIRED_PARTIAL
[Informe](GOLDEN_DATASET_PILOT_L01B.md) · [Resultats](phase-06-3-l01b-results.json). 24/24 expedients amb recerca addicional, 60 fonts actives, 13 hipòtesis funcionals de cinc camps, 14/14 controls. L01 preservat; fonts prèvies no recuperades excloses de vista activa. 0 preparats per etiquetar/congelar; no escalat, no holdout, no publicació.

## F6.3 · L01C — Expedients mestres 1.0-RC1
[Informe](GOLDEN_DATASET_PILOT_L01C.md) · [Contracte](golden-dataset/dossiers/master-dossier-contract.json) · [Resultats](phase-06-3-l01c-results.json). 5/5 expedients mestres parcials, 26 fonts, 24 observacions, 20/20 controls JS. REVIEW_REQUIRED_PARTIAL; 0 congelables, no labels/prediccions, holdout intacte. A63C-01–03 pendents; no escalat automàtic.

## F6.3 · L01C aprovada i L01D — 2026-11-29
DEC-161–163; [contracte 1.0](golden-dataset/dossiers/master-dossier-contract.json). [Dataset pilot](golden-dataset/dossiers/f63-l01d-pilot-master.jsonl) · [Resultats i preflight](phase-06-3-l01d-results.json). 24/24 estructures mestres, 19 migracions documentals sense nova recerca, 14/14 controls, 5 preflights físics, 0 conversions integrals executades. F6.3 IN_PROGRESS, F6.4 NOT_STARTED; no holdout ni publicació.

## F6.3 · E01 — Experimental Full Conversion · 2026-11-29
[Resultats](phase-06-3-e01-results.json) · [Entrades](golden-dataset/experiments/f63-e01-inputs.json) · [Sortides](golden-dataset/experiments/f63-e01-outputs.json) · [Fonts](golden-dataset/sources/f63-e01-sources.json) · [Control sintètic](golden-dataset/experiments/f63-e01-synthetic-control.json). 5 casos reals, 3 sensibilitats, 5 repeticions; 42/42 controls reals i 3/3 controls sintètics. V8 adaptat, 24/24 pins de dependències consumides; no Node natiu. 0 conversions integrals reals; C1 Beckham 70–99 provisional, resta no informatius; Mølby elegibilitat pendent. Control T01: BA, BA-01, 35 atributs, OVR85/POT89/M2=89, només sintètic. No F6.4, no holdout, cap publicació o resolució de deutes.

## F6.3-R · CCS 2.0 — Pla director aprovat i R0 executada · 2026-11-29
DEC-164–167. [Pla](CCS_2_0_REFORM_PLAN.md) · [Auditoria R0](F63_REFORM_AUDIT.md) · [Resultats i mapa](phase-06-3-r0-results.json) · [Replay](golden-dataset/experiments/f63-r0-baseline-replay.json) · [Runner Node pendent](prototype/replay-f63-e01-baseline.mjs). R0 REVIEW_REQUIRED; 41 gates (18 integritat, 19 suficiència, 4 publicació), 27 fonts de gate, 8 migracions, 24 deutes preservats. 42/42 pins Git, 26/26 replay, 11/11 invariants, 11/11 mapa. A immutable, B provisional separat, C independent; F6.4 NOT_STARTED, holdout en quarantena, escalat suspès. R1–R8 NOT_STARTED; R1 proposada després de ratificar A-R0-01–04. Native Node no executat; no canvi de motor, llindar, fitxa o cànon.

## F6.3-R0 · Tancament aprovat 2026-11-29
DEC-168–171; 8 lliurables R0 i 42 pins originals verificats contra arbre Git. R0 CLOSED_WITH_TRACKED_DEBT, R1 autoritzada. 24 deutes i limitació Node preservats. No F6.4 ni publicació.

## F6.3-R1 · Política d'evidència i autoritat 2.0-RC1 — 2026-11-29
[Informe](F63_REFORM_POLICY_R1.md) · [Evidència](evidence-policy-v2.json) · [Temporalitat](temporal-contract-v2.json) · [Contracte B](conversion-operational-contract.json) · [Resultats](phase-06-3-r1-results.json) · [Validator](prototype/r1-policy-validator.mjs). R1 REVIEW_REQUIRED; 49/49 casos sintètics V8 i 49/49 reexecució readback (mateixos casos), 15/15 controls estàtics. 42 pins originals i 24 deutes preservats. E0/E1 amplades candidates 20/8; E3 necessita adaptador de confiança, Node pendent. R2 NOT_STARTED; F6.4 i holdout intactes; zero conversions reals i cap publicació.

## F6.3-R1 · Tancament aprovat 2026-11-29
DEC-172–175; R1 CLOSED_WITH_TRACKED_DEBT. Contractes RC1 ratificats per registre, blobs preservats. R2 autoritzada; 42 pins v1 intactes; no F6.4 ni publicació.

## F6.3-R2 · Evidence Bridge 2.0-RC1 — 2026-11-29
[Informe](F63_REFORM_EVIDENCE_BRIDGE_R2.md) · [Coneixement](evidence-bridge-v2.json) · [Esquema](evidence-bridge-schema-v2.json) · [Adaptador](prototype/evidence-bridge.mjs) · [Resultats](phase-06-3-r2-results.json) · [Vectors](golden-dataset/experiments/f63-r2-bridge-vectors.json) · [Planificador](prototype/evidence-research-planner.mjs). R2 REVIEW_REQUIRED; 40 indicadors, 35 capacitats, 118 relacions candidates, 5 mecanismes suplementaris; cinc vectors (4 preparats per hipòtesis i 1 condicional), 30 observacions, 18 anotacions, 19 camps d'atribut amb senyal no numèric. 31/31 casos, 10/10 invariants, 10/10 controls planificador, 16/16 controls estàtics. V8, Node pendent. 42 pins originals, 8 R1 i 24 deutes preservats. R3 NOT_STARTED; F6.4 i holdout intactes, cap valoració ni publicació.

## F6.3-R2 · Tancament aprovat 2026-11-29
DEC-176–179; R2 CLOSED_WITH_TRACKED_DEBT. 9 lliurables i 42 pins verificats. R3 autoritzada; no F6.4 ni publicació.

## F6.3-R3 · Posicions i arquetips operatius 2.0-RC1 — 2026-11-29
[Informe](F63_REFORM_POSITION_ARCHETYPE_R3.md) · [Posicions](position-operational-v2.json) · [Arquetips](archetype-operational-v2.json) · [Resultats](phase-06-3-r3-results.json) · [Propostes](golden-dataset/experiments/f63-r3-proposals.json) · [Sortides](golden-dataset/experiments/f63-r3-outputs.json). R3 REVIEW_REQUIRED; 4/5 posicions i arquetips provisionals, 1 condicional Mølby, 0 secundàries. 40/40 controls operatius i 14/14 estàtics; 42 pins originals, 8 R1, 9 R2, 24 deutes. Node pendent; no F6.4 ni holdout ni cànon. R4 pendent ratificació.

## F6.3-R3 · Tancament aprovat 2026-11-29
DEC-180–183; R3 CLOSED_WITH_TRACKED_DEBT. 8 lliurables i 42 pins verificats. R4 autoritzada; no F6.4 ni publicació.

## F6.3-R4 · Estimador d'atributs 2.0-RC1 — 2026-11-29
[Informe](F63_REFORM_ATTRIBUTE_ESTIMATION_R4.md) · [Contracte](attribute-estimation-v2.json) · [Motor](prototype/operational-attributes.mjs) · [Resultats](phase-06-3-r4-results.json) · [Entrades](golden-dataset/experiments/f63-r4-attribute-inputs.json) · [Sortides](golden-dataset/experiments/f63-r4-attribute-outputs.json). R4 REVIEW_REQUIRED; 175/175 punts provisionals, 15 components M1, 4 vectors elegibles complets i 1 condicional. 112 E0, 63 E1, zero E2/E3. Estimació experta explícita, no model calibrat; 46/46 controls funcionals/invariants, 15/15 estàtics. 42 pins originals, 8 R1, 9 R2, 8 R3, 24 deutes. Node pendent. Cap OVR/POT/M2 ni publicació; F6.4 i holdout intactes. R5 pendent ratificació.


## R4 — aprovació explícita 2026-11-29
- DEC-184 — A-R4-01 Catàleg de 35 capacitats, ancoratges i estimació contextual: APPROVED.
- DEC-185 — A-R4-02 Motor operatiu, intervals, coherència i M1 derivat: APPROVED.
- DEC-186 — A-R4-03 Cinc vectors complets provisionals, distribució E0/E1 i cas condicional: APPROVED.
- DEC-187 — A-R4-04 Proves, limitacions i autorització R5: APPROVED.
Observacions: cap. 16 pins R4 verificats (9 fonts i 7 lliurables), baseline c316bb2e8f0d36cd3c5910a38abc61110b02de07 preservada. R4 CLOSED_WITH_TRACKED_DEBT; R5 autoritzada. 175 punts provisionals, 112 E0/63 E1; Mølby condicional, 24 deutes, Node pendent. Sense ratificació individual, F6.4, holdout ni publicació.
 [Revisió aprovada](phase-06-3-r4-results.json).

## R5 · OVR, POT i M2 operatius — REVIEW_REQUIRED
[Informe](F63_REFORM_OPERATIONAL_RATINGS_R5.md) · [Resultats](phase-06-3-r5-results.json) · [Motor](prototype/operational-ratings.mjs). 4/4 elegibles amb OVR/POT/M2 provisionals; Mølby condicional, sense valoració seleccionada. 49/49 controls V8; Node pendent, escenaris experts retrospectius i incertesa elevada. A-R5-01–04 pendents; R6 NOT_STARTED. 24 deutes preservats, cap publicació ni F6.4.

## R5 — aprovació explícita 2026-11-29
- DEC-188 — A-R5-01 Motor OVR operatiu, pesos congelats, transformació i diagnòstics: APPROVED.
- DEC-189 — A-R5-02 POT per tres escenaris, temporalitat, incertesa i M2 derivat: APPROVED.
- DEC-190 — A-R5-03 Quatre valoracions provisionals i diagnòstic condicional Mølby: APPROVED.
- DEC-191 — A-R5-04 Proves, deutes, limitacions i autorització R6: APPROVED.
Observacions: cap. 15 pins R5 verificats (9 fonts i 6 lliurables), baseline c8b3763a9d8a91674688efba9e1f4827ad353c90 preservada. R5 CLOSED_WITH_TRACKED_DEBT; R6 autoritzada. Quatre OVR/POT/M2 provisionals; Mølby condicional, 24 deutes, Node pendent. Sense ratificació individual, F6.4, holdout ni publicació.
 [Revisió aprovada](phase-06-3-r5-results.json).

## R6 · Integració E02 — REVIEW_REQUIRED
[Informe](F63_REFORM_INTEGRATION_R6.md) · [Cinc fitxes](F63_E02_PLAYER_PROFILES.md) · [Resultats](phase-06-3-r6-results.json) · [Orquestrador](prototype/ccs-operational-e02.mjs). 4/4 elegibles completes provisionals, 1 condicional; 175 punts; 50/50 controls V8, 25/25 comparacions exactes R2–R5, 5/5 contrastos E01 congelat, 31/31 pins. Node pendent. Cap validació empírica, 24 deutes preservats. A-R6-01–04 pendents, R7 NOT_STARTED, F6.4 i holdout intactes.

## R6 — aprovació explícita 2026-11-29
- DEC-192 — A-R6-01 Orquestrador integral, traçabilitat i protecció d'autoritat: APPROVED.
- DEC-193 — A-R6-02 Cinc fitxes E02, quatre completes i Mølby condicional: APPROVED.
- DEC-194 — A-R6-03 Contrast A/B, diagnòstics esportius i deutes abans d'escalar: APPROVED.
- DEC-195 — A-R6-04 Proves, limitacions i autorització condicionada R7: APPROVED.
Observacions: cap. 36 pins únics R6 verificats (31 fonts, 7 lliurables, 2 compartits), baseline 552c2eed1e5404fdf5e0f7f37dad93c081d82fbe preservada. R6 CLOSED_WITH_TRACKED_DEBT; R7 autoritzada amb anàlisi de debilitats E02. 4 completes, 1 condicional; 24 deutes preservats; Node pendent. Sense ratificació individual, F6.4, holdout ni publicació.
 [Revisió aprovada](phase-06-3-r6-results.json).

## R7 — pilot parcial, 2026-11-29
[Informe](F63_REFORM_PILOT_R7.md) · [Estat](phase-06-3-r7-results.json) · [24 expedients](golden-dataset/experiments/f63-r7-results.json) · [Incidències](golden-dataset/experiments/f63-r7-incidents.json). IN_PROGRESS: 9 noves conversions; 13/24 completes provisionals, 1 condicional i 10 pendents; 45/45 comprovacions V8 noves. Objectiu 23/24 no assolit; 24 deutes preservats. R8 NOT_STARTED, F6.4 i holdout intactes. No ratificació ni publicació.

## HCP · 2026-11-30
DEC-196. [13 referències humanes](golden-dataset/experiments/f63-hcp-human-references.json) · [10 esborranys bloc A](golden-dataset/experiments/f63-hcp-block-a-drafts.json) · [Informe i límits](F63_HCP_BLOCK_A.md). HCP_1_AWAITING_HUMAN_REVIEW. OVR calculat amb índex congelat, POT i atributs hipòtesis expertes; no execució integral R7, cap canvi canònic ni holdout. R7 IN_PROGRESS; R8 NOT_STARTED.

## HCP-M08 · revisió moderna (30/11/2026)
DEC-197 · [15 revisions 2008/09](golden-dataset/experiments/f63-hcp-modern-0809-review.json) · [diagnòstic comparatiu](F63_HCP_MODERN_0809.md). 28 referències normatives; HCP-A històric ajornat i preservat. Propostes modernes expertes, no execució integral del CCS; no combinar errors entre mètodes. R7 oberta, cap modificació canònica, holdout protegit.

## CCS 2.1 · mode operatiu candidat (30/11/2026)
DEC-198 · [Protocol i prova Barça](CCS_2_1_OPERATIONAL.md) · [28 referències](ccs21-references.json) · [Resultats](ccs21-barca-0809-results.json) · [Preview](../index.ccs21-preview.html). R7 oberta; mode de treball separat, no cànon. Reproducció: node scripts/test-ccs21.mjs i node scripts/build-encyclopedia.mjs --ccs21-preview. Proves executades en V8, no Node natiu ni navegador.

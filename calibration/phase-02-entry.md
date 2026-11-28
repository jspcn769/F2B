# CCS Fase 2 — Matriu posicional definitiva: contracte d'entrada
Estat CLOSED_WITH_TRACKED_DEBT · 2026-11-28. Matriu mestra 1.0 aprovada DEC-065–068.
## Entrades vinculants
UNIVERSAL_PRINCIPLES.md v1.0 i universal-rules.json (27 aprovades); DEC-004, DEC-037 (U13/U14), DEC-015, DEC-007; MASTER_BASELINE.md; historical-cases.json, confirmed-field-baseline.json, phase-00-correction-audit.json; docs/POSITION_MATRIX.md (guia històrica, no regla executable). 
## Treball proposat
2.1: definir funcions i fronteres BA/ES/AL/AP/P, distingint posició natural, alternativa sostenible i ús situacional.
2.2: matriu física exhaustiva en cm reals i F2B, intervals no solapats i restriccions vs preferències. Resoldre C02/G04 (P: <195 F2B exclòs, 195–197 excepcional segons DEC-042; procediment DEC-044 aprovat), C03 (BA alts i híbrids), C10 (franges solapades i ES alt absent).
2.3: dimensions funcionals amb evidència observable, nivells i alternatives per dades històriques; creació, anotació, joc interior, físic, defensa, joc sense pilota, decisions. No dependència de xA.
2.4: mètode reproduïble de puntuació i precedència, marges de decisió, incertesa, candidats i justificació; no fixar pesos sense validació.
2.5: secundàries i terceres, combinacions poc convencionals, excepcions i REVIEW_REQUIRED.
2.6: contrast independent amb camps explícitament aprovats segons DEC-045 i casos sintètics; predicció abans de veure etiqueta. Conversions antigues/provisionals només auditoria, no exemples positius. No recalibrar 324 fitxes fins F8.
2.7: proposta final, validació explícita, registre i tancament.
## Entregables previstos
POSITION_ASSIGNMENT.md, position-matrix.json, position-acceptance-cases.json, registre de revisió i dependències. Reutilitzar codis de posició vigents; documentar substitució de la guia històrica sense eliminar-la.
## Criteris de sortida
Cinc posicions amb regles consistents, intervals i unitats explícits, criteris d'excepció i puntuació aprovats, comparació amb camps confirmats sense sobreescriptura, proves estructurals i casos documentats, validació de l'usuari; execució completa del protocol a F7. F3 només READY després del tancament F2.

## Seguiment 2.1–2.7
| Bloc | Estat |
|---|---|
| 2.1 | APPROVED (DEC-040) — [identitats](POSITION_IDENTITIES.md), [JSON](position-identities.json), [casos](phase-02-1-cases.json) |
| 2.2 | CLOSED — F01–F04 aprovats (DEC-041–044) — [especificació](PHYSICAL_VIABILITY.md), [matriu](physical-matrix.json), [auditoria](phase-02-2-audit.json) |
| 2.3 | CLOSED — M01–M04 aprovats (DEC-046–049) — [especificació](FUNCTIONAL_FIT.md), [matriu](functional-matrix.json), [casos](phase-02-3-cases.json) |
| 2.4 | CLOSED — Q01–Q04 aprovats (DEC-050–053) — [especificació](POSITION_SCORING.md), [configuració](position-scoring.json), [resultats](phase-02-4-results.json) |
| 2.5 | CLOSED — V01–V04 aprovats (DEC-054–057) — [especificació](POSITION_VERSATILITY.md), [configuració](position-versatility.json), [resultats](phase-02-5-results.json) |
| 2.6 | CLOSED_WITH_TRACKED_DEBT — DEC-064 — [contracte de contrast](phase-02-6-entry.md), [versió congelada](phase-02-6-freeze.json) |
| 2.7 | CLOSED — DEC-065–068 — [matriu mestra](POSITION_ASSIGNMENT.md), [revisió](phase-02-7-review.json) |
Llindars F2.2 aprovats DEC-041–042, pes contextual DEC-043; procediment DEC-044 aprovat; puntuació F2.4 aprovada DEC-050–053. Agrupacions descriptives dels 75 arquetips no són nova taxonomia. 18 casos confirmats i 12 sintètics especificats, no executats.

F2.2: 324 participacions, 594 assignacions, 65 E/R, cap X; 31 assignacions de 18 camps confirmats, una R (Pablo Hernández AL secundari) preservada. C02/C10/G04 resolts; C03 parcial. No recalibratge.

[Validació final F2.2](phase-02-2-review.json). F2.3 CLOSED. [Política de referències](reference-policy.json) obligatòria.

## Entrada F2.3
Desenvolupar D01–D10 amb indicadors observables i escales descriptives, separar capacitat/ús/eficiència, evidència favorable/contrària i incertesa; evitar doble recompte; definir correspondència qualitativa per posició amb casos sintètics i només camps explícitament ratificats com a exemples positius. No calibrar pesos sobre conversions 2008/09 provisionals. Ponderacions a F2.4; classificacions noves no publicades.

## F2.3 · v1.0 aprovada
[Matriu funcional](FUNCTIONAL_FIT.md) · [registre estructurat](functional-matrix.json) · [casos sintètics](phase-02-3-cases.json). 10 dimensions, 40 indicadors, 50 relacions qualitatives, 15 rutes descriptives i 20 casos sintètics. 8 comprovacions estructurals/físiques satisfactòries, no classificació funcional executada. DEC-045 aplicada: cap exemple individual ni ajust sobre conversions provisionals. M01–M04 aprovats (DEC-046–049), sense observacions. [Validació](phase-02-3-review.json). F2.4 definirà agregació, pesos, marges i incertesa; F2.5 polivalència. No canvis de fitxes; governança actualitzada amb les quatre decisions.

## F2.4 · v1.0 aprovada
[Contracte d'entrada](phase-02-4-entry.md). Fórmula, pesos, marges i prototip aprovats (DEC-050–053). [Validació](phase-02-4-review.json). 28 casos sintètics i 23 invariants superats; sensibilitat 249/252; no contrast real. F2.5 READY.

## F2.5 · v1.0 aprovada
[Contracte d'entrada](phase-02-5-entry.md). Criteris de sostenibilitat, 10 parelles i 10 triples, excepcions i prototip desenvolupats. 31 casos sintètics, 28 invariants superats; V01–V04 aprovats (DEC-054–057). [Validació](phase-02-5-review.json). F2.6 CLOSED_WITH_TRACKED_DEBT. DEC-045 vinculant.

## F2.6 · contrast parcial
[Contracte de contrast independent](phase-02-6-entry.md) · [manifest congelat](phase-02-6-freeze.json). DEC-045 vinculant. 25 expedients parcials executats, 0/25 recomanacions; no precisió empírica calculable. [Informe](PHASE_02_6_CONTRAST.md) · [revisió](phase-02-6-review.json). F2.6 tancada amb deute; C03 parcial; F2.7 CLOSED.

F2.6: 59/59 regressions, 51/51 comprovacions, 13 blobs verificats. Els 25 casos reals amb evidència parcial no certifiquen posició. F2.6-B autoritzada i executada com a recontrast dirigit. No modificar fórmula per aconseguir coincidències.

## F2.6-B · recontrast dirigit executat
[Informe](PHASE_02_6B_CONTRAST.md) · [referències explícites DEC-058–060](phase-02-6b-user-labels.json) · [expedients](phase-02-6b-dossiers.json) · [prediccions](phase-02-6b-predictions.json) · [contrast](phase-02-6b-contrast.json) · [revisió](phase-02-6b-review.json). 9 casos, 10→25 selectors de 387, 0 recomanacions; 4 superen mínim, 9 no superen marge. Els 3 senyals corregits coincideixen amb principals aprovades, prova dirigida no cega. 13 blobs originals intactes; 6 comprovacions agregades i 5 fixtures de priorització. F2.6 tancada amb deute DEC-064; F2.7 CLOSED. Contracte de traducció, investigació dirigida i doble canal aprovats DEC-061–063. No canvi de fitxes ni del classificador.

## Tancament aprovat · 2026-11-28
DEC-061–064: contracte de traducció funcional, investigació dirigida i doble canal aprovats; F2.6 CLOSED_WITH_TRACKED_DEBT; F2.7 CLOSED. [Registre de validació](phase-02-6b-review.json) · [sis deutes oberts](phase-02-validation-debt.json) · [contracte F2.7](phase-02-7-entry.md). La validació empírica no està acreditada. Contrast independent F6/F7 abans F8; C03 continua PARTIAL. Cap canvi de fórmules, classificadors, fitxes o catàlegs.

## F2.7 · Position Assignment 1.0 — APPROVED
[Document mestre](POSITION_ASSIGNMENT.md) · [índex versionat](position-matrix.json) · [contracte de traducció i doble canal](position-assignment-contract.json) · [prototip](prototype/position-assignment.mjs) · [suite integral](prototype/test-position-assignment.mjs) · [regressions](phase-02-7-regressions.json) · [resultats](phase-02-7-results.json) · [revisió](phase-02-7-review.json). 13/13 blobs originals intactes; 59/59 regressions, 51/51 invariants originals, 5/5 casos de priorització; 28/28 casos integrals nous i 8/8 invariants addicionals (inclou 8/8 consultes de referències aprovades). Implementació aprovada de DEC-061–063 (DEC-065–068); cap canvi numèric. Senyal exploratori amb nucli acreditat, proposta experta pendent de ratificació, candidatura computacional separada, discrepàncies i protecció de camps; sortides només lectura. Els sis deutes D26-01–06 i C03 parcial continuen oberts; no validació empírica ni publicació. C27-01–04 aprovats (DEC-065–068). F3 READY. No canvi de fitxes, catàlegs ni main.

## Tancament final F2 · 2026-11-28
C27-01–04 aprovats sense observacions (DEC-065–068). Position Assignment 1.0 APPROVED; F2.7 CLOSED; F2 CLOSED_WITH_TRACKED_DEBT; F3 READY. [Validació](phase-02-7-review.json) · [matriu](position-matrix.json) · [contracte F3](phase-03-entry.md). 21 pins RC1 verificats abans d'actualitzar metadades; fórmules, codi i resultats conservats. Sis deutes D26-01–06 oberts i C03 PARTIAL. Contrast independent F6/F7 abans F8; cap publicació automàtica ni validació empírica inferida. 75 noms/codis i perfils descriptius existents, 2/75 files de cadascuna de les dues matrius; 146 files mancants G01/G02 pendents de recuperació o reconstrucció candidata a F3. No canvi de catàlegs, fitxes, HTML ni main.

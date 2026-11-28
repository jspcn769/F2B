# CCS Fase 2.4 — Sistema de puntuació posicional v1.0
2026-11-28 · APPROVED (DEC-050–053). Base F1, F2.1–2.3 aprovades. DEC-045 vinculant; no s'han consultat conversions de jugadors. Font estructurada [position-scoring.json](position-scoring.json).
## Escala i interpretació
Puntuació d'encaix 0–100 no probabilitat, percentil, OVR ni atribut. Centralitat 0/1/2/3/4 es transforma a 0/20/50/80/100: diferència més gran de situacional a recurrent i estructural, extrems saturats. Correspondència cardinal de disseny aprovada per DEC-050; contrast empíric pendent. Capacitat i execució no donen punts per qualitat; capacitat 0 documentada al nucli guanyador requereix revisió. Preferència i D09/D10 s'empren per interpretar evidència, no com a bonus. Encara no hi ha criteris complets de sostenibilitat F2.5.
## Context i agregació
- INIT: Construcció, reinici i gestió de possessions des de funcions de sortida i conducció, no connexió central de referència.
- FIRST_LINE: Contenció del portador/iniciador en primera línia.
- EXEC: Desequilibri o execució en recepció exterior, sense responsabilitat estructural de direcció o ala.
- RECEIVER: Contenció de receptors i execució defensiva exterior, no primera línia principal.
- WIDE: Amplitud, profunditat, cobertura d'ala i incursions interiors auxiliars.
- SUPPORT: Connexió, contacte, arribada o cobertura central compartida, no referència central primària.
- CENTRAL_REF: Fixació, ocupació o protecció central com a referència sostinguda.
Selector indicador@context. Valorar centralitat en el conjunt del perfil, no en el context aïllat. Context procedeix de la funció observada; no es dedueix de la posició esperada. Mateix indicador en contextos diferents requereix evidència primària separada.
- BA-ORG: nucli I01@INIT, I03@INIT; suport I02@INIT, I04@INIT
- BA-DEF: nucli I25@FIRST_LINE; suport I27@FIRST_LINE, I01@INIT, I02@INIT
- BA-RUP: nucli I02@INIT, I03@INIT; suport I06@INIT, I08@INIT
- ES-CRE: nucli I05@EXEC, I07@EXEC; suport I08@EXEC, I10@EXEC
- ES-EXE: nucli I09@EXEC, I10@EXEC; suport I11@EXEC, I12@EXEC
- ES-DEF: nucli I26@RECEIVER, I27@RECEIVER; suport I28@RECEIVER
- AL-PRO: nucli I13@WIDE, I14@WIDE; suport I15@WIDE, I16@WIDE
- AL-CRE: nucli I13@WIDE, I16@WIDE; suport I05@WIDE, I08@WIDE
- AL-DEF: nucli I16@WIDE, I28@WIDE; suport I30@WIDE, I31@WIDE
- AP-CON: nucli I17@SUPPORT, I18@SUPPORT; suport I19@SUPPORT, I20@SUPPORT
- AP-DEF: nucli I19@SUPPORT, I20@SUPPORT; suport I29@SUPPORT, I30@SUPPORT
- AP-ANO: nucli I17@SUPPORT, I19@SUPPORT; suport I09@SUPPORT, I10@SUPPORT
- P-REF: nucli I21@CENTRAL_REF, I22@CENTRAL_REF; suport I23@CENTRAL_REF
- P-ASS: nucli I21@CENTRAL_REF, I23@CENTRAL_REF; suport I18@CENTRAL_REF
- P-DEF: nucli I24@CENTRAL_REF; suport I29@CENTRAL_REF, I30@CENTRAL_REF, I32@CENTRAL_REF
Per ruta, max sobre parells nucli i suport: 0.75*A + 0.25*B, amb B=0 com a opció sense suport independent. No exigeix tots els indicadors. No sumar rutes: màxim de les tres. Un grup d'evidència compartit no pot reforçar els dos membres d'un parell; criteri conservador, descarta parell complet si comparteix grup. Observació repetida idèntica no canvia resultat; ID contradictori genera error; valor contradictori genera revisió. El prototip consumeix avaluacions ja codificades, no extreu evidència del futbol. L'enllaç al registre complet F2.3 i auditoria de fonts serà F7.
## Incertesa
HIGH: punt mapat; MEDIUM: nivells ordinals adjacents; LOW/UNKNOWN/null: [0,100]. Són intervals de possibilitat de disseny, no confiança estadística. Aplicar màxim als límits inferior/superior per separat. Si difereixen, score=null; mostrar interval, no mitjana ni zero imputat. Ordenar per límit inferior i després superior; ordre alfabètic només presentació. La cobertura és descriptiva, no premi. Identificar ruta que determina cada límit. Si manca alçada o interval travessa graus, U.
## Física
F2.2 preval. P X sense puntuació ajustada, conservar diagnòstic funcional per detectar incompatibilitat; no autoritza override. N/V/E/R resten 0/3/7/12 punts i trunquen a [0,100]. U interval ampliat de -12 a 0 i revisió obligatòria. Pes no dona punts; D09 no duplica talla. E/R guanyador o competidor excepcional fort requereix revisió.
## Decisió candidata
Recomanar PRIMARY_CANDIDATE només si elegible, alçada sense incertesa de grau, sense errors/contradiccions, límit inferior líder >=65, marge robust >=8 (límit inferior líder menys màxim límit superior rival), grau N/V, sense capacitat 0 al nucli guanyador i sense conflicte funcional material amb X o competidor E/R. X fort si límit funcional inferior >=65 i no més de 8 punts sota líder ajustat; competidor E/R fort si límit funcional inferior >=65 i no més de 8 sota líder funcional. Qualsevol altre cas REVIEW_REQUIRED. EXCLUDED si no elegible. No publicar fitxes ni assignar secundàries.
## Prototip i proves
[prototype/position-scoring.mjs](prototype/position-scoring.mjs) exporta scorePosition(profile,config,physical); [prototype/test-position-scoring.mjs](prototype/test-position-scoring.mjs) executa fixtures amb Node. Mateixa funció executada durant F2.4 en JavaScript; runner Node registrat però no executat en un checkout local. [phase-02-4-cases.json](phase-02-4-cases.json) conté 28 casos sintètics: 19 derivats de les hipòtesis F2.3 i 9 nous casos híbrids i fronterers; 9 fixtures complementaris conservats. S17 es comprova com a invariant de grup/duplicat, no classificació. Els casos complets introdueixen absències explícites hipotètiques, no imputacions a perfils reals. Casos parcials preserven null. [phase-02-4-results.json](phase-02-4-results.json): 28/28 hipòtesis, 23/23 invariants, sensibilitat 9 combinacions. Aquests resultats no són precisió empírica. C03 continua parcial, contrast F2.6. 
## Validació — aprovació explícita
- Q01: Escala i centralitat — 0–100, mapping ordinal i separació de qualitat/confiança.
- Q02: Agregació de rutes i context — 75/25, max de parells independents, max de rutes i contextos.
- Q03: Viabilitat i incertesa — Penalitzacions, intervals, llindar 65, marge 8, revisió i abstenció.
- Q04: Prototip i proves — Contracte de sortida, proves sintètiques, sensibilitat i límits.

## Resultat final i límits de RC1
{
  "cases": 28,
  "passed": 28,
  "primary": 15,
  "review": 13,
  "properties": 23,
  "propertyPassed": 23,
  "sensitivityCombinations": 9,
  "sensitivitySame": 249,
  "sensitivityTotal": 252,
  "readbackVerified": true
}
La primera prova quality_invariance comparava també metadades de capacitat; s'ha corregit la projecció per comparar puntuacions i recomanació, i el resultat final passa. Es manté rastre a results.json. Els casos sense cap suport inferior no mostren candidat líder. Sensibilitat: T22 canvia de revisió a BA amb pes nucli 70%, marge de 9 en lloc de 7,5; 249/252 resultats coincideixen amb baseline (no és precisió estadística). No s'han triat pesos per maximitzar encert en casos antics. La fórmula depèn de l'avaluació i etiquetatge de context previs: no converteix dades futbolístiques brutes automàticament. La cobertura, fiabilitat de fonts i sostenibilitat real s'han de validar F2.5–F2.7 i F7. El codi i funció de proves s'han tornat a llegir de GitHub i executat en aïllat JavaScript amb coincidència exacta; el runner Node complet no s'ha executat en checkout. Comanda reproduïble: node calibration/prototype/test-position-scoring.mjs.

Q01–Q04 aprovats sense observacions (DEC-050–053). [Registre de validació](phase-02-4-review.json). F2.4 CLOSED; F2.5 READY. Es conserva el codi executable i els resultats històrics RC1 sense alteració numèrica. L'aprovació no acredita encert empíric ni autoritza publicar posicions individuals o alternatives.

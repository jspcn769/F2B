# CCS Fase 2.5 — Polivalència i posicions alternatives · v1.0
2026-11-28 · APPROVED (DEC-054–057). F2.1–2.4 aprovades; DEC-045 vinculant. Cap jugador real ni conversió antiga emprats. Font estructurada [position-versatility.json](position-versatility.json). No modificar la puntuació F2.4.
## Identitat i sostenibilitat
Principal: identitat predominant recomanada F2.4. Secundària: alternativa funcional sostinguda, no simplement segon resultat. Terciària: tercera identitat excepcional, proposta amb ratificació humana sempre. Situacional: evidència d'ús ocasional, no posició. Pendent: evidència insuficient/conflicte. No suport: límit superior o distància no compleixen els requisits. Exclosa: X. Una posició és resultat legítim; no assignar per plantilla ni nombre de posicions.
## Llindars aprovats
| Criteri | Secundària | Terciària |
|---|---:|---:|
| Límit inferior ajustat (ruta acreditada) | 60 | 65 |
| Diferència màxima respecte del límit superior principal | 40 | 35 |
| Grups d'evidència independents | 2 | 3 |
| Episodis d'observació diferenciats | 2 | 2 |
| Selectors acreditats com a mínim | 1 | 2 |
| Ratificació específica tercera | — | obligatòria |
Tots els selectors que aporten puntuació al parell acreditat requereixen centralitat inferior >=2, capacitat i execució >=2, confiança HIGH/MEDIUM, i oportunitat ADEQUATE. MEDIUM centralitat inferior = un nivell menys, segons F2.4. No elevar OVR ni recompensar excel·lència més enllà del mínim. No exigir totes les capacitats. Nucli i suport segons ruta aprovada; amb nucli definit o estructural pot no caldre suport per secundària, però cal evidència repetida. Tercera amb dos selectors exigeix nucli i suport de la mateixa ruta. 60/65 i 40/35 són decisions de disseny aprovades DEC-055, no llindars empírics. Els marges són redundants amb els mínims a escala 0–100. No modificar mínim principal 65 ni marge 8.
## Evidència
Cada registre manté id, groupId explícit, primaryKey, episodeId i opportunity. Episodi = finestra d'observació diferenciada (partits diferents o finestres no solapades i documentades); no imposar minuts. Grups independents no es multipliquen per repetició del mateix registre. Contradicció de metadades atura la proposta. Reservar conservadorament tots els grups positius del parell guanyador principal; triar parell acreditat de millor puntuació i testimonis independents per secundària; reservar grups testimonis abans de tercera. No reutilitzar grups entre posicions. La font, la independència real i adequació de la mostra requereixen auditoria upstream F7; etiquetes sintètiques no acrediten evidència real. Cerca de testimonis dins una ruta, assignació entre posicions conservadora i greedy: altres repartiments possibles poden provocar revisió, no certificació automàtica. No es declara inexistència de polivalència per falta d'evidència.
## Ordre i estat
F2.4 EXCLUDED -> cap llista. REVIEW_REQUIRED -> cap proposta posicional completa, conservar diagnòstic. Principal recomanat -> avaluar altres candidats. X exclòs; E/R/U revisió si alternativa plausible; mai override automàtic. Ordenar alternatives sostenibles segons puntuació inferior acreditada amb testimonis; per certificar ordre ha de superar estrictament límits superiors d'altres alternatives plausibles en el mateix nivell. Si no, conservar prefix segur i revisar. Després de segona, reevaluar amb requisits de tercera; quarta plausible es conserva com a overflow, no s'inscriu. Si cap tercera pot complir criteris i no hi ha pendent material, parella completa. Tercera sempre REVIEW_REQUIRED fins ratificació. No publicar fitxes. DEC-045: contrast amb aprovacions després de congelar predicció F2.6, no com a input.
## Deu parelles
- BA/ES — Gestió exterior i execució exterior. Distingir iniciació estructural de creació puntual.
- BA/AL — Direcció exterior i identitat d'ala. Acreditar direcció i amplitud/profunditat separadament.
- BA/AP — Gestió exterior i suport central. Acreditar responsabilitats exteriors i interiors diferenciades.
- BA/P — Gestió exterior i referència central. Exigència de viabilitat simultània; contrast de funcions molt diferents.
- ES/AL — Execució exterior i ala. No duplicar el mateix regat o desmarcatge.
- ES/AP — Execució exterior i suport interior. Contacte puntual no acredita interior híbrid.
- ES/P — Execució exterior i referència central. Separar finalització exterior de fixació central.
- AL/AP — Ala i suport interior. Cobertura auxiliar no acredita identitat interior.
- AL/P — Ala i referència central. Separar atac de profunditat de responsabilitat central.
- AP/P — Suport interior i referència central. Distingir connexió compartida d'ancoratge primari.
## Deu triples
- BA/ES/AL — contrast BA/ES, BA/AL, ES/AL.
- BA/ES/AP — contrast BA/ES, BA/AP, ES/AP.
- BA/ES/P — contrast BA/ES, BA/P, ES/P.
- BA/AL/AP — contrast BA/AL, BA/AP, AL/AP.
- BA/AL/P — contrast BA/AL, BA/P, AL/P.
- BA/AP/P — contrast BA/AP, BA/P, AP/P.
- ES/AL/AP — contrast ES/AL, ES/AP, AL/AP.
- ES/AL/P — contrast ES/AL, ES/P, AL/P.
- ES/AP/P — contrast ES/AP, ES/P, AP/P.
- AL/AP/P — contrast AL/AP, AL/P, AP/P.
Totes les combinacions són admissibles només si viables individualment, sense obligar adjacència ni prohibicions noves. Les combinacions són no ordenades; ordre real depèn de predomini i sostenibilitat. Màxim tres posicions; no es privilegia el nombre.
## Implementació i proves
[prototype/position-versatility.mjs](prototype/position-versatility.mjs) consumeix el prototip F2.4 sense alterar-lo. [phase-02-5-cases.json](phase-02-5-cases.json) i [phase-02-5-results.json](phase-02-5-results.json). [Runner](prototype/test-position-versatility.mjs): node calibration/prototype/test-position-versatility.mjs. Funció i suite executades en aïllat JavaScript, no runner Node complet en checkout. 31/31 casos i 28/28 invariants. Sensibilitat 267/279 coincidències, variacions conjuntes +/-5 mínim i distància relativa; no rendiment empíric. Primera execució 22/26: V03 tercera insuficient pendent (expectativa revisada), V22 conflicte metadata bloqueja prefix (expectativa revisada), V23 i V24 reconstruïts per provar cas realment previst; preservats initialExpectation i revisionRationale. Correcció de cerca de testimonis: requerir cada selector que contribueix, escollir millor parell acreditat i ordre per puntuació acreditada, detectar metadades inconsistents. 5 casos addicionals. El conjunt és dissenyat pel mateix autor, no holdout; no inferir precisió sobre futbolistes.
## Validació
- V01 Identitat i sostenibilitat: Posició principal, alternativa sostenible, ús situacional, mínims de capacitat i execució, evidència contextual.
- V02 Llindars i independència: Secundària 60/40, terciària 65/35, grups i episodis, ordre robust, ratificació de tercera.
- V03 Combinacions i excepcions: 10 parelles i 10 triples, màxim tres, sense adjacència obligatòria, restriccions i incertesa.
- V04 Prototip i proves: Contracte de sortida, proves sintètiques, sensibilitat i limitacions.
F2.5 aprovada i tancada. F2.6 READY; C03 parcial fins contrast independent. Cap modificació de fitxes, catàlegs, HTML o main.

## Verificació final
Relectura del prototip, configuracions, fixtures i suite registrats a GitHub i reexecució en aïllat JavaScript: coincidència exacta dels 31 casos, 28 invariants i 9 combinacions de sensibilitat. El prototip F2.4 conserva blob 4ebe3687d291e3369a02f241c2517097ea3beb41 (sense canvis). No s'ha executat el runner Node complet en checkout.

## Aprovació definitiva del bloc
V01–V04 aprovats sense observacions (DEC-054–057). [Registre](phase-02-5-review.json). Es mantenen codi, fórmules i resultats RC1 sense alteració. L'aprovació de la metodologia no acredita encert empíric ni autoritza publicar noves posicions individuals.

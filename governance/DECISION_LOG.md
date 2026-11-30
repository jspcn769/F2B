# Governance Decision Log

This file records explicit project decisions. Draft proposals and assumptions must not be promoted to approved decisions without user confirmation.

| ID | Decision | Status | Notes |
|---|---|---|---|
| DEC-001 | F2B covers eligible midfielders and forwards; excludes goalkeepers and defenders. | APPROVED | Global eligibility rule. |
| DEC-002 | F2B height conversion is real verified height +15 cm. | APPROVED | Preserve real and converted values separately. |
| DEC-003 | F2B weight conversion is real verified weight +7 kg. | APPROVED | Preserve real and converted values separately. |
| DEC-004 | Assign basketball position using real height before conversion. | APPROVED | Then consider football role, versatility and context. |
| DEC-005 | Initial historical coverage begins in 1974/75. | APPROVED | Historical database scope. |
| DEC-006 | Standard game assumption is 48 minutes and 240 team player-minutes. | APPROVED | Five players × 48 minutes. Reconfirmed explicitly on 2026-11-26. |
| DEC-007 | Typical roster range is 10–16, without a hard limit. | APPROVED | Duplicated or absent positions are permitted. |
| DEC-008 | FC Barcelona 2008/09 pilot roster contains the 12 listed eligible first-team players. | APPROVED | Pilot scope only; does not approve all physical data or positions. |
| DEC-009 | Lionel Messi's F2B position in the pilot is ES. | APPROVED | Explicit user decision. |
| DEC-010 | Xavi Hernández's pilot position proposal is BA. | DRAFT | Not approved; retain as draft only. |
| DEC-011 | Physical measurements in the pilot CSV are provisional. | DRAFT | Source basis noted; each value requires verification. |
| DEC-012 | OVR bands and historical anchors are initial calibration references. | REVIEWED | Boundary overlaps and potential model remain unresolved. |

## Decisions imported on 2026-11-26

| ID | Decision | Status | Notes |
|---|---|---|---|
| DEC-013 | Xavi Hernández is BA in the 2008/09 pilot. | APPROVED | Supersedes the draft status in DEC-010. |
| DEC-014 | The F2B archetype catalogue contains 75 named entries, 15 per position. | APPROVED | Names and codes from the validated catalogue of 2026-11-23. Recovered matrix rows are stored separately within the catalogue. |
| DEC-015 | Higuaín P/AL/AP, Robben AL/ES and Guðjohnsen P/AP in 2008/09. | APPROVED | Ordered alternatives are attached to the player-season records. |
| DEC-016 | Adopt the 13 corrected OVRs for Barcelona and Madrid 2008/09. | APPROVED | The conversion dataset records the approved fields. The derived POT and archetype adjustments remain drafts. |
| DEC-017 | F2B should commonly reach 100 points per team. | APPROVED | Direction for engine calibration. The scoring distribution, pace and baseline efficiency remain open. |
| DEC-018 | Version the encyclopedia and structured data together in this repository. | APPROVED | The standalone HTML is generated. Browser edits are drafts until imported and reviewed. |

## Cànon històric · decisions aprovades el 2026-11-26

| ID | Decisió | Estat | Aplicació |
|---|---|---|---|
| DEC-019 | Una única història oficial F2B, publicada per temporades i amb narrativa pròpia. | APPROVED | Cada excepció i les seves conseqüències són traçables. |
| DEC-020 | Set lligues completes amb copes i supercopes nacionals: Espanya, Anglaterra, Itàlia, Alemanya, França, Portugal i Països Baixos. | APPROVED | Les segones divisions es documenten com a procedència o destí dels moviments de categoria. |
| DEC-021 | Cobertura de Champions League, competició UEFA secundària, Supercopa d’Europa, Eurocopa i Mundial. | APPROVED | Noms i formats per època. El Mundial és l’única competició coberta fora de l’àmbit europeu. |
| DEC-022 | S’admeten equips-temporada externs amb cobertura selectiva. | APPROVED | Per participació en tornejos coberts o per documentar trajectòries de jugadors. |
| DEC-023 | La simulació pot reordenar els equips, especialment a la zona mitjana. | APPROVED | Mateixos ascendits i descendits històrics. L’ordre dels equips descendits pot variar dins la zona de descens. |
| DEC-024 | Els campions, les places europees i altres places determinants parteixen del resultat històric. | APPROVED | Canvis excepcionals validats manualment per edició, amb justificació i els efectes aplicats a les competicions dependents. |
| DEC-025 | Es detalla la fase principal dels tornejos europeus de clubs. | APPROVED | Copes nacionals habitualment des de vuitens. El punt de tall es pot ajustar per edició. |
| DEC-026 | Les trajectòries, els moviments, les dates de pertinença i la disponibilitat documentada són històrics. | APPROVED | Minuts i titularitats F2B. Els canvis de jerarquia han de ser proporcionats al perfil i a l’evidència. |
| DEC-027 | Convocatòries reals de selecció amb un mínim de 15 jugadors a F2B. | APPROVED | Es permeten ajustos documentats quan el filtre F2B deixa la convocatòria per sota del mínim. |
| DEC-028 | Escala econòmica europea pròpia de F2B, amb ajust per època i equivalència entre anys. | APPROVED | Imports, contractes, salaris i primes propis. La inflació i el canvi de valor monetari històrics orienten la comparació. |
| DEC-029 | Es pot atribuir el títol als jugadors registrats a la plantilla de l’edició. | APPROVED | Són elegibles sense minuts disputats i si marxen abans del final. La contribució efectiva es conserva com a dada pròpia. |
| DEC-030 | Cada competició té palmarès individual propi. | APPROVED | MVP, quintets ideals i guardons especialitzats. El catàleg i els criteris concrets es detallen més endavant. |

Especificació de conjunt al [cànon històric](../docs/HISTORICAL_CANON.md).

## Aclariments aprovats el 2026-11-26

| ID | Decisió | Estat | Aplicació |
|---|---|---|---|
| DEC-031 | Les eliminatòries de copa segueixen la referència històrica de les lligues. | APPROVED | El recorregut històric, inclosos els finalistes, és l’esperat. Les desviacions es justifiquen i s’aproven manualment per edició. Se n’apliquen les conseqüències al quadre i a les places derivades. |
| DEC-032 | Per completar una convocatòria internacional fins al mínim de 15, es prioritzen les preconvocatòries reals documentades. | APPROVED | S’hi apliquen les regles d’elegibilitat F2B. Quan aquestes dades falten o no cobreixen totes les places necessàries, la resta es resol manualment i queda registrada. |

| DEC-033 | El 2008/09 és la primera temporada de construcció de l’arxiu F2B. | APPROVED | Es continua cap al 2009/10 i el 2010/11. L’abast retrospectiu de DEC-005 continua vigent. |

## Change protocol
For each new decision, add a unique ID, concise wording, status, date/context if known, rationale and affected files. If a decision is superseded, preserve it and add a replacement entry rather than deleting history.

## CCS · Fase 1 — aprovació explícita 2026-11-28

Font: validació de l'usuari P01–P06, tots aprovats, observacions: cap. Àmbit: metodologia universal de conversió. Text complet de regles a [UNIVERSAL_PRINCIPLES.md](../calibration/UNIVERSAL_PRINCIPLES.md) i [universal-rules.json](../calibration/universal-rules.json); prova de l'aprovació a [phase-01-review.json](../calibration/phase-01-review.json). No s'aproven llindars, ponderacions ni conversions noves.

| ID | Decisió | Estat | Regles i abast |
|---|---|---|---|
| DEC-034 | Identitat funcional i qualitat separada (P01) | APPROVED | CCS-U01, CCS-U02, CCS-U10, CCS-U11, CCS-U17, CCS-U19. Fixa el mètode general, no l'OVR ni traduccions individuals. |
| DEC-035 | Elegibilitat híbrida (P02) | APPROVED | CCS-U04. Resol ambigüitat sense percentatges arbitraris; REVIEW_REQUIRED. |
| DEC-036 | Evidència, desconeguts i físic (P03) | APPROVED | CCS-U05, CCS-U06, CCS-U07, CCS-U09. Preparació separada de publicació; confiança no és nota. |
| DEC-037 | Precedència física/funcional (P04) | APPROVED | CCS-U13, CCS-U14. Alçada primer, restriccions aprovades, encaix funcional; llindars a F2. |
| DEC-038 | Temporalitat i èpoques (P05) | APPROVED | CCS-U16, CCS-U20. Temporada/etapa i equivalència d'evidència; POT a F5. |
| DEC-039 | Independència, excepcions i governança (P06) | APPROVED | CCS-U22, CCS-U23, CCS-U24, CCS-U25, CCS-U27. No forçar plantilla ni sobreescriure cànon; procedència. |

## CCS · Fase 2.1 — aprovació explícita 2026-11-28

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-040 | Identitats funcionals de BA, ES, AL, AP i P; fronteres, dimensions descriptives i nivells de classificació de F2.1. | APPROVED | Validació explícita de l'usuari «Valido la Fase 2.1». [Especificació](../calibration/POSITION_IDENTITIES.md), [registre estructurat](../calibration/position-identities.json). Famílies descriptives sense canviar catàleg; no aprova llindars, ponderacions, classificacions noves ni F2.2. |

## CCS · Fase 2.2 — aprovació parcial 2026-11-28

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-041 | F01: Franges físiques BA, ES, AL i AP de la matriu RC1. | APPROVED | Intervals exactes a calibration/physical-matrix.json; cap exclusió absoluta per aquestes quatre posicions. |
| DEC-042 | F02: Restricció física P. | APPROVED | <195 cm F2B exclòs; 195–197 inclosos excepcional; >197 i <200 viable; >=200 natural. Equivalents reals <180, 180–182 inclosos, >182 i <185, >=185. |
| DEC-043 | F03: Pes i constitució física. | APPROVED | Sense llindars absoluts de pes; avaluació contextual. |

F04 (excepcions i incertesa) queda REVIEW_REQUIRED, observació literal «No vs», significat no determinat. No altera les normes F1 ja aprovades (incloent no arrodonir, protegir decisions i tractar incertesa). [Registre de validació](../calibration/phase-02-2-review.json). No es tanca F2.2 ni s'aproven ponderacions o conversions individuals.

## CCS · Fase 2.2 — aprovació final i política d'evidència 2026-11-28

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-044 | F04: excepcions i incertesa. | APPROVED | L'usuari aclareix que marcar Revisar fou un error. Aprova el procediment RC1 sense canvis; F01–F04 aprovats. |
| DEC-045 | Referències positives exclusivament de conversions explícitament validades; no usar proves antigues o conversions no validades com a exemples correctes. | APPROVED | Totes les fases CCS. Validació per camp/temporada; els flags sols no acrediten aprovació. Dades provisionals i proves antigues només per auditoria i recalibratge, no per ajustar regles com a veritat de referència. Casos sintètics i evidència futbolística independent per desenvolupar metodologia. [Política](../calibration/reference-policy.json). |

L'observació anterior «No vs» i estat REVIEW_REQUIRED es mantenen com a historial superat per l'aclariment explícit. F2.2 tancada documentalment; F2.3 READY.

## CCS · Fase 2.3 — aprovació explícita 2026-11-28

Font: validació de l'usuari M01–M04, tots aprovats, observacions: cap. [Especificació](../calibration/FUNCTIONAL_FIT.md) · [Matriu](../calibration/functional-matrix.json) · [Validació](../calibration/phase-02-3-review.json).

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-046 | M01: 10 dimensions i 40 indicadors | APPROVED | Definicions, indicadors, fonts i controls de solapament. |
| DEC-047 | M02: Escales separades i evidència | APPROVED | Centralitat, capacitat, execució, preferència, confiança i null; registre i doble recompte. |
| DEC-048 | M03: Matriu qualitativa i rutes | APPROVED | 50 relacions i 15 rutes alternatives, sense pesos ni requisits absoluts. |
| DEC-049 | M04: Protocol i incertesa | APPROVED | Integració F2.2, candidats, revisió i casos sintètics, DEC-045. |

F2.3 tancada documentalment. F2.4 READY. No s'aproven pesos, llindars de puntuació, conversions individuals ni encerts empírics. DEC-045 continua vinculant.

## CCS · Fase 2.4 — aprovació explícita 2026-11-28

Font: validació de l'usuari Q01–Q04, tots aprovats, observacions: cap. [Especificació](../calibration/POSITION_SCORING.md) · [Configuració](../calibration/position-scoring.json) · [Validació](../calibration/phase-02-4-review.json).

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-050 | Q01: Escala i centralitat | APPROVED | 0–100, mapping ordinal i separació de qualitat/confiança. |
| DEC-051 | Q02: Agregació de rutes i context | APPROVED | 75/25, max de parells independents, max de rutes i contextos. |
| DEC-052 | Q03: Viabilitat i incertesa | APPROVED | Penalitzacions, intervals, llindar 65, marge 8, revisió i abstenció. |
| DEC-053 | Q04: Prototip i proves | APPROVED | Contracte de sortida, proves sintètiques, sensibilitat i límits. |

F2.4 tancada documentalment i tècnicament com a prototip; F2.5 READY. Escala 0–100, correspondència 0/20/50/80/100, nucli/suport 75/25, ajust N/V/E/R 0/−3/−7/−12, mínim inferior 65 i marge robust 8. X exclòs i E/R/U subjectes a revisió segons F2.2. No es valida encara precisió empírica, ni posicions secundàries/terciàries, ni conversions individuals. DEC-045 vinculant.

## CCS · Fase 2.5 — aprovació explícita 2026-11-28

Font: validació de l'usuari V01–V04, tots aprovats, observacions: cap. [Especificació](../calibration/POSITION_VERSATILITY.md) · [Configuració](../calibration/position-versatility.json) · [Validació](../calibration/phase-02-5-review.json).

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-054 | V01: Identitat i sostenibilitat | APPROVED | Posició principal, alternativa sostenible, ús situacional, mínims de capacitat i execució, evidència contextual. |
| DEC-055 | V02: Llindars i independència | APPROVED | Secundària 60/40, terciària 65/35, grups i episodis, ordre robust, ratificació de tercera. |
| DEC-056 | V03: Combinacions i excepcions | APPROVED | 10 parelles i 10 triples, màxim tres, sense adjacència obligatòria, restriccions i incertesa. |
| DEC-057 | V04: Prototip i proves | APPROVED | Contracte de sortida, proves sintètiques, sensibilitat i limitacions. |

F2.5 tancada documentalment i tècnicament com a prototip; F2.6 READY. Secundària: mínim 60, distància màxima 40, 2 grups, 2 episodis, 1 selector. Terciària: mínim 65, distància màxima 35, 3 grups, 2 episodis, 2 selectors i ratificació específica. Centralitat inferior, capacitat i execució mínimes 2; confiança alta/mitjana i oportunitat adequada. Els marges relatius són redundants amb els mínims absoluts a escala 0–100. Màxim tres posicions; ordre justificat, X exclòs, excepcions i incertesa revisades. Cap canvi de puntuació F2.4, cap conversió individual ni validació empírica. DEC-045 vinculant.

## CCS · Fase 2.6-B — correccions explícites 2026-11-28

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-058 | Rodri 2022/23: AP/P | APPROVED | Només camp posicional ordenat; expedient B02. |
| DEC-059 | Phil Foden 2020/21: ES/BA | APPROVED | Només camp posicional ordenat; expedient B08. |
| DEC-060 | Jérémy Doku 2023/24: ES | APPROVED | Només camp posicional ordenat; expedient B12. |

Font: correcció explícita de l'usuari després de l'execució inicial F2.6. [Registre suplementari](../calibration/phase-02-6b-user-labels.json). No modificar la política DEC-045 congelada, ni les prediccions prèvies, ni fitxes individuals; identitats canòniques pendents de vincular. Conformitat general amb els altres senyals exploratoris no equival a validació completa. L'usuari autoritza F2.6-B; no implica aprovació empírica de F2.6. Les noves etiquetes són conegudes abans del recontrast, per tant no holdout.

## CCS · Fase 2.6-B — aprovació explícita 2026-11-28

Font: validació de l'usuari P26B-01–03 aprovats; P26B-04 tancar amb deute de validació i preparar F2.7; observacions cap.

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-061 | P26B-01: Contracte de traducció funcional | APPROVED | Separar zona futbolística, mecanisme observable, responsabilitat sostinguda, transferència física/funcional F2B i evidència contrària o alternativa. Cap equivalència literal de posicions. |
| DEC-062 | P26B-02: Investigació dirigida | APPROVED | Prioritzar rutes i selectors que bloquegen el diagnòstic, documentar oportunitat representativa i independència; no imputar absències ni zeros per manca d'informació. |
| DEC-063 | P26B-03: Doble canal de conversió | APPROVED | Proposta experta argumentada subjecta a ratificació, separada de candidatura que supera F2.4/F2.5. Mateix cànon, restriccions i excepcions; cap publicació automàtica de senyals. Acreditar nucli per presentar un senyal significatiu; concreció operativa F2.7. |
| DEC-064 | P26B-04: Tancament amb deute explícit | APPROVED | F2.6 i F2.6-B tancades documentalment amb deutes D26-01–06 oberts; F2.7 READY. Traslladar contrast independent a F6/F7, resoldre o decidir explícitament deutes abans del recalibratge F8. No validació empírica inferida. |

[Registre de validació](../calibration/phase-02-6b-review.json) · [Deutes oberts](../calibration/phase-02-validation-debt.json). F2.6 CLOSED_WITH_TRACKED_DEBT; F2.7 READY. 13/13 fitxers originals verificats i intactes. L'acceptació de limitacions no és validació empírica. DEC-045 i DEC-058–060 vinculants dins el seu abast. No canvi de fitxes ni del classificador.

## CCS · Fase 2.7 — aprovació final 2026-11-28

Font: validació explícita de l'usuari C27-01–04, tots aprovats, observacions cap.

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-065 | C27-01: Matriu mestra i precedència | APPROVED | Adoptar índex versionat de fonts aprovades, jerarquia i connexions posicionals; no crear fonts competidores ni modificar fórmules. |
| DEC-066 | C27-02: Contracte de traducció i evidència dirigida | APPROVED | Formalitzar DEC-061/062: contracte de cinc camps, traçabilitat, filtre de senyal amb nucli acreditat, oportunitat i priorització de rutes. |
| DEC-067 | C27-03: Doble canal, protecció i publicació | APPROVED | Formalitzar DEC-063: dos canals, discrepàncies, excepcions i terceres, camps protegits, sortides de només lectura i gate F8. |
| DEC-068 | C27-04: Proves i tancament amb deute; entrada F3 | APPROVED | Aprovar lliurament de F2.7 amb resultats i limitacions, mantenir sis deutes i C03 oberts, tancar F2 documentalment i preparar F3 després d'aprovació. |

F2.7 CLOSED; F2 CLOSED_WITH_TRACKED_DEBT; F3 READY. Position Assignment v1.0. [Matriu](../calibration/position-matrix.json) · [validació](../calibration/phase-02-7-review.json) · [deutes](../calibration/phase-02-validation-debt.json). 21 pins RC1 verificats (13 originals, 3 addicionals, 5 implementació). Cap canvi de fórmula, codi executable o resultats; només metadades d'aprovació. D26-01–06 oberts i C03 PARTIAL; F8 bloquejada fins contrast F6/F7 i resolució o acceptació explícita de deute residual. DEC-045 vinculant; no fitxes, catàlegs ni main modificats.

## CCS · Fase 3.1 — aprovació explícita 2026-11-28

Font: validació de l'usuari A31-01–04, tots aprovats, observacions cap.

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-069 | A31-01: Inventari i preservació | APPROVED | Preservar 75 noms/codis, perfils i files originals; recuperar o reconstruir explícitament G01/G02 (146 files). |
| DEC-070 | A31-02: Principis identitaris | APPROVED | Separar posició, arquetip, rol, capacitat i qualitat; precedència posicional F2. |
| DEC-071 | A31-03: Contracte universal | APPROVED | Vuit blocs, evidència contextual, fronteres operatives, solapaments i contraexemples sintètics. |
| DEC-072 | A31-04: Governança i continuïtat | APPROVED | DEC-045, doble canal, protecció de camps, abstenció, dependències F4–F8 i pas a F3.2. |

F3.1 CLOSED; F3.2 READY; F3 IN_PROGRESS. [Contracte 1.0](../calibration/ARCHETYPE_IDENTITY_CONTRACT.md) · [Inventari](../calibration/phase-03-1-inventory.json) · [Validació](../calibration/phase-03-1-review.json). Quatre pins de fonts verificats; no ratificació individual, no validació empírica, no reconstrucció de matrius ni canvi de catàlegs o fitxes. D26-01–06 oberts; C03 PARTIAL.

## CCS · Fase 3.2 — aprovació explícita 2026-11-28
Font: A32-01–04 aprovats; observació «Tot aprovat, valida i fes la Fase 3.3 directament.»

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-073 | A32-01: Identitats BA | APPROVED | 15 identitats operatives, no etiquetes de jugadors. |
| DEC-074 | A32-02: Identitats ES | APPROVED | 15 identitats operatives, no etiquetes de jugadors. |
| DEC-075 | A32-03: Fronteres i traducció | APPROVED | 30 fronteres dirigides, hipòtesis funcionals i solapaments; contrast pendent. |
| DEC-076 | A32-04: Casos, límits i continuïtat | APPROVED | 64 casos especificats, no executats; tancament F3.2 i execució F3.3 autoritzada. |

F3.2 CLOSED; F3.3 READY. [Revisió](../calibration/phase-03-2-review.json). Tres blobs RC1 verificats i preservats; D26-01–06 oberts, C03 PARTIAL. No validació empírica ni canvi de catàlegs.

## CCS · Fase 3.3 — aprovació explícita 2026-11-28
Font: A33-01–04 aprovats; observacions cap.

| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-077 | A33-01: Identitats AL | APPROVED | 15 identitats operatives, no etiquetes de jugadors. |
| DEC-078 | A33-02: Identitats AP | APPROVED | 15 identitats operatives, precedència posicional F2. |
| DEC-079 | A33-03: Identitats P | APPROVED | 15 identitats operatives i restriccions DEC-042. |
| DEC-080 | A33-04: Fronteres, casos i continuïtat | APPROVED | 45 prioritats dirigides, 100 casos especificats no executats, limitacions i pas a F3.4. |

F3.3 CLOSED; F3.4 READY. [Revisió](../calibration/phase-03-3-review.json). Sis blobs d'entrega F3.2/F3.3 verificats i preservats. 75 identitats metodològiques aprovades, 164 casos especificats, no validació empírica. D26-01–06 oberts, C03 PARTIAL; cap canvi de catàlegs ni fitxes.

## CCS · Fase 3.4 — aprovació explícita 2026-11-28
A34-01–04 aprovats; usuari autoritza execució directa F3.5.
| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-081 | A34-01 Semàntica | APPROVED | Cinc dimensions i quatre graus de centralitat, no qualitat. |
| DEC-082 | A34-02 Matriu | APPROVED | 375 cel·les, 10 originals i 365 reconstruïdes ratificades. G01 resolt per reconstrucció, originals absents. |
| DEC-083 | A34-03 Fronteres | APPROVED | 52 parelles i col·lisions; mecanismes discriminatoris. |
| DEC-084 | A34-04 Governança | APPROVED | Tancament F3.4 i execució F3.5; límits empírics preservats. |
F3.4 CLOSED, F3.5 READY. Tres blobs RC1 verificats i preservats. D26-01–06 oberts; C03 PARTIAL.

## CCS · Fase 3.5 — aprovació explícita 2026-11-28
A35-01–04 aprovats; usuari autoritza execució directa F3.6.
| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-085 | A35-01 Matriu d'encaix | APPROVED | 75 files, 718 relacions, 2 originals i 73 reconstruïdes. |
| DEC-086 | A35-02 Fórmula | APPROVED | Mitjanes 60/30/10, M2 exclòs, contrast empíric pendent. |
| DEC-087 | A35-03 Incertesa i fronteres | APPROVED | Intervals, cobertura ponderada, desconeguts no zero, coincidències legítimes. |
| DEC-088 | A35-04 Governança | APPROVED | G02 resolt per reconstrucció, originals absents; tancament F3.5 i execució F3.6. |
F3.5 CLOSED; F3.6 READY. Tres blobs RC1 verificats i preservats. D26-01–06 oberts; C03 PARTIAL. No validació empírica.

## CCS · Fase 3.6 — tancament tècnic explícit 2026-11-28
L'usuari autoritza completar proves, sensibilitat, registre i tancament formal. DEC-089: tancament tècnic amb deutes D36-01–04, no ratificació empírica dels llindars. 192/192 proves sintètiques, 9/9 combinacions de sensibilitat, 14/14 fonts; integració F2 end-to-end i runner Node pendents F3.7. [Revisió](../calibration/phase-03-6-review.json) · [Contracte](../calibration/ARCHETYPE_ASSIGNMENT.md). F3.6 CLOSED_WITH_TRACKED_DEBT; F3.7 READY. D26-01–06 oberts, C03 PARTIAL. No publicació.

## CCS · Fase 3.7 — aprovació explícita 2026-11-28
A37-01–04 aprovats sense observacions.
| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-090 | A37-01 Consolidació i fonts mestres | APPROVED | 75 identitats, 375 cel·les, 718 relacions, 151 selectors, 52 parelles i fonts versionades. |
| DEC-091 | A37-02 Regressions i integració F2–F3 | APPROVED | 346 regressions, 449 integracions, 12 controls, 35 verificacions de pins i 9 configuracions de sensibilitat; Node CLI pendent. |
| DEC-092 | A37-03 Deutes residuals i governança | APPROVED | Nou deutes oberts, D36-03 parcial, C03 PARTIAL; gate F8 mantingut. |
| DEC-093 | A37-04 Tancament F3 i entrada F4 | APPROVED | F3.7 CLOSED; F3 CLOSED_WITH_TRACKED_DEBT; F4 READY. No validació empírica ni autorització de publicació. |

Onze blobs RC1 verificats i preservats. [Revisió aprovada](../calibration/phase-03-7-review.json) · [Deutes](../calibration/phase-03-validation-debt.json). Catàlegs, fitxes, HTML i main intactes.

## CCS · Fase 4.1 — aprovació explícita 2026-11-28
| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-094 | A41-01 Inventari | APPROVED | 36 codis, 718 dependències. |
| DEC-095 | A41-02 Contracte | APPROVED | Definició, valoració, escala i incertesa. |
| DEC-096 | A41-03 M2 | APPROVED | Camp de projecció diferenciat, preservat; exclusió OVR pendent F5. |
| DEC-097 | A41-04 Evidència i continuïtat | APPROVED | Doble canal; 24 casos especificats; autoritza entrega conjunta F4.2/F4.3, no aprovació anticipada. |
F4.1 CLOSED; tres blobs verificats i preservats. G05 separació semàntica resolta, implementació i relació M2/POT pendents; C09 PARTIAL, G08 MISSING. No publicació.

## CCS · Fases 4.2/4.3 — aprovació explícita 2026-11-28
| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-098 | A42-01 Sis atributs de tir | APPROVED | Metodologia i definicions; no calibratge empíric. |
| DEC-099 | A42-02 Set atributs de finalització | APPROVED | Metodologia i definicions; no calibratge empíric. |
| DEC-100 | A42-03 Traducció, fronteres i límits de F4.2 | APPROVED | Metodologia i definicions; no calibratge empíric. |
| DEC-101 | A43-01 Sis atributs de creació | APPROVED | Metodologia i definicions; no calibratge empíric. |
| DEC-102 | A43-02 Set atributs de defensa | APPROVED | Metodologia i definicions; no calibratge empíric. |
| DEC-103 | A43-03 Traducció, fronteres i límits de F4.3 | APPROVED | Metodologia i definicions; no calibratge empíric. |
| DEC-104 | A423-01 Casos, governança i pas a F4.4 | APPROVED | Metodologia i definicions; no calibratge empíric. |
Set aprovacions explícites; usuari autoritza F4.4 directament. Quatre blobs RC1 verificats i preservats. F4.2 CLOSED, F4.3 CLOSED, F4.4 READY. G05/C09 PARTIAL, G08 MISSING; no publicació.

## CCS · Fase 4.4 — aprovació explícita 2026-11-28
| ID | Decisió | Estat | Àmbit |
|---|---|---|---|
| DEC-105 | A44-01 R1/R2 | APPROVED | Rebot i responsabilitat de possessió. |
| DEC-106 | A44-02 A1–A6 | APPROVED | Capacitat física, aplicació i esforç. |
| DEC-107 | A44-03 M1/M2 | APPROVED | Tres components M1, agregació pendent; M2 projecció, escala i POT/OVR F5. |
| DEC-108 | A44-04 Continuïtat | APPROVED | 38 casos especificats, cobertura 36/36; autoritza F4.5. |
Tres blobs RC1 verificats i preservats. F4.4 CLOSED; F4.5 READY. G05/C09 PARTIAL, G08 pendent; D26/D36 i C03 preservats. No publicació.

## CCS · Fase 4.5 — aprovació explícita 2026-11-28
- DEC-109 — A45-01 Escala universal i extrems: APPROVED.
- DEC-110 — A45-02 175 ancoratges funcionals: APPROVED.
- DEC-111 — A45-03 Agregació M1 i separació M2: APPROVED.
- DEC-112 — A45-04 Incertesa, casos i continuïtat: APPROVED.
Tres blobs verificats i preservats. F4.5 CLOSED; F4.6 READY. Usuari autoritza execució directa. Ancoratges normatius i M1 igualitari aprovats; contrast empíric pendent. M2 diferit F5; G05/C09 PARTIAL, G08 pendent; no publicació.

## CCS · Fase 4.6 — aprovació explícita 2026-11-28
- DEC-113 — A46-01 Motor de traducció estructurada i evidència: APPROVED.
- DEC-114 — A46-02 Doble canal, incertesa i protecció de camps: APPROVED.
- DEC-115 — A46-03 Agregació M1 i encaix amb intervals: APPROVED.
- DEC-116 — A46-04 Proves, limitacions i continuïtat: APPROVED.
Cinc blobs verificats i preservats; 215/215 proves registrades verificades (no reexecució). F4.6 CLOSED_WITH_TRACKED_DEBT; F4.7 READY. G08 PARTIAL: contracte i consumidor executable ratificats; traducció empírica i integració F7 pendents. G05/C09 PARTIAL, M2 F5. Node CLI, correspondència dels 325 casos, regressions, autenticació d'autoritat i contrast empíric pendents. No publicació.

## CCS · Fase 4.7 — tancament autoritzat 2026-11-28
- DEC-117 — Consolidació 36 camps i 175 ancoratges: APPROVED_UNDER_EXPLICIT_CLOSURE_AUTHORIZATION.
- DEC-118 — Regressions, integració i correcció tècnica M1 1.0.1: APPROVED_UNDER_EXPLICIT_CLOSURE_AUTHORIZATION.
- DEC-119 — Traçabilitat i 16 deutes: APPROVED_UNDER_EXPLICIT_CLOSURE_AUTHORIZATION.
- DEC-120 — Tancament F4 amb deute i entrada F5: APPROVED_UNDER_EXPLICIT_CLOSURE_AUTHORIZATION.
Autorització explícita: completar definitivament F4.7 i tancar F4. Correcció tècnica M1 1.0.1 adoptada, original preservat. 1010/1010 regressions, 215/215 patch, 567/567 integració corregida, 9/9 sensibilitats. 325 casos inventariats (190 analogies parcials, 135 documentals); 16 deutes (14 OPEN,2 PARTIAL). Node CLI i contrast empíric pendents. F4 CLOSED_WITH_TRACKED_DEBT; F5 READY; no publicació.

## CCS · Fase 5.1 — aprovació explícita 2026-11-28
- DEC-121 — A51-01 Inventari i autoritat per camp: APPROVED.
- DEC-122 — A51-02 Contracte conceptual OVR/POT: APPROVED.
- DEC-123 — A51-03 Temporalitat i disponibilitat: APPROVED.
- DEC-124 — A51-04 Governança, conflictes i continuïtat: APPROVED.
Tres blobs verificats i preservats. 648 camps auditats, 13 OVR DEC-016, 0 POT allowlisted, 8 flags sense decisió vinculada; 28 casos especificats no executats. Nivell representatiu temporada-etapa, tres modes de coneixement i disponibilitat sense penalització fixa ratificats conceptualment; implementació F5.4/F5.5/F7 pendent. F5.1 CLOSED; F5.2 READY. No nous ancoratges, pesos, fórmula ni sostre; 16 deutes preservats. No publicació.

## CCS · Fase 5.2 — aprovació explícita 2026-11-28
- DEC-125 — A52-01 Escala universal i bandes: APPROVED.
- DEC-126 — A52-02 Sostre ordinari 96 i 97 reservat: APPROVED.
- DEC-127 — A52-03 50 ancoratges sintètics i comparabilitat: APPROVED.
- DEC-128 — A52-04 Autoritat, casos i continuïtat: APPROVED.
Tres blobs verificats i preservats. Domini OVR 0–97, 0–96 ordinari, 97 reservat amb ratificació específica, 98/99 exclosos; 10 bandes i 50 ancoratges normatius. 13 OVR aprovats previs, 0 POT allowlisted; cap ratificació individual opcional en aquesta aprovació. 100/100 controls de domini, 70 casos nous especificats no executats. C04 resolt normativament, G07 PARTIAL fins POT F5.5. F5.2 CLOSED; F5.3 READY. 16 deutes preservats; no publicació.

## CCS · Fase 5.3 — aprovació explícita 2026-11-28
- DEC-129 — A53-01 Matriu de 175 pesos i normalització: APPROVED.
- DEC-130 — A53-02 Exclusió M2 de l'OVR: APPROVED.
- DEC-131 — A53-03 Especialització, redundàncies i política posicional: APPROVED.
- DEC-132 — A53-04 Diagnòstics, incertesa i continuïtat: APPROVED.
Quatre blobs verificats i preservats. 175 pesos, cinc vectors 10.000 BP, M2 exclòs OVR; posició principal F2, secundàries diagnòstiques. 420/420 aritmètiques, 24 casos semàntics especificats. G06 reconstrucció normativa resolta, G05/C09 PARTIAL fins POT. F5.3 CLOSED_WITH_TRACKED_DEBT; F5.4 READY. No validació empírica ni publicació.

## CCS · Fase 5.4 — aprovació explícita 2026-11-28
- DEC-133 — A54-01 Transformació OVR candidata per trams: APPROVED.
- DEC-134 — A54-02 Incertesa, cobertura i extrems: APPROVED.
- DEC-135 — A54-03 Prototip, autoritat i doble canal preliminar: APPROVED.
- DEC-136 — A54-04 Proves, limitacions i continuïtat: APPROVED.
Cinc blobs verificats. Model B normatiu, 1054/1054 proves V8; no calibratge empíric ni integració completa. F5.4 CLOSED_WITH_TRACKED_DEBT; F5.5 READY. 16 deutes preservats i nous deutes OVR a consolidar F5.7. No publicació.

## CCS · Fase 5.5 — aprovació explícita 2026-11-28
- DEC-137 — A55-01 Definició POT, sòl OVR i horitzó: APPROVED.
- DEC-138 — A55-02 Temporalitat i desenvolupament per escenaris: APPROVED.
- DEC-139 — A55-03 M2 alias derivat i preservació del llegat: APPROVED.
- DEC-140 — A55-04 Prototip, incertesa, autoritat i continuïtat: APPROVED.
Sis blobs verificats i preservats. F5.5 CLOSED_WITH_TRACKED_DEBT; F5.6 READY. 510/510 proves registrades, no reexecució; 16 deutes preservats. Sense publicació.

## CCS · Fase 5.6 — aprovació explícita 2026-11-28
- DEC-141 — A56-01 Arquitectura, contractes i orquestrador integral: APPROVED.
- DEC-142 — A56-02 Integració posicional, arquetips, atributs, OVR i POT: APPROVED.
- DEC-143 — A56-03 Doble canal, autoritat, incertesa i governança: APPROVED.
- DEC-144 — A56-04 Proves, regressions, limitacions i continuïtat: APPROVED.
13 blobs verificats i preservats; 310/310 proves integrals i 3365/3365 regressions V8 adaptades registrades (no reexecució en aquest tancament). F5.6 CLOSED_WITH_TRACKED_DEBT; F5.7 READY. 16 deutes preservats. No publicació.

## CCS · Fase 5.7 — aprovació explícita 2026-11-29
- DEC-145 — A57-01 Sistema mestre OVR/POT i precedència normativa: APPROVED.
- DEC-146 — A57-02 Auditoria, reexecució i traçabilitat de casos: APPROVED.
- DEC-147 — A57-03 Conflictes, deutes i governança de tancament: APPROVED.
- DEC-148 — A57-04 Tancament de la Fase 5 i entrada al Golden Dataset: APPROVED.
8 blobs verificats i preservats; 34 lliurables històrics i 42 pins d'integració intactes. 331 comprovacions F5.7 registrades i 3365 regressions F5.6 verificades documentalment; no reexecució en aquest tancament. F5.7 i F5 CLOSED_WITH_TRACKED_DEBT. 16 deutes heretats + 8 línies residuals vinculades. F6 PLANNING: desenvolupar pla detallat abans d'executar; F6.1 NOT_STARTED. No publicació ni validació empírica.

## CCS · Pla director F6 — aprovació explícita 2026-11-29
- DEC-149 — P6-01 Arquitectura i abast: APPROVED.
- DEC-150 — P6-02 Dimensionament i mostreig: APPROVED.
- DEC-151 — P6-03 Independència, etiquetatge i partició: APPROVED.
- DEC-152 — P6-04 Proves, deutes i gates: APPROVED.
Pla 1.0 aprovat; 180 jugadors/220 expedients objectiu orientatiu, particions per grup a ratificar F6.2. F6 IN_PROGRESS; F6.1 READY. Sense noves etiquetes individuals ni publicació.

## CCS · Fase 6.1 — aprovació explícita 2026-11-29
- DEC-153 — A61-01 Inventari del pilot, reconciliació d'identitats i camps: APPROVED.
- DEC-154 — A61-02 Autoritat, correccions, flags i quarantena: APPROVED.
- DEC-155 — A61-03 Recuperació històrica, fonts i incidències: APPROVED.
- DEC-156 — A61-04 Marc mostral candidat, deutes i continuïtat: APPROVED.
10 lliurables i 16 fonts verificades; 28 comprovacions registrades, 24 deutes preservats. F6.1 CLOSED_WITH_TRACKED_DEBT; F6.2 READY. Sense canvis de fitxes ni ratificacions noves.

## CCS · Fase 6.2 — aprovació explícita 2026-11-29
- DEC-157 — A62-01 Dimensionament, selecció i cobertura d'estrats: APPROVED.
- DEC-158 — A62-02 Particions, exposició i quarantena holdout: APPROVED.
- DEC-159 — A62-03 Casos límit, lot pilot, reserves i protocol de fonts: APPROVED.
- DEC-160 — A62-04 Traçabilitat, deutes i autorització F6.3: APPROVED.
Observacions: cap. 11 lliurables RC1 verificats i preservats; 23/23 controls estàtics registrats (no reexecució). F6.2 CLOSED_WITH_TRACKED_DEBT; F6.3 READY, exclusivament primer lot de 24 expedients de desenvolupament. Holdout en quarantena; 24 deutes preservats; cap publicació.

## CCS · Fase 6.3-L01C — aprovació explícita 2026-11-29
- DEC-161 — A63C-01 Arquitectura mestra i suficiència per camp: APPROVED.
- DEC-162 — A63C-02 Acceptació de dades físiques documentades amb incertesa explícita: APPROVED.
- DEC-163 — A63C-03 Cobertura, limitacions i protocol d'ampliació: APPROVED.
Observacions: sol·licita la conversió total dels cinc jugadors i pregunta si el sistema està preparat. Autoritza aplicar el model als 19 restants, sense iniciar F6.4. Cap ratificació individual, canvi de motor o publicació; 24 deutes preservats.

## CCS · Pla director de reforma 2.0 — aprovació explícita 2026-11-29
- DEC-164 — A-R01 Nova filosofia i arquitectura de tres canals: APPROVED.
- DEC-165 — A-R02 Relaxació documental, inferències i nivells E0–E3: APPROVED.
- DEC-166 — A-R03 Reforma operativa de posicions, arquetips, atributs, OVR i POT: APPROVED.
- DEC-167 — A-R04 Pla de treball R0–R8 i criteris de validació: APPROVED.
Observacions: cap. Pla proposat blob 22901508eeddf15bceeea6065b71f95852d5575f, commit 50477385f1a02c5afdcc9f2be21d9e6817b50d4b. Autorització immediata: R0 íntegra; R1–R6 seqüencials segons revisions; R7–R8 després de revisar E02. Canal A preservat, B provisional, C independent. F6.4 i holdout intactes; no canvi de motors actius, ni publicació ni resolució automàtica de deutes.

## CCS · Reforma 2.0 · R0 — aprovació explícita 2026-11-29
- DEC-168 — A-R0-01 Baseline congelada, reexecució i límits Node: APPROVED.
- DEC-169 — A-R0-02 Inventari de gates i separació d'integritat/suficiència/publicació: APPROVED.
- DEC-170 — A-R0-03 ADR, mapa de migració i deutes preservats: APPROVED.
- DEC-171 — A-R0-04 Tancament R0 amb limitacions i autorització R1: APPROVED.
Observacions: cap. 8 lliurables R0 i 42 pins originals confrontats amb arbre Git; 48 controls R0 registrats, no reexecució en tancament. R0 CLOSED_WITH_TRACKED_DEBT; R1 autoritzada. 24 deutes preservats; Node pendent; no F6.4 ni holdout ni publicació.

## CCS · Reforma 2.0 · R1 — aprovació explícita 2026-11-29
- DEC-172 — A-R1-01 Tres canals, autoritat i protecció de camps: APPROVED.
- DEC-173 — A-R1-02 Nivells E0–E3, suficiència i intervals provisionals: APPROVED.
- DEC-174 — A-R1-03 Temporalitat, físic i admissibilitat documental: APPROVED.
- DEC-175 — A-R1-04 Contractes, proves, limitacions i autorització R2: APPROVED.
Observacions: cap. 8 lliurables R1 i 42 pins originals verificats. R1 CLOSED_WITH_TRACKED_DEBT; R2 autoritzada. Contractes RC1 preservats amb aprovació per registre, amplades provisionals 20/8 subjectes a contrast; Node i adaptador E3 pendents. No F6.4 ni holdout ni publicació.

## CCS · Reforma 2.0 · R2 — aprovació explícita 2026-11-29
- DEC-176 — A-R2-01 Catàleg de 40 indicadors, 35 capacitats i relacions condicionals: APPROVED.
- DEC-177 — A-R2-02 Contracte, adaptador i recerca adaptativa: APPROVED.
- DEC-178 — A-R2-03 Cinc vectors experimentals, traçabilitat i limitacions: APPROVED.
- DEC-179 — A-R2-04 Proves, tancament R2 i autorització R3: APPROVED.
Observacions: cap. 9 lliurables R2 i 42 pins originals verificats. R2 CLOSED_WITH_TRACKED_DEBT; R3 autoritzada. Codificació manual, pressupostos candidats i Node pendent preservats. No F6.4 ni holdout ni publicació.

## CCS · Reforma 2.0 · R3 — aprovació explícita 2026-11-29
- DEC-180 — A-R3-01 Motor posicional operatiu, viabilitat física i polivalència: APPROVED.
- DEC-181 — A-R3-02 Motor d'arquetips, mecanismes i rivals plausibles: APPROVED.
- DEC-182 — A-R3-03 Cinc propostes provisionals i cas condicional Mølby: APPROVED.
- DEC-183 — A-R3-04 Proves, limitacions i autorització R4: APPROVED.
Observacions: cap. 8 lliurables R3 i 42 pins originals verificats. R3 CLOSED_WITH_TRACKED_DEBT; R4 autoritzada. Propostes provisionals, no aprovació individual canònica. Mølby condicional; Node i calibratge pendents. No F6.4 ni holdout ni publicació.

## CCS · Reforma 2.0 · R4 — aprovació explícita 2026-11-29
- DEC-184 — A-R4-01 Catàleg de 35 capacitats, ancoratges i estimació contextual: APPROVED.
- DEC-185 — A-R4-02 Motor operatiu, intervals, coherència i M1 derivat: APPROVED.
- DEC-186 — A-R4-03 Cinc vectors complets provisionals, distribució E0/E1 i cas condicional: APPROVED.
- DEC-187 — A-R4-04 Proves, limitacions i autorització R5: APPROVED.
Observacions: cap. 16 pins R4 verificats (9 fonts i 7 lliurables), baseline c316bb2e8f0d36cd3c5910a38abc61110b02de07 preservada. R4 CLOSED_WITH_TRACKED_DEBT; R5 autoritzada. 175 punts provisionals, 112 E0/63 E1; Mølby condicional, 24 deutes, Node pendent. Sense ratificació individual, F6.4, holdout ni publicació.

## CCS · Reforma 2.0 · R5 — aprovació explícita 2026-11-29
- DEC-188 — A-R5-01 Motor OVR operatiu, pesos congelats, transformació i diagnòstics: APPROVED.
- DEC-189 — A-R5-02 POT per tres escenaris, temporalitat, incertesa i M2 derivat: APPROVED.
- DEC-190 — A-R5-03 Quatre valoracions provisionals i diagnòstic condicional Mølby: APPROVED.
- DEC-191 — A-R5-04 Proves, deutes, limitacions i autorització R6: APPROVED.
Observacions: cap. 15 pins R5 verificats (9 fonts i 6 lliurables), baseline c8b3763a9d8a91674688efba9e1f4827ad353c90 preservada. R5 CLOSED_WITH_TRACKED_DEBT; R6 autoritzada. Quatre OVR/POT/M2 provisionals; Mølby condicional, 24 deutes, Node pendent. Sense ratificació individual, F6.4, holdout ni publicació.

## CCS · Reforma 2.0 · R6 — aprovació explícita 2026-11-29
- DEC-192 — A-R6-01 Orquestrador integral, traçabilitat i protecció d'autoritat: APPROVED.
- DEC-193 — A-R6-02 Cinc fitxes E02, quatre completes i Mølby condicional: APPROVED.
- DEC-194 — A-R6-03 Contrast A/B, diagnòstics esportius i deutes abans d'escalar: APPROVED.
- DEC-195 — A-R6-04 Proves, limitacions i autorització condicionada R7: APPROVED.
Observacions: cap. 36 pins únics R6 verificats (31 fonts, 7 lliurables, 2 compartits), baseline 552c2eed1e5404fdf5e0f7f37dad93c081d82fbe preservada. R6 CLOSED_WITH_TRACKED_DEBT; R7 autoritzada amb anàlisi de debilitats E02. 4 completes, 1 condicional; 24 deutes preservats; Node pendent. Sense ratificació individual, F6.4, holdout ni publicació.

## CCS · HCP-0 · 2026-11-30
- DEC-196 — Registrar les 13 correccions explícites de l'usuari com a referències normatives de desenvolupament HCP; autoritzar primer bloc de deu i diagnòstic. APPROVED. No canvis a fórmules, cànon ni holdout. R7 continua oberta; arquetips nous de Laudrup, Savićević i Payet no especificats. Baseline R7 7bc1af2be006fceaffc1d213a6897eab02467b7b.

## CCS · HCP-M08 · 2026-11-30
- DEC-197 — Registrar les quinze revisions explícites 2008/09 com a referències normatives de desenvolupament HCP, prioritzar jugadors moderns abans dels històrics i diagnosticar discrepàncies. APPROVED. 28 referències totals, dos mètodes no comparables com a validació independent. Young/Hamšík: arquetip principal pendent; conservar submissió literal. No canvis de fórmula, cànon ni holdout; R7 oberta, R8 no autoritzada. Blob revisió c29dc8ec691b1f11af31cd05e3ad7e7c7eac3dd8.

## CCS · 2.1 · 2026-11-30
- DEC-198 — Autorització de l'usuari per consolidar el CCS 2.1 i comprovar-lo amb el FC Barcelona 2008/09. EXECUTED_AS_WORKING_CANDIDATE. 28 referències confirmades, 15 no confirmades excloses; 12 esborranys, 17 proves d'orquestració, 8 d'overlay i 6 readback superades. Preview separat ae1c9086d2a8bb3c0336fb2dae3f43f440873478. Pesos i fórmula congelats, llindar diagnòstic provisional 3; atributs E0, físic pendent, no validació cega ni Node/navegador. R7 oberta, cànon i index oficial intactes; no autorització R8 o holdout.

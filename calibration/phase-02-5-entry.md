# CCS Fase 2.5 — Polivalència i posicions alternatives: contracte d'entrada
2026-11-28 · REVIEW_REQUIRED. Prototip RC1 desenvolupat i comprovat sintèticament, pendent d'aprovació.
## Entrades vinculants
F1 (27 regles, especialment U14/U17/U22/U23/U24), F2.1 DEC-040, F2.2 DEC-041–044, F2.3 DEC-046–049, F2.4 DEC-050–053 (position-scoring.json v1.0 i prototip), DEC-045 reference-policy.json. C03 parcial. F2.4 només recomana candidat principal, no publica posicions; 28 casos sintètics i 23 invariants superats, no contrast empíric.
## Blocs de treball proposats
1. Definir posició secundària sostenible, terciària excepcional, ús situacional, candidat incert i posició descartada. Separar capacitat funcional de necessitat de plantilla, funció tàctica puntual i qualitat competitiva.
2. Desenvolupar criteris de sostenibilitat: evidència independent de responsabilitat en cada context, capacitat i execució adequades, repetició i oportunitats, compatibilitat física, responsabilitats ofensives/defensives segons ruta; no exigir totes les capacitats. D09/D10 com a suport contextual, no bonus duplicat.
3. Definir llindars candidats d'encaix i diferència relativa per secundària/terciària amb intervals, cobertura i incertesa; justificar-los i provar-los. No modificar mínim principal 65, marge robust 8 o pesos F2.4 sense aprovació explícita separada. No confondre segon candidat del rànquing amb secundària.
4. Matriu de les deu parelles i les deu combinacions de tres posicions distintes (sense imposar adjacència ni prohibicions noves); considerar ordre de posicions, contrast funcional i excepcions. Una sola posició és resultat legítim. Màxim tres posicions registrades segons estructura vigent; tercera excepcional i argumentada.
5. Precedència: X no assignable sense decisió explícita específica; E/R revisió obligatòria, U incertesa; no forçar alternatives per equilibrar equip. Si el principal és REVIEW_REQUIRED, mantenir candidats sense convertir el rànquing en llista oficial. Casos confirmats protegits i discrepàncies elevades a revisió.
6. Contracte de sortida: candidat principal, alternatives sostenibles o pendents, ús situacional separat, motiu d'inclusió/exclusió, evidències i grups independents, grau físic, puntuació/interval, confiança, estat i versió. L'ordre reflecteix representativitat, no OVR.
7. Prototip complementari i proves sintètiques: especialista d'una sola posició, híbrid de dues, triple justificat, duplicació d'evidència, alternatives només tàctiques, X/E/R/U, empat principal, falta de capacitat, falta de dades, necessitat de plantilla, casos no adjacents i invariància davant qualitat. No modificar motor F2.4 sense justificació i aprovació. Congelar proposta abans F2.6.
## Política de referències
DEC-045: només camps explícitament validats amb procedència comprovada poden ser referències positives; no usar conversions provisionals, proves antigues o OVR/POT previs per determinar regles. Casos sintètics per al disseny i proves. Contrast amb evidència futbolística independent a F2.6, predicció abans d'etiqueta; preservar camps aprovats.
## Entregables previstos
POSITION_VERSATILITY.md, position-versatility.json, prototip complementari, fixtures i resultats reproduïbles, registre de validació. Noms orientatius. No alterar fitxes, catàlegs ni HTML.
## Sortida
Criteris explícits per una, dues o tres posicions, matriu de combinacions, mecanisme executable, proves executades i limitacions, aprovació explícita. F2.6 READY només després de tancar F2.5. C03 continua parcial fins contrast independent.

## Entrega RC1
[Especificació](POSITION_VERSATILITY.md) · [configuració](position-versatility.json) · [casos](phase-02-5-cases.json) · [resultats](phase-02-5-results.json) · [prototip](prototype/position-versatility.mjs) · [runner](prototype/test-position-versatility.mjs). 31/31 hipòtesis i 28/28 invariants superats, 267/279 coincidències de sensibilitat; relectura i reexecució verificades. V01–V04 pendents d'aprovació. F2.6 PENDING. No contrast empíric ni canvi de fitxes; C03 parcial.

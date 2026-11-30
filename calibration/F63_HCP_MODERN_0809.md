# CCS · HCP-M08 — Revisió humana i diagnòstic comparatiu
Data: 2026-11-30. DEC-197. Estat: REVIEW_REGISTERED; DIAGNOSTIC_READY, no recalibratge ratificat.

## Autoritat i abast
15 referències 2008/09 explícites + 13 referències HCP-0 = 28. Els deu esborranys històrics HCP-A es preserven i s'ajornen a petició de l'usuari. R7 no es tanca, R8 no autoritzada, holdout Golden en quarantena. Cap alteració del cànon ni de les fórmules. No es barregen els errors dels dos lots: HCP-0 deriva de R7; HCP-M08 és proposta experta ràpida conscient de les correccions anteriors, sense execució integral, vectors d'atributs ni validació cega. Els valors d'alçada són orientatius de la proposta anterior, no verificats; identitats no enllaçades al cànon.

## Mètriques (calculades sobre el JSON registrat)
| Mètrica | HCP-0 (13) | HCP-M08 (15) |
|---|---:|---:|
| OVR mitjà inicial | 79,00 | 86,73 |
| OVR mitjà revisat | 84,92 | 85,67 |
| Error signat humà menys inicial | +5,92 | −1,07 |
| MAE OVR | 5,92 | 1,73 |
| MAE POT | 2,54 | 1,40 |
| OVR ±2 | 3/13 | 10/15 |
| Posició principal coincident | 10/13 | 13/15 |
| Ordre posicional coincident | 9/13 | 12/15 |
| Conjunt de posicions coincident | 9/13 | 14/15 |
| POT−OVR inicial mitjà | 4,92 | 3,00 |
| POT−OVR revisat mitjà | 1,23 | 2,93 |
| POT=OVR revisat | 5/13 | 1/15 |

## Hipòtesis i proves proposades (no aprovades encara)
H1 Escala i context: no sumar +6 globalment; 10/15 OVR del lot modern baixen, 2 pugen, 3 iguals. Només 3/15 són superestrelles revisades, versus 5 inicials. Provar ancoratge per rendiment de temporada i diferenciació rol/impacte, sense valoració per fama o trajectòria posterior.
H2 Atributs i especialització: contrast Pirlo/Pepe versus Ibrahimovic/Ribéry/Dzeko; no atribuir causalitat als pesos sense vectors comparables. Congelar fitxes de 6-10 casos i comparar estimador/índex/pesos/transformació un factor cada vegada.
H3 Posicions: 11/15 amb secundària, 2 canvis de prioritat (Young, Hamsik) i una ampliació (Villa). Separar posició principal, secundària i sostenibilitat. No inferir per alçada sola. Young AL/ES amb ES-04; Hamsik AL/AP amb AP-05; conservar literal i obrir arquetip principal pendent, no substituir automàticament.
H4 POT: 10 baixades, 1 pujada, 4 iguals; Misimovic 84=84; Messi 92/96, Young 80/86, Hamsik 81/88, Dzeko 84/89. Provar sostre sostenible, edat i fase de maduresa, amb tall temporal explícit; no utilitzar carrera futura com a evidència prospectiva ni inferir edat com a regla rígida.
H5 Mostra: 28 referències normatives de desenvolupament; cap OVR revisat inferior a 79, 3 superestrelles 2008/09 i 1 anterior. Cal ampliar nivell modest/mitjà, posicions i edats, i separar validació cega nova de Golden holdout.

## Següent pas proposat
Nou lot modern diversificat de 15 (mateixa temporada i quatre lligues; nivells baixos/mitjans, especialistes, joves i veterans, sense repetir els 28). Després, reconstruir vectors i executar comparació de components amb baseline congelada, comparar error i ordenació, revisar POT i arquetips; reservar una mostra moderna separada per comprovar generalització. Tornar als deu històrics després de calibrar. No aprovar ajustos només amb les 28 etiquetes, ni considerar les quinze propostes automàtiques o prova independent.

## Fitxers
- [Revisió moderna](golden-dataset/experiments/f63-hcp-modern-0809-review.json), blob c29dc8ec691b1f11af31cd05e3ad7e7c7eac3dd8
- [Referències inicials](golden-dataset/experiments/f63-hcp-human-references.json), blob 7fd0790a58716d45f0aac8079a23f9b4db646449

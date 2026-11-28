# CCS Fase 2.4 — Sistema de puntuació posicional: contracte d'entrada
2026-11-28 · READY. No és encara una fórmula aprovada ni implementada.
## Entrades vinculants
F1 (27 regles), F2.1 DEC-040, F2.2 DEC-041–044 (physical-matrix.json), F2.3 DEC-046–049 (functional-matrix.json v1.0), DEC-045 (reference-policy.json). 20 casos sintètics F2.3: filtre físic executat, hipòtesis funcionals no classificades. C03 parcial.
## Blocs de treball proposats
1. Definir unitat de puntuació d'encaix posicional, diferenciada d'OVR, POT, capacitat general i confiança. No convertir ordinal 0–4 en cardinal sense justificació i validació.
2. Agregació per indicador i ruta: centralitat com a senyal d'identitat, capacitat/execució com a suport de sostenibilitat, preferència i context com a evidència; ponderar indicadors amb control de dependència, evitar duplicació d'observacions i no comptar D09/D10 com a eixos posicionals autònoms.
3. Dissenyar puntuació comparable entre les cinc posicions i rutes alternatives; evitar afavorir rutes amb més indicadors o posicions amb més dades. Explicitar normalització, tractament de contradiccions i evidències negatives. No exigir totes les característiques d'una posició.
4. Integrar viabilitat física: X impedeix assignació llevat decisió explícita, E/R requereixen revisió, U manté incertesa; N/V orienten però no imposen posició. No duplicar alçada/pes en D09. Definir contribució física i funcional sense anul·lar DEC-041–044.
5. Tractar desconeguts com null, no zero; cobertura de l'evidència, confiança, intervals de puntuació o alternatives equivalents, criteris d'abstenció i marges entre candidats. No premiar disponibilitat de dades modernes.
6. Contracte de sortida: candidats ordenats, grau físic, ruta/s, puntuació i incertesa, evidències i contradiccions, justificació, estat REVIEW_REQUIRED quan correspongui. F2.5 definirà assignació secundària/terciària sostenible.
7. Prototip executable amb proves sintètiques, casos límit, monotonia raonable, sensibilitat a pesos, invariància davant duplicats, valors desconeguts, comparabilitat de rutes i restriccions. Congelar proposta abans de contrast real F2.6.
## Política d'independència
DEC-045: no llegir ni utilitzar conversions 2008/09 provisionals, experiments antics o etiquetes no validades per ajustar pesos o il·lustrar encerts. Usar perfils sintètics i evidència real independent. Si es contrasten camps aprovats, verificar procedència per camp/temporada i mantenir-los separats de la construcció de la fórmula; prova independent F2.6.
## Entregables previstos
POSITION_SCORING.md, position-scoring.json, prototip i proves reproduïbles, registre de resultats i grups de validació. Noms orientatius, reutilitzar estructures existents si escau. Cap canvi de jugador, catàleg ni artefacte.
## Sortida
Fórmula candidata explícita, pesos i marges justificats, proves executades amb resultats i limitacions, validació de l'usuari. No donar per validada empíricament la classificació fins F2.6; no avançar F2.5 abans d'aprovació F2.4.

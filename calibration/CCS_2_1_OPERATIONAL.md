# CCS 2.1 · protocol operatiu i prova Barça 2008/09
2026-11-30 · DEC-198 · OPERATIONAL_CANDIDATE / WORKING_PREVIEW_AVAILABLE

## Objectiu i estat
El CCS torna a servir la producció de l'Artifact. Es preserven les normes, les fases CCS 2.0, l'escala, els 75 arquetips, els 35 atributs i M2, els pesos F5.3 i la transformació F5.4. No s'ha reobert cap cicle massiu de calibratge; R7 documental continua IN_PROGRESS, R8 i holdout no autoritzats. L'autorització actual és consolidar i provar, no ratificar automàticament tots els jugadors o publicar al cànon.

## Protocol de producció
1. Identificar jugador, club, temporada i elegibilitat; registrar fonts específiques de l'etapa, físic i discrepàncies. +15 cm i +7 kg; mai inventar mesures; camp desconegut resta pendent.
2. Interpretar rol i capacitats funcionals, no traducció literal de posició futbolística. Assignar de 1 a 3 posicions ordenades si sostenibles; aplicar matriu física. X és bloqueig; E/R/U revisió explícita. Arquetip de posició principal.
3. Seleccionar com a mínim dues referències HCP comparables (rol, nivell, físic, temporada, edat, especialització), justificar valoració experta OVR i sostre POT amb temporalitat. No sumar punts globalment, ni imposar una bonificació POT; POT >= OVR. No usar dades posteriors com a evidència contemporània.
4. Construir 35 atributs amb estimacions contextuals i fonts, sense convertir gols o faltes directament en percentatges de bàsquet. Preservar diferència entre E0 i evidència real. M2 = POT i exclòs d'OVR.
5. Contrastar OVR expert amb índex matemàtic original. Llindar provisional |diferència| > 3 per revisió; no ajustar atributs per forçar un resultat. OVR expert és proposta de treball, càlcul diagnòstic separat. No confondre coincidència amb exactitud independent.
6. Control d'identitat, camps protegits, física, arquetip, 36 camps i rangs, coherència de posicions en cada quintet, 48 minuts i 240 minuts-jugador. >30 minuts només per OVR >=90. Exceptions/reviews registrades; no publicació automàtica.
7. Incorporar esborranys coherents a la versió de treball; correcció humana posterior preserva original, valor nou i autoritat. No exigir aprovacions de cada pas; consultar només discrepàncies materials. La integració al cànon segueix l'autoritat del projecte.
8. Estendre el mateix format a les altres plantilles. El pilot actual requereix propostes expertes d'entrada; no és un extractor autònom de futbol ni un model entrenat. No extrapolar precisió a altres èpoques.

## Autoritat i referències
28 HCP explícites: DEC-196 (13), DEC-197 (15). Allowlist anterior preservada; 15 Modern II no enviades no es consideren confirmades. Messi ES/BA és la referència HCP nova; ES anterior es preserva en cànon. Tres HCP directes (Messi, Xavi, Touré) i cinc OVR protegits (Keita, Hleb, Guðjohnsen, Bojan, Pedro). Quatre OVR experts nous, no verificats individualment. Els dos arquetips conflictius Young/Hamšík romanen pendents. No es fan servir les 324 conversions antigues com a etiquetes de veritat.

## Resultats del pilot
| Jugador | POS | Arquetip | OVR expert | OVR matemàtic | POT | Minuts |
|---|---|---|---:|---:|---:|---:|
| Lionel Messi | ES/BA | ES-01 | 92 | 90 | 96 | 32 |
| Xavi Hernández | BA | BA-01 | 91 | 89 | 92 | 28 |
| Samuel Eto’o | ES/AL | ES-07 | 90 | 90 | 90 | 32 |
| Thierry Henry | AL/AP | AL-01 | 88 | 88 | 88 | 28 |
| Andrés Iniesta | BA/ES | BA-05 | 89 | 90 | 93 | 24 |
| Yaya Touré | AP/P | AP-11 | 85 | 87 | 88 | 24 |
| Sergio Busquets | AP/P | AP-04 | 81 | 81 | 91 | 20 |
| Seydou Keita | AP | AP-02 | 83 | 85 | 83 | 24 |
| Eiður Guðjohnsen | P/AP | P-05 | 81 | 82 | 81 | 12 |
| Aleksandr Hleb | AL/ES | AL-08 | 81 | 79 | 82 | 16 |
| Bojan Krkić | ES | ES-06 | 79 | 78 | 87 | 0 |
| Pedro Rodríguez | ES | ES-05 | 77 | 78 | 85 | 0 |
12/12 esborranys, 420 atributs + 12 M2. Error absolut mitjà entre criteris: 1,1667; tots dins de ±2; 0 bloquejos, 0 flags de discrepància >3; tots amb E0 i físic pendent de recontrast. 10 actius, Bojan i Pedro reserves; 240 minuts, 12 trams vàlids, 5 quintets. Els 12 membres són l'abast pilot prèviament aprovat, no cens exhaustiu del filial.
17/17 proves d'orquestració realment executades en V8; 8/8 comprovacions d'overlay; 6/6 comprovacions de readback de l'HTML. Compilació del builder original en V8 amb adaptador de fitxers i escuts recuperats del mateix index original (no Node natiu). Builder: 1 edició, 20 equips, 380 partits, 324 participacions; index oficial intacte, altres 312 participacions i calendari idèntics. No s'ha provat renderitzat en navegador. Fitxes tàctiques i mercat preservats excepte els ajustos de la rotació.
El registre físic existent no s'ha pogut revalidar a FootballSquads (barrera web). Els 35 atributs són hipòtesis expertes E0, no observacions verificades de bàsquet. POT és sostre expert justificat, no projecció automàtica. No es considera prova cega ni calibratge independent, perquè els ancoratges són coneguts i els vectors estimats. El llindar de 3 punts és una política provisional triada per l'assistent. No s'han alterat pesos ni fórmula OVR.

## Ús
node scripts/test-ccs21.mjs per reproduir la prova (script afegit, no executat en Node natiu).
node scripts/build-encyclopedia.mjs --ccs21-preview genera index.ccs21-preview.html sense modificar index.html. La compilació ordinària continua sent la de sempre.
Previsualització ja generada: [index.ccs21-preview.html](../index.ccs21-preview.html). No cal fer més tandes abans de treballar amb plantilles noves, però cal conservar les incerteses i no donar per validat el model universal.

## Pins
- Resultats 559cc227e3748158bc2781b2ce076a3659e28703
- Biblioteca d57c058995f08a9f38087db7ff4ae1a1245ab8c1
- Preview ae1c9086d2a8bb3c0336fb2dae3f43f440873478
- Index original c5e459abbd82d24cb55f699c6dce9e6a641b4a80
- Test reproduïble 4647a0c496d4d6081b5955a8ff9936a374e253a2

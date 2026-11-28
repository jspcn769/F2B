# CCS Fase 2.3 — Matriu d'encaix funcional · v1.0
2026-11-28 · APPROVED (DEC-046–049). Entrades aprovades: F1, F2.1 DEC-040, F2.2 DEC-041–044, DEC-045. Font estructurada [functional-matrix.json](functional-matrix.json). No calibrar amb conversions antigues; només casos sintètics en aquesta entrega.
## Objectiu
Identificar naturalesa funcional, no nivell esportiu. Cap indicador individual determina posició. L'alçada real i restriccions F2.2 precedeixen la comparació; grau natural no obliga a assignar posició.
## Escales independents
- role: {"0":"Absent documentat en mostra adequada, no equival a incapacitat","1":"Ocasional o situacional","2":"Complementari recurrent","3":"Responsabilitat estructural sostinguda","4":"Eix definitori de la identitat","unknown":null}
- capacity: {"0":"Limitació demostrada en context adequat","1":"Limitada","2":"Funcional","3":"Sòlida","4":"Molt desenvolupada","unknown":null}
- execution: {"0":"Execució deficient documentada","1":"Irregular","2":"Funcional","3":"Consistent","4":"Molt efectiva","unknown":null}
- preference: ["PROACTIVE","REACTIVE","MIXED","UNKNOWN"]
- confidence: ["HIGH","MEDIUM","LOW","UNKNOWN"]
- context: ["phase","zone","opposition","role","opportunity","sampleScope","season","teamStage"]
- note: Escales ordinals independents, no OVR, no agregació ni llindars. D09 capacitat per indicador, D10 lectura/adaptació per indicador; no imposar freqüència/eix a capacitats. Null si no avaluable, no zero ni mitjana. Preferència només si oportunitats comparables.
## Dimensions i indicadors
### D01 — Direcció i iniciació
Responsabilitat de construir, sostenir o reiniciar el joc; no quantitat de passades.
- I01 Iniciació i recepció de sortida: Oferir-se a la sortida, rebre i orientar la primera progressió; distingir recepció obligada de control real.
- I02 Gestió sota pressió: Conservar, orientar i distribuir quan és pressionat; no simple driblatge.
- I03 Ritme i reorganització: Alternar acceleració i pausa, reiniciar, reorientar atacs i donar continuïtat.
- I04 Creació distributiva: Obrir línies, connectar companys i generar avantatges amb passada; separar iniciació exterior i hub central.
Fonts admissibles: Mostres de possessions completes, informes de rol, mapes de recepcions i passades contextualitzades; cròniques o vídeo sense tracking.
Proxy insuficient: Passades totals, assistències, xA o etiqueta migcentre no basten.
Control de solapament: D10 valora selecció; D02 ruptura individual; D05 connexió sota contacte.

### D02 — Desequilibri i creació individual
Generar una ruptura pròpia contra un o diversos defensors.
- I05 Superació en duel: Regats, canvis de direcció i manipulació del defensor.
- I06 Ruptura amb pilota: Acceleració efectiva, conducció curta o llarga orientada a superar oposició.
- I07 Creació d'oportunitat pròpia: Generar espai o angle per finalitzar sense avantatge previ garantit.
- I08 Ruptura i descàrrega: Atraure ajudes i alliberar companys després de desequilibrar.
Fonts admissibles: Vídeo de duels, conduccions, accions que precedeixen ocasions i informes tècnics.
Proxy insuficient: Regats totals sense context, gols o velocitat punta no acrediten creació pròpia.
Control de solapament: D04 avalua profunditat/espai ampli, D01 govern de possessió, D09 capacitat física independent.

### D03 — Execució i joc sense pilota
Explotar avantatges existents i generar-ne sense necessitat de conducció.
- I09 Timing de desmarcatge: Detectar moment i trajecte de recepció, atacar espai disponible.
- I10 Recepció i execució: Control orientat i finalització ràpida segons pressió i angle.
- I11 Continuïtat i reocupació: Moure's després de passada, mantenir línies útils i atacar segona acció.
- I12 Selecció de finalització: Triar execució de recepció, moviment, contacte o espai lliure; no inferir rang de tir.
Fonts admissibles: Seqüències sense pilota, tipus d'ocasió, rematades contextualitzades i cròniques.
Proxy insuficient: Gols, xG o percentatge de remat no equivalen a tir exterior ni a identitat ES.
Control de solapament: D06 referència central sostinguda, D04 profunditat, D10 qualitat de decisió.

### D04 — Profunditat i amplitud d'ala
Funció d'ala, capacitat d'atacar i connectar espais amplis o intermedis.
- I13 Amplitud funcional: Ocupar, obrir i connectar zones laterals i intermedis, no només posició de partida.
- I14 Atac de profunditat: Atacar espais llargs amb o sense pilota i explotar desajustos.
- I15 Transició d'ala: Progressar i finalitzar o connectar a camp obert des de carrils amplis.
- I16 Connexió exterior-interior auxiliar: Entrar a zones centrals i tornar a l'ala de manera sostenible; distingir funció auxiliar d'interior estructural.
Fonts admissibles: Vídeo de transicions i ocupació de zones, mapes d'acció contextualitzats, informes de rol.
Proxy insuficient: Ser extrem, córrer molt o tenir alçada d'aler no és suficient.
Control de solapament: D02 ruptura contra defensor; D03 timing; D05 responsabilitat interior.

### D05 — Contacte i connexió interior
Suport central, contacte funcional i enllaç entre línies amb responsabilitat interior híbrida.
- I17 Protecció i estabilitat sota contacte: Conservar avantatge en duels, sostenir posició i donar suport.
- I18 Connexió central i descàrrega: Oferir suport, rebre entre línies i connectar accions des de zona central.
- I19 Arribada i suport de segona línia: Incorporar-se amb oportunitat, disputar espais i mantenir equilibri.
- I20 Treball interior sense pilota: Crear espai per companys, sostenir cobertures de suport i reocupar zones; inferència F2B de bloqueig no literal.
Fonts admissibles: Duels amb context, seqüències de suport i descàrrega, informes de treball central.
Proxy insuficient: Pes, etiqueta de pivot futbolístic o passades llargues no acrediten AP.
Control de solapament: D08 defensa interior/disputa; D06 ancoratge primari; D09 força com a capacitat.

### D06 — Referència interior
Identitat de referència central sostinguda ofensiva o defensiva; no simple presència.
- I21 Ocupació i fixació central: Condicionar rivals des de zona central, mantenir referència i crear espai.
- I22 Finalització de referència: Rebre o atacar zona central per resoldre en contacte, de cara, d'esquena o en moviment.
- I23 Associació com a referència: Protegir i descarregar com a node central, no només arribar des de fora.
- I24 Responsabilitat central defensiva: Sostenir contenció i ocupació central com a referència defensiva, distingir cobertura auxiliar.
Fonts admissibles: Seqüències de joc d'esquena, fixació, ocupació central, desmarcatges centrals i responsabilitats defensives.
Proxy insuficient: Davanter centre, gols, talla o joc aeri sols no fan P; D06 alt no anul·la exclusió P.
Control de solapament: D05 suport/connexió híbrida; D08 mecanismes defensius concrets; D03 execució.

### D07 — Defensa exterior
Neutralitzar, contenir o interrompre avantatges de primera línia o d'ala.
- I25 Contenció de primera línia: Orientar el portador, defensar espai immediat i impedir progressió.
- I26 Persecució i recuperació exterior: Seguir oponents, recuperar posició i pressionar en moviment.
- I27 Intercepció i lectura exterior: Anticipar línies i accions de recuperació sense confondre volum amb efectivitat.
- I28 Cobertura exterior i d'ala: Tancar espais, ajudes laterals i retorn segons responsabilitat.
Fonts admissibles: Vídeo defensiu, pressions i intercepcions contextualitzades, informes de marca i rol.
Proxy insuficient: Entrades totals o pressions no indiquen automàticament defensa exterior; distingir iniciador rival, receptor i ala.
Control de solapament: D08 cobertura central; D09 mobilitat; D10 decisió.

### D08 — Defensa interior i rebot
Disputa, cobertura i control defensiu de zones centrals; rebot F2B com a inferència.
- I29 Contenció de contacte: Resistir, disputar i recuperar posició en zones de contacte.
- I30 Cobertura central i ajudes: Tancar espais interiors, compensar companys i anticipar arribades.
- I31 Disputa aèria i segona pilota: Timing, lectura, posició i coordinació en duels aeris o recuperació de segones accions.
- I32 Protecció d'espai central: Interrompre progressions i protegir zona de referència; no traduir directament a taps.
Fonts admissibles: Duels aeris i terrestres contextualitzats, vídeo de cobertura i informes de rol.
Proxy insuficient: Alçada, salt estimat, entrades o recuperacions totals no acrediten rebot o tap.
Control de solapament: D06 responsabilitat de referència; D05 suport interior; D09 capacitat física.

### D09 — Mobilitat i físic contextual
Capacitats físiques observades al servei de funcions; vector, no puntuació global.
- I33 Mobilitat exterior: Acceleració, agilitat, canvi de ritme i coordinació en espai ampli o reduït.
- I34 Contacte i estabilitat: Força funcional, equilibri i control corporal sota oposició.
- I35 Mobilitat interior i capacitat aèria: Desplaçament en contacte, coordinació i timing aeri; no inventar envergadura.
- I36 Sostenibilitat física: Resistència i repetibilitat de l'esforç en les tasques estudiades, no minuts sols.
Fonts admissibles: Observació repetida, proves físiques si documentades, informes tècnics, seqüències de contacte i mobilitat.
Proxy insuficient: Pes, alçada, BMI o una velocitat punta no són un perfil físic.
Control de solapament: No repetir alçada/pes del filtre F2.2; separar capacitat física de l'acció que ja acredita D02/D05/D07/D08.

### D10 — Decisió i adaptació
Selecció d'accions i adaptació al context; transversal, no identifica posició per si sola.
- I37 Lectura i selecció: Reconèixer avantatges, risc i alternativa adequada.
- I38 Adaptació sota pressió: Ajustar decisions quan desapareix l'opció inicial o canvia l'oposició.
- I39 Regularitat de responsabilitat: Mantenir funcions en diferents contextos i moments; no confondre minuts i capacitat.
- I40 Adaptació funcional documentada: Assumir altres responsabilitats amb evidència repetida, no només etiqueta tàctica puntual.
Fonts admissibles: Seqüències completes amb alternatives, informes i mostres de contextos diferents.
Proxy insuficient: Fama, edat, lideratge, OVR o una acció brillant no demostren lectura ni polivalència.
Control de solapament: No tornar a sumar la mateixa passada/recuperació com a qualitat i responsabilitat; regularitat del rol diferent de qualitat d'execució.
## Matriu qualitativa
D discriminant segons ruta, S suport, C compatible, T transversal. No són pesos, puntuacions ni requisits absoluts.
| Dimensió | BA | ES | AL | AP | P |
|---|---|---|---|---|---|
| D01 | D | S | S | C | C |
| D02 | S | D | S | C | C |
| D03 | S | D | S | S | S |
| D04 | C | S | D | S | C |
| D05 | C | C | S | D | S |
| D06 | C | C | C | S | D |
| D07 | D | D | S | S | C |
| D08 | C | C | S | D | D |
| D09 | T | T | T | T | T |
| D10 | T | T | T | T | T |
## Rutes descriptives
- BA-ORG: Direcció/gestió exterior estructural; no només últim passe. (D01; I01, I02, I03, I04).
- BA-DEF: Contenció de primera línia amb funció exterior sostenible; no exigir creació d'elit. (D07, D01; I25, I27, I01, I02).
- BA-RUP: Ruptura amb gestió o reinici de possessions; no només execució. (D01, D02; I02, I03, I06, I08).
- ES-CRE: Desequilibri/creació exterior sense direcció com a eix. (D02, D03; I05, I07, I08, I10).
- ES-EXE: Execució i recepció exterior; no exigir tir d'elit. (D03; I09, I10, I11, I12).
- ES-DEF: Defensa exterior de receptors, persecució, intercepció; contrast BA primera línia i AL cobertura d'ala. (D07; I26, I27, I28).
- AL-PRO: Amplitud i profunditat estructural d'ala. (D04; I13, I14, I15, I16).
- AL-CRE: Creació des de funció d'ala, no direcció necessàriament. (D04, D02; I13, I16, I05, I08).
- AL-DEF: Cobertura d'ala i interior auxiliar, no AP estructural. (D04, D07, D08; I16, I28, I30, I31).
- AP-CON: Connexió central i suport interior sostingut. (D05; I17, I18, I19, I20).
- AP-DEF: Contenció i cobertura interior compartida; no ancoratge primari. (D05, D08; I19, I20, I29, I30).
- AP-ANO: Arribada/anotació interior híbrida i contacte sostenible. (D05, D03; I17, I19, I09, I10).
- P-REF: Referència interior ofensiva per fixació, ocupació o execució. (D06; I21, I22, I23).
- P-ASS: Hub interior de referència, no mera connexió auxiliar. (D06, D05; I21, I23, I18).
- P-DEF: Responsabilitat central primària defensiva; no exigir anotació. (D06, D08; I24, I29, I30, I32).
Cap ruta és un nou arquetip ni conjunció obligatòria. Contrast de fronteres F2.1: D01 vs D02/D03 (BA/ES), D04 vs D02/D03 (ES/AL), D05/D08 vs D04 (AL/AP), D06 vs D05 (AP/P), D01 exterior vs D05/D06 interior (BA/AP/P). D07 separa portador, receptor i ala; no suma indiscriminada.
## Registre i control d'evidència
- Fet REAL separat de la inferència F2B; inferència no és dada real.
- Una observació té un indicador primari; altres enllaços contextuals no són noves observacions independents. Accions separables d'una seqüència poden tenir IDs diferents amb groupId compartit.
- Registre per indicador amb role/capacity/execution/preference/confidence i evidenceIds; no extrapolar d'absència d'oportunitat.
- Dimensió conserva vector d'indicadors i síntesi argumentada, no mitjana. D09/D10 transversals, no sumar com a eix de posició autònom.
- Evidència negativa requereix oportunitat representativa; absència de dada és UNKNOWN.
- Si evidències contradictòries materials, conservar rangs/candidats i REVIEW_REQUIRED. No degradar per absència de dades modernes.
- Prohibició DEC-045: no utilitzar posicions F2B antigues ni atributs/OVR/POT previs com a inputs. Etiquetes aprovades només contrast separat.
Camps mínims: evidenceId, sourceId, sourceLocator, season, teamStage, observation, zone, roleContext, sampleScope, indicatorIds, primaryIndicatorId, polarity, inference, confidence. Grup de seqüència compartit quan correspongui. Les escales es documenten per indicador; cap mitjana per dimensió. F2.4 haurà de definir com es resol dependència entre indicadors.
## Protocol
1. Check eligibility and approved physical matrix before assigning positions.
2. Capture evidence from season/context, without legacy labels. Rate per indicator only when supported.
3. Summarize each dimension preserving role, capacity, execution and confidence separately.
4. For each viable position examine alternative routes, supporting and contradicting evidence, and nearby positional boundaries; no automatic score.
5. If X, reject candidate absent explicit exception; E/R require review; if incomplete or close retain candidates and REVIEW_REQUIRED.
6. F2.4 defines scoring, margin and handling uncertainty; F2.5 secondary/tertiary sustainability; F2.6 independent contrast.
## Casos i comprovacions
[phase-02-3-cases.json](phase-02-3-cases.json): 20 perfils sintètics; s'ha executat el filtre físic aprovat, no una classificació funcional. 8 comprovacions estructurals i de guardes físiques, totes satisfactòries. Els resultats esperats són hipòtesis d'especificació, no encerts empírics. No s'han llegit conversions antigues per ajustar la matriu; no s'han verificat fonts futbolístiques externes, executat compilador ni modificat perfils.
## Validació — aprovació explícita
- M01 10 dimensions i 40 indicadors: Definicions, indicadors, fonts i controls de solapament.
- M02 Escales separades i evidència: Centralitat, capacitat, execució, preferència, confiança i null; registre i doble recompte.
- M03 Matriu qualitativa i rutes: 50 relacions i 15 rutes alternatives, sense pesos ni requisits absoluts.
- M04 Protocol i incertesa: Integració F2.2, candidats, revisió i casos sintètics, DEC-045.
F2.3 aprovada i tancada documentalment; F2.4 READY. C03 continua parcial fins concretar criteris de puntuació i polivalència.

M01–M04 aprovats sense observacions: DEC-046–049. [Registre de validació](phase-02-3-review.json). L'aprovació de la metodologia no converteix les hipòtesis sintètiques en resultats verificats. No s'aproven pesos ni llindars de puntuació.

# CCS Fase 1 — Principis universals de conversió · v1.0
Data 2026-11-28. Especificació aprovada explícitament el 2026-11-28: P01–P06, sense observacions (DEC-034–039). 7 regles heretades i 20 aprovades en aquesta fase. Font de partida [MASTER_BASELINE](MASTER_BASELINE.md). No canvia cap fitxa ni compilador.
## Objectiu
Convertir identitat esportiva d'un futbolista d'una temporada a un jugador de bàsquet coherent de l'univers propi F2B. Preservar trets distintius, qualitat contextual i mecanismes d'avantatge, no copiar posicions ni estadístiques. L'objectiu no és una equivalència amb NBA real.
## Dotze blocs i regles
### 01 · Identitat i filosofia
- **CCS-U01 [APPROVED]** Univers F2B propi: preservar identitat esportiva, no traslladar literalment posicions o estadístiques; no equivalències NBA/FIFA per fixar OVR. Àmbit: global. Límit/excepció: Comparables F2B i evidència futbolística; cap nota per fama. Fonts: H02, H07. Prova: T01.
- **CCS-U02 [APPROVED]** Distingir capacitats transferibles, interpretació contrafactual i incertesa; no penalitzar perquè el futbolista no practica bàsquet real. Àmbit: global. Límit/excepció: Cap habilitat inventada com a fet REAL. Fonts: H02, H07. Prova: T02.

### 02 · Elegibilitat
- **CCS-U03 [APPROVED]** Només migcampistes i davanters; porters i defenses exclosos. Àmbit: eligibility. Límit/excepció: Excepcions internacionals no suprimeixen el filtre (DEC-032). Fonts: DEC-001. Prova: T03.
- **CCS-U04 [APPROVED]** Híbrid: avaluar funció principal documentada durant l'etapa concreta; si principalment MF/FW elegible; si DF/GK exclòs; si ambigüitat material, REVIEW_REQUIRED. No usar etiquetes F2B per decidir elegibilitat. Àmbit: player-membership. Límit/excepció: Sense percentatge arbitrari; considerar minuts per rol, titularitats, informes i context; evidències contradictòries no resoltes per necessitat de plantilla. Fonts: DEC-001, H02, DEC-026. Prova: T04.

### 03 · Fonts i evidència
- **CCS-U05 [APPROVED]** Separar fonts REAL (fets) d'evidència interpretativa i decisions F2B. Prioritzar font primària pertinent a temporada, contrastar fonts independents, registrar discrepàncies i data. Àmbit: field. Límit/excepció: Font oficial actual no garanteix pes històric; font derivada no és independent. Fonts: F0.3, H02. Prova: T05.
- **CCS-U06 [APPROVED]** Dada absent = unknown/null en capa de preparació; estimació marcada amb font, raó i confiança; mai zero o valor genèric silenciós. Bloquejar publicació definitiva de camps obligatoris no resolts. Àmbit: field. Límit/excepció: No alterar contracte del compilador actual; F7 defineix migració i validació. Fonts: F0.3, H02. Prova: T06.
- **CCS-U07 [APPROVED]** Confiança alta/mitjana/baixa/desconeguda per camp segons evidència, no segons qualitat esportiva; conservar alternativa plausible si discrepància material. Àmbit: field. Límit/excepció: No convertir confiança en penalització automàtica d'OVR. Fonts: F0.3. Prova: T07.

### 04 · Conversió física
- **CCS-U08 [APPROVED]** Alçada F2B cm = alçada real cm +15; pes F2B kg = pes real kg +7; conservar originals. Àmbit: physical. Límit/excepció: Mesura verificada; si no disponible, no presentar estimació com verificada. Fonts: DEC-002, DEC-003. Prova: T08.
- **CCS-U09 [APPROVED]** Normalitzar unitats abans de derivar, conservar precisió original; no arrodonir per superar llindars. No inferir salt, força, resistència o mobilitat només d'alçada/pes; usar evidències independents. Àmbit: physical. Límit/excepció: Si font només dóna rang, conservar rang i marcar derivació provisional. Fonts: DEC-002, DEC-003, H02. Prova: T09.

### 05 · Conversió funcional
- **CCS-U10 [APPROVED]** Interpretar mecanisme esportiu: què fa, com genera avantatge, quan, contra què, amb quina regularitat. Tradueix mecanisme a funció F2B abans de seleccionar atribut. Àmbit: profile. Límit/excepció: Gols, assistències, posició futbolística i notorietat no són equivalències directes. Fonts: H02, H06, H07. Prova: T10.
- **CCS-U11 [APPROVED]** Distingir capacitat, freqüència d'ús, eficiència i preferència. Una especialitat no implica domini de totes les habilitats relacionades. Àmbit: profile. Límit/excepció: No deduir tir de tres de gols totals ni rebot de talla sola; F4 desenvolupa traduccions. Fonts: H02. Prova: T11.

### 06 · Precedència
- **CCS-U12 [APPROVED]** Considerar alçada real primer; després rol futbolístic, versatilitat i context. Àmbit: positions. Límit/excepció: No crea llindars nous. Fonts: DEC-004. Prova: T12.
- **CCS-U13 [APPROVED]** Seqüència: identificar alçada real i incertesa; aplicar només restriccions absolutes aprovades; identificar preferències físiques; ordenar posicions viables per encaix funcional i físic, amb context com a desempat; justificar alternatives i excepcions. Una preferència no és prohibició. Àmbit: positions. Límit/excepció: Si perfil exigeix vulnerar restricció aprovada, no fer override automàtic: revisió explícita. Llindars P/BA i ponderacions a F2. Fonts: DEC-004, H01, H02, H06, C01. Prova: T13.
- **CCS-U14 [APPROVED]** Posicions ordenades: principal més representativa; secundària capacitat sostenible, no ús puntual; tercera excepcional i argumentada. No canviar l'ordre per OVR ni per necessitat de plantilla. Àmbit: positions. Límit/excepció: Preservar llistes explícitament aprovades, fins i tot si model futur discrepa. Fonts: H02, DEC-015. Prova: T14.

### 07 · Temporalitat
- **CCS-U15 [APPROVED]** Trajectòries, moviments i disponibilitat històrics preservats; minuts i rendiment són F2B. Àmbit: membership. Límit/excepció: No inventar traspassos o disponibilitat per fer encaixar la simulació. Fonts: DEC-026. Prova: T15.
- **CCS-U16 [APPROVED]** Perfil associat a jugador, temporada i etapa; edat i fonts contextuals. OVR descriu nivell d'aquella temporada, no pic de carrera; separar disponibilitat, forma i POT. Dates de tall explícites; mateixa identitat en traspassos. Àmbit: player-season. Límit/excepció: Diferències entre etapes justificades per evidència; no canviar capacitats perquè canvia l'escut. Política retrospectiva POT a F5. Fonts: H02, H07, DEC-026. Prova: T16.

### 08 · Separació conceptual
- **CCS-U17 [APPROVED]** Posició = encaix funcional; arquetip = estil; atribut = capacitat; OVR = qualitat actual; POT = projecció; rol = funció en equip; assignació en pista = ús situacional. Cap equivalència automàtica. Àmbit: profile. Límit/excepció: Un arquetip no determina un rang OVR; mateix estil en nivells diferents. Fonts: H02, H04, H07. Prova: T17.
- **CCS-U18 [APPROVED]** Catàleg vigent de 75 arquetips, 15 per posició; no inventar categories fora de governança. Àmbit: archetype. Límit/excepció: Noms antics com a evidència, no equivalències automàtiques. Fonts: DEC-014. Prova: T18.
- **CCS-U19 [APPROVED]** No barrejar OVR amb POT o rendiment SIM ni calcular OVR amb mitjana simple. Separar capacitat i disponibilitat; efecte numèric i M2 es resolen a F4/F5. Àmbit: rating. Límit/excepció: Cap fórmula o sostre nou; preservar notes aprovades. Fonts: H02, H05, H07. Prova: T19.

### 09 · Coherència interèpoca
- **CCS-U20 [APPROVED]** Aplicar definicions F2B invariants entre èpoques; adaptar evidència a disponibilitat històrica i context competitiu; no penalitzar absència de tracking o xA, ni premiar era moderna per quantitat de dades. Àmbit: global. Límit/excepció: Usar cròniques, vídeo, estadístiques disponibles i comparables de rol; F5 calibra escala interèpoca. Fonts: DEC-005, H02, H07. Prova: T20.

### 10 · Independència de plantilla
- **CCS-U21 [APPROVED]** No imposar equilibri posicional; s'admeten duplicacions o absències. Àmbit: team. Límit/excepció: Quintets no obligats a una posició de cada tipus. Fonts: DEC-007. Prova: T21.
- **CCS-U22 [APPROVED]** Convertir individualment abans d'optimitzar plantilla; context històric informa rol però no força una etiqueta. Context tècnic pot desambiguar evidència similar, no substituir-la. Àmbit: team. Límit/excepció: No convertir escolta en pivot perquè falten interiors. Fonts: DEC-007, DEC-026, H06. Prova: T22.

### 11 · Excepcions
- **CCS-U23 [APPROVED]** Excepció documentada per jugador-temporada-etapa, regla afectada, evidència, alternatives descartades, justificació, estat, autoritat i vigència. Excepció individual no canvia norma global. Àmbit: governance. Límit/excepció: Cap excepció a elegibilitat global o restricció aprovada sense decisió explícita; discrepància amb camp aprovat bloqueja sobreescriptura. Fonts: DEC-015, F0.3. Prova: T23.
- **CCS-U24 [APPROVED]** En cas d'empat o baixa confiança, conservar candidats ordenats i estat REVIEW_REQUIRED; no inventar precisió ni decidir pel nom, fama o necessitat d'equip. Àmbit: profile. Límit/excepció: Diferenciar candidatura provisional i posició publicada; F2 defineix marges. Fonts: F0.3, H02. Prova: T24.

### 12 · Governança
- **CCS-U25 [APPROVED]** REAL, F2B i SIM separats, enllaçats per IDs; SIM pot motivar revisió però no sobreescriure REAL/F2B. Cada camp conserva font, estat i versió. Àmbit: data. Límit/excepció: Sense duplicar catàlegs; desconeguts preparatoris no es publiquen com a valors definitius. Fonts: F0.3, DEC-018. Prova: T25.
- **CCS-U26 [APPROVED]** Preservar correccions explícites i versionar dades amb enciclopèdia; canvis de POT/arquetip derivats no hereten aprovació. Àmbit: governance. Límit/excepció: Auditoria F0.4 és baseline de regressió. Fonts: DEC-009, DEC-013, DEC-015, DEC-016, DEC-018. Prova: T26.
- **CCS-U27 [APPROVED]** Precedència per camp i abast: decisió explícita aplicable, normativa aprovada, correcció individual aplicable, referència validada, document revisat, històric, proposta. En conflicte de decisions aprovades, aturar i escalar; posterior només substitueix mateixa regla i abast. Àmbit: governance. Límit/excepció: Mantenir historial; no elevar IA a cànon; publicar versió i justificació. Fonts: F0.3, MASTER_BASELINE. Prova: T27.
## Flux de conversió
1. Identificar jugador, temporada, club/etapa, fonts i tall temporal.
2. Elegibilitat: ELIGIBLE / EXCLUDED / REVIEW_REQUIRED. No perfilar com a jugable un exclòs.
3. Normalitzar físic i evidències. Si manquen obligatoris, perfil preparatori.
4. Caracteritzar funció, zones, relació amb pilota, generació avantatge, defensa, físic i decisions. Separar capacitat, ús i eficiència.
5. Avaluar alçada real, restriccions aprovades i preferències; ordenar candidats per encaix funcional/físic; documentar excepcions. F2 completarà matriu.
6. Assignar arquetip, atributs, OVR/POT amb F3–F5; permetre iteracions justificades, no circularitat (OVR no determina arquetip ni etiqueta per si sol).
7. Contrast F6–F7, camp aprovat protegit, publicar dades i artefacte a F8.
## Fitxa preparatòria (proposta)
IDs canònics, temporada i etapa, tall, elegibilitat i evidències, alçada/pes real amb unitat/precisió/font i derivació, perfil futbolístic (rols, zones, mecanismes, capacitat/ús/eficiència, físic, defensa, context), candidats posicionals, restriccions aplicades, justificació i alternatives, incertesa per camp, decisions i excepcions. No assignar 36 atributs o OVR per emplenar buits. Estat REVIEW_REQUIRED si dubte material.
## Resolució aprovada C01/G03
Alçada real és primer filtre d'avaluació segons DEC-004; no tota franja és exclusió. Restriccions absolutes només si aprovades; preferències orienten, funció distingeix candidats viables. Excepció a restricció requereix decisió explícita. P llindars, BA alts i intervals es mantenen pendents a F2. C01/G03 resolts quant a precedència general per DEC-037; concreció numèrica i casos frontera pendents de F2.
## Proves i aprovació
[universal-rules.json](universal-rules.json) és el registre estructurat; [phase-01-acceptance-cases.json](phase-01-acceptance-cases.json) conté proves d'especificació, no tests esportius executats. [phase-01-review.json](phase-01-review.json) agrupa decisions candidates i dependències. F1 CLOSED i F2 READY. Les regles són normatives, però la seva implementació i publicació de conversions queda subjecta a F2–F8. No s'han executat les proves esportives.

## Traçabilitat de l'aprovació
- DEC-034 (P01): CCS-U01, CCS-U02, CCS-U10, CCS-U11, CCS-U17, CCS-U19.
- DEC-035 (P02): CCS-U04.
- DEC-036 (P03): CCS-U05, CCS-U06, CCS-U07, CCS-U09.
- DEC-037 (P04): CCS-U13, CCS-U14.
- DEC-038 (P05): CCS-U16, CCS-U20.
- DEC-039 (P06): CCS-U22, CCS-U23, CCS-U24, CCS-U25, CCS-U27.

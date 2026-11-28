# CCS Fase 0.3 — Normalització, contradiccions i procedència
Data 2026-11-28. Registre de treball; no constitueix noves decisions aprovades.
## Jerarquia i abast
Decisió explícita aplicable > normativa aprovada > correcció individual aprovada dins el seu abast > exemple validat > document revisat > evidència històrica > proposta. Una decisió posterior només substitueix l'anterior si tracta el mateix camp i abast. Una excepció individual no modifica la norma global. Si dues fonts aprovades són incompatibles, bloquejar l'automatització i elevar la qüestió. La data de publicació no és prova d'aprovació.
## Estats
APPROVED: decisió explícita amb font; REVIEWED: revisada sense aprovació; DRAFT: proposta; REVIEWED_HISTORICAL: evidència antiga no migrable automàticament; UNKNOWN: manca evidència. SUPERSEDED és relació de vigència, no elimina l'estat històric. Els estats de conflicte són independents: RESOLVED, PARTIAL, OPEN, PENDING_CONFIRMATION.
## Procedència per camp (proposta d'esquema)
recordId estable, entityId, seasonId, membershipId quan pertoqui, fieldPath, value, unit, layer REAL/F2B/SIM, sourceIds, sourceLocator, decisionIds, status, effectiveDate (null si desconeguda), recordedAt, supersedes, rationale, confidence (null si no estimada). No generar identificadors de jugadors a partir de noms sense reconciliar catàleg. No confondre confiança amb qualitat OVR. Dades reals verificades i estimacions F2B es mantenen separades. Fonts H01–H07 definides a phase-00-historical-recovery.md; decisions DEC al registre de governança. Font derivada no és confirmació independent.
## Registre de conflictes
- C01 Alçada dura vs flexible [PARTIAL]: Alçada real primer; funció després. No automatitzar exclusions no aprovades. Responsable F2. Tancament: Matriu amb filtres, preferències i excepcions diferenciats. Fonts: DEC-004, H01, H02, H06.
- C02 Llindar pivot [PENDING_CONFIRMATION]: 195 F2B = 180 real; 195–197 F2B = 180–182 real. Criteri posterior recuperat, pendent font explícita; no aplicar retroactivament. Responsable F2. Tancament: Confirmar límits inclusius i casos P aprovats. Fonts: H02, H05, H06.
- C03 Bases alts [OPEN]: 184 i 187 no són un únic límit; distingir posició principal i secundària. Rego és evidència històrica, no excepció aprovada. Responsable F2. Tancament: Validar criteris de creació i alternatives a xA. Fonts: H01, H04, H02.
- C04 Escales OVR i sostre [OPEN]: Conservar ancoratges revisats 96/96/95; no adoptar 97 ni canviar notes aprovades. Responsable F5. Tancament: Escala disjunta, sostre i ancoratges aprovats. Fonts: DEC-012, H02, H03, H07.
- C05 Disponibilitat [PARTIAL]: Disponibilitat documentada separada de capacitat; ajust 2–4 no aprovat. Responsable F5. Tancament: Definir efecte de forma, lesió i declivi. Fonts: DEC-026, H02.
- C06 Arquetips oberts vs 75 [RESOLVED]: 75 codis vigents; noms antics només àlies candidats, sense equivalències automàtiques. Responsable F3. Tancament: Reconstruir 73 files de cada matriu amb estat provisional. Fonts: DEC-014, H02, H04.
- C07 Xavi DRAFT vs BA aprovat [RESOLVED]: DEC-013 substitueix DEC-010 per al pilot 2008/09; preservar historial. Responsable F0.3. Tancament: Anotar document antic i comprovar perfil abans de migrar. Fonts: DEC-010, DEC-013, H06.
- C08 POT prospectiu vs retrospectiu [OPEN]: No inferir POT de trajectòria futura sense política explícita; conservar valors originals. Responsable F5. Tancament: Definir data de coneixement i mode retrospectiu. Fonts: H02, DEC-026.
- C09 M2 i OVR [PARTIAL]: M2 exclòs de fórmula d'encaix recuperada; exclusió OVR és proposta, no regla aprovada. Responsable F4–5. Tancament: Separar potencial i capacitat i aprovar fórmula. Fonts: H05, H07.
- C10 Franges solapades i ES alt absent [OPEN]: No convertir guia antiga en condicions executables; unitats cm reals i F2B explícites. Responsable F2. Tancament: Intervals exhaustius i no solapats. Fonts: H06, H04.
- C11 40 vs 48 minuts [RESOLVED]: 48/240 estàndard; 40/200 només experiments històrics, no reescalar resultats. Responsable F7. Tancament: Tests de durada i minuts per configuració. Fonts: DEC-006, H05.
- C12 1974/75 vs 2008/09 [RESOLVED]: 1974/75 abast històric; 2008/09 primera edició de construcció. Responsable F0.3. Tancament: Conservar ambdós camps. Fonts: DEC-005, DEC-033.
- C13 Correccions i efectes derivats [RESOLVED]: 13 OVR i 3 posicions aprovats; POT/arquetip derivats no aprovats. Responsable F6. Tancament: Protegir camps aprovats i revisar derivats. Fonts: DEC-015, DEC-016, H05.
- C14 Ritme i anotació [PARTIAL]: 100+ habitual és direcció aprovada; 94–96 possessions, 109–113 punts i 80–85% són hipòtesis. Responsable F7. Tancament: Calibrar distribució amb experiments. Fonts: DEC-017, H05.
## Auditoria de historical-cases.json
60 registres: 16 correccions (13 OVR, 3 posicions), 11 referències especials, 2 casos posicionals, 31 referències 2011/12. 42 parells OVR/POT: cap POT inferior a OVR. Això no valida el contingut esportiu. Emegha no té temporada recuperada; no imputar-la. Noms abreujats i absència d'IDs canònics impedeixen importació directa. Les 16 correccions tenen font H05 i suport DEC-015/016; H05 és resum, no transcripció. Cal contrastar els valors actuals del catàleg abans de declarar migració completa.
## Regles de normalització
- Alçada cm real i convertida, pes kg real i convertit; derivació +15/+7 segons DEC-002/003. No arrodonir per fer passar un llindar.
- Posicions llista ordenada BA, ES, AL, AP, P; no duplicats; tercera excepcional documentada; no imposar quintet convencional.
- Temporada i club/etapa separats de la identitat. Les referències històriques sense IDs es mantenen en quarantena d'importació.
- Atributs 0–99; desconegut null, mai zero per defecte. No fusionar catàlegs només per nom. No aplicar pesos OVR encara.
- Correccions aprovades protegides a nivell de camp; no propagar a POT/arquetip sense aprovació. SIM no sobreescriu REAL ni F2B.
## Tancament
5 conflictes resolts documentalment, 4 parcials, 4 oberts, 1 pendent de confirmació. F0.4 ha de consolidar fonts i acordar reconstrucció de les 73+73 files absents, identificar els registres amb IDs i verificar les correccions contra les dades actuals. No s'han modificat fitxes, motor, catàleg ni registre de decisions. No s'ha executat compilació.

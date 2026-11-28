# CCS — Base mestra F0 v0.1
2026-11-28. F0 tancada documentalment amb deute de recuperació explícit. F1 preparada, no aprovada ni implementada.
## Font de veritat i ordre de lectura
1. [Decisions](../governance/DECISION_LOG.md): autoritat normativa; DEC-013 substitueix DEC-010.
2. [Pla director](README.md): nou fases i criteris de sortida.
3. [Inventari](phase-00-inventory.md), [recuperació](phase-00-historical-recovery.md): H01–H07, evidència i límits.
4. [Normalització](phase-00-normalization.md), [conflictes](conflict-register.json), [buits](phase-00-gaps.json): no duplicar regles.
5. [Casos històrics](historical-cases.json), [auditoria](phase-00-correction-audit.json), [camps confirmats](confirmed-field-baseline.json): evidència, no Golden Dataset definitiu.
6. Catàlegs vigents: [atributs](../data/catalog/attributes.json), [arquetips](../data/catalog/archetypes.json); guies revisades [posicions](../docs/POSITION_MATRIX.md), [ratings](../docs/RATING_FRAMEWORK.md). Les guies no prevalen sobre decisions.
## Base vinculant
DEC-001 elegibilitat migcampistes/davanters; DEC-002/003 +15 cm/+7 kg verificats, conservar originals; DEC-004 alçada real primer i rol/versatilitat/context després; DEC-007 no forçar equilibri; DEC-014 75 noms/codis, 15 per posició; DEC-009/013/015/016 casos aprovats; DEC-026 trajectòries i disponibilitat històriques, minuts i rendiment F2B. DEC-006 48/240. DEC-005 abast 1974/75; DEC-033 construcció des de 2008/09. DEC-018 dades i artefacte versionats conjuntament.
## Evidència protegida
324 participacions; 16/16 correccions recuperades coincideixen amb valor i flag de confirmació, vinculades a IDs existents. 39 camps amb flag de confirmació en 30 participacions; flags no equivalen a font explícita independent. 60 registres històrics, 44 no són correccions aprovades. No importar referències sense identitat/temporada verificades. Emegha temporada desconeguda.
## Deute acceptat com a proposta operativa
No recuperar originals inexistents a les fonts consultades: reconstruir 73 files comparatives i 73 d'encaix a F3, etiquetar RECONSTRUCTED/DRAFT, conservar 2 originals de cada matriu i validar les noves. No declarar originals perduts definitivament. Excel i LAB històrics encara no inspeccionats; reobrir recuperació si aporten evidència. F6 reconciliar IDs i procedència restant; F2/F4/F5 resoldre contradiccions especialitzades. No modificar dades actuals fins a F8 excepte correcció explícita separada.
## Contracte d'entrada F1
Entrades: decisions, fonts H01–H07, conflictes C01–C14, buits G01–G12, casos i camps confirmats. Entregables: UNIVERSAL_PRINCIPLES.md i registre estructurat de regles amb ID, abast, font, estat, precedència, excepcions i proves d'acceptació; proposta de decisions per a aprovació explícita. Desenvolupar elegibilitat híbrida, unitats i verificació física, conversió funcional vs literal, temporalitat, separació REAL/F2B/SIM, qualitat vs estil vs rol, tractament de desconeguts, protecció de camps i excepcions, independència de plantilla, coherència interèpoca. Resoldre precedència general alçada/funció sense fixar llindars numèrics F2. No avançar pesos, arquetips ni escala definitiva. Sortida F1: regles no contradictòries, casos límit documentats, aprovació explícita i actualització del pla.
## Verificació i límits
Auditoria programàtica JSON i lectura GitHub, no compilació ni navegador. No canvi de perfils, catàlegs, HTML, main o decisions aprovades. Tancament documental no equival a recuperació exhaustiva ni validació esportiva. 

# CCS Fase 2.6 — Contrast independent: informe de resultats i deute
2026-11-28 · REVIEW_REQUIRED_WITH_VALIDATION_DEBT. Execució inicial completada; validació esportiva independent no completada. No es pot declarar encert empíric ni tancar la Fase 2 sense resolució explícita.
## Base i traçabilitat
[Pla previ](phase-02-6-plan.json) · [manifest](phase-02-6-freeze.json) · [expedients REAL parcials](phase-02-6-real-dossiers.json) · [prediccions congelades abans de contrast](phase-02-6-predictions.json) · [comparacions i proves de cobertura](phase-02-6-contrast.json).
13/13 blobs congelats verificats abans d'executar. Regressions 28/28 casos + 23/23 comprovacions de puntuació; 31/31 casos + 28/28 comprovacions de polivalència. Mateixes funcions executades en aïllat JavaScript, no runner Node complet en checkout. Cap canvi de fórmules.
## Mostra
A: 5 camps posicionals explícitament documentats DEC-045, coneguts prèviament per l'avaluador; separació procedimental, no cegament genuí. B: 20 expedients nous de contrast (4 per família futbolística de selecció), sense etiquetes F2B de veritat; mostra de conveniència, fonts majoritàriament Coaches' Voice. No se suposa que el jugador no existeixi al catàleg ni es consulten conversions provisionals com a resposta. C: regressions i cinc perfils sintètics amb variants de cobertura.
Fonts de cada observació i alçada amb URL i localitzador als expedients; alçades publicades retrospectivament, no verificades específicament a cada temporada. Tres intervals travessen algun grau físic. Pes no documentat per temporada: null. No s'ha visionat independentment el vídeo complet de partits ni verificat episodis i oportunitats. 55 observacions, 52 selectors inicials, 9 descartats abans de puntuar per manca de correspondència amb el mecanisme/context; 43 selectors puntuats de 1075 possibles (4,0%), tots MEDIUM. No hi ha cap valor negatiu imputat, capacitat i execució null. Això és una prova amb evidència parcial i no un expedient esportiu complet.
## Resultat
| ID | Jugador | Etapa | Alçada F2B cm (retrospectiva) | Selectors | Líder inferior* | Interval ajustat | Marge robust | Estat |
|---|---|---|---:|---:|---|---|---:|---|
| A01 | Lionel Messi | 2008/09 · FC Barcelona | 185 | 2/43 | ES | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| A02 | Xavi Hernández | 2008/09 · FC Barcelona | 185 | 1/43 | BA | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| A03 | Eiður Guðjohnsen | 2008/09 · FC Barcelona | 200 | 0/43 | — | — | -100 | REVIEW_REQUIRED |
| A04 | Gonzalo Higuaín | 2008/09 · Real Madrid | 199 | 0/43 | — | — | -100 | REVIEW_REQUIRED |
| A05 | Arjen Robben | 2008/09 · Real Madrid | 195 | 2/43 | AL | 27.5–100 | -72.5 | REVIEW_REQUIRED |
| B01 | Jorginho | 2020/21 · Itàlia · Euro 2020 (juny-juliol 2021) | 195 | 2/43 | BA | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B02 | Rodri | 2022/23 · Manchester City | 205 | 1/43 | BA | 25.5–88 | -74.5 | REVIEW_REQUIRED |
| B03 | Toni Kroos | 2021/22 · Real Madrid | 197–198 | 1/43 | BA | 30.5–93 | -69.5 | REVIEW_REQUIRED |
| B04 | Marco Verratti | 2020/21 · Itàlia · Euro 2020 (juny-juliol 2021) | 180 | 2/43 | BA | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B05 | Mohamed Salah | 2021/22 · Liverpool · inici de curs | 190 | 3/43 | ES | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B06 | Bukayo Saka | 2021/22 · Arsenal · perfil publicat a inici de curs | 193 | 2/43 | AL | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B07 | Paulo Dybala | 2020/21 · Juventus · etapa Pirlo | 192 | 2/43 | ES | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B08 | Phil Foden | 2020/21 · Manchester City | 186 | 1/43 | AL | 25.5–88 | -74.5 | REVIEW_REQUIRED |
| B09 | Vinícius Júnior | 2021/22 · Real Madrid · perfil publicat agost 2021 (base retrospectiva) | 191 | 2/43 | AL | 34.5–97 | -65.5 | REVIEW_REQUIRED |
| B10 | Rafael Leão | 2021/22 · AC Milan | 203 | 3/43 | AL | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B11 | Luis Díaz | 2021/22 · FC Porto · fins gener 2022 | 194–195 | 2/43 | AL | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B12 | Jérémy Doku | 2023/24 · Manchester City | 188 | 1/43 | AL | 3–88 | -97 | REVIEW_REQUIRED |
| B13 | Declan Rice | 2020/21 · West Ham | 203 | 2/43 | AP | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B14 | Aurélien Tchouaméni | 2021/22 · AS Monaco | 203 | 3/43 | AP | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B15 | Federico Valverde | 2019/20 · Real Madrid · etapa Zidane | 197–198 | 2/43 | AP | 25.5–100 | -74.5 | REVIEW_REQUIRED |
| B16 | Joelinton | 2022/23 · Newcastle United | 201 | 1/43 | AL | 15–100 | -85 | REVIEW_REQUIRED |
| B17 | Erling Haaland | 2022/23 · Manchester City | 210 | 2/43 | P | 60–100 | -37 | REVIEW_REQUIRED |
| B18 | Harry Kane | 2020/21 · Tottenham Hotspur | 203 | 2/43 | P | 60–100 | -40 | REVIEW_REQUIRED |
| B19 | Olivier Giroud | 2022/23 · AC Milan | 207 | 1/43 | P | 37.5–100 | -62.5 | REVIEW_REQUIRED |
| B20 | Victor Osimhen | 2022/23 · Napoli | 201 | 3/43 | P | 60–100 | -40 | REVIEW_REQUIRED |
*Líder inferior únic no nul només és senyal exploratori; no és recomanació, conversió ni etiqueta validada. Cap posició registrada. 23 senyals únics i 2 sense líder positiu. Tots 25: insuficiència de límit inferior i marge robust; 5 EXCEPTION_REVIEW i 3 HEIGHT_UNCERTAINTY (categories solapades).
## Contrast A
- Lionel Messi: camp aprovat ES (DEC-009); líder exploratori ES; no recomanació ni llista completa.
- Xavi Hernández: camp aprovat BA (DEC-013); líder exploratori BA; no recomanació ni llista completa.
- Eiður Guðjohnsen: camp aprovat P/AP (DEC-015); líder exploratori cap; no recomanació ni llista completa.
- Gonzalo Higuaín: camp aprovat P/AL/AP (DEC-015); líder exploratori cap; no recomanació ni llista completa.
- Arjen Robben: camp aprovat AL/ES (DEC-015); líder exploratori AL; no recomanació ni llista completa.
Cobertura 0/5. Precisió principal i coincidència exacta de llista no calculables: denominador zero. Coincidència descriptiva 3/3 entre líders inferiors únics i principal aprovada, sense considerar-la encert; 2 casos sense senyal positiu. B cobertura 0/20, cap etiqueta validada. No és 0% d'encert esportiu; és 0% de cobertura en aquestes condicions.
## Diagnòstic de cobertura (C)
5 perfils sintètics originals, 5 variants cadascun. Complets 5/5; només selectors de la posició pròpia 0/5; només parell guanyador 0/5; posició pròpia més nuclis rivals 5/5; posició pròpia més suports rivals 5/5. Els casos sintètics complets contenen absències explícites hipotètiques, no traslladables al món real. En variants parcials s'elimina informació, mai s'imputa zero. Resultat causal sota aquest conjunt: els desconeguts rivals mantenen sostres alts; fins i tot encaix inferior 100 pot quedar sense marge. A la mostra, els perfils parcials no arriben al mínim 65: centralitat 4 MEDIUM implica inferior 80, amb nucli 75% i suport independent desconegut, inferior 60 abans d'ajust físic. L'agrupació conservadora per article impedeix afirmar independència d'accions que no s'han verificat.
## Classificació de deutes i discrepàncies
D26-01 CRITICAL_VALIDATION_GAP: cobertura observada 0/25, no estimació d'encert. No és prova de classificació errònia ni certificat d'adequació. D26-02 EVIDENCE: manca de fonts per a alternatives i absències contextualitzades; revisar mostra amb partits complets, observacions positives i contràries, oportunitat i episodis; prioritzar selectors que bloquegen marge. D26-03 UNCERTAINTY: marge robust i intervals generen abstenció fins i tot amb forta evidència pròpia; mantenir model aprovat i valorar diagnòstic orientatiu separat de certificació. D26-04 SUSTAINABILITY: no es pot exercitar la polivalència real amb capacitat/execució null i sense episodis acreditats; no inventar-los. D26-05 PHYSICAL: 3 discrepàncies d'alçada, revisar fonts de temporada; C03 bases alts segueix PARTIAL (diagnòstics exploratoris no acrediten sostenibilitat BA). D26-06 INDEPENDENCE: falta avaluador cec i B sense etiqueta aprovada; mostra estreta temporal i de fonts, no holdout.
## Proposta per completar F2.6 (no canvia cànon)
1. F2.6-B, adquisició d'evidència dirigida: selecció de partits i informes de rol de temporada, mínim d'episodis només quan justificat per F2.5; expedient complet de 5 A i primera submostra B diversa (amb alçada prop de llindar, identitat híbrida i contrast defensiu). Documentar absència de funció únicament quan oportunitat adequada. No exigir codificar 43 selectors si es pot acotar els rivals amb evidència menys exhaustiva; identificar rutes que mantenen el sostre.
2. Separar observació REAL, valoració contextual i etiqueta F2B; revisió per avaluador independent sense les etiquetes, registrar divergències entre codificadors; validar etiquetes B explícitament. No utilitzar aquest pilot per reajustar pesos i després presentar-lo com a holdout.
3. Proposta de sortida a estudiar: senyal orientatiu no publicable, candidat amb evidència parcial i candidat certificat segons F2.4/F2.5. Els dos primers no poden convertir-se automàticament en posicions registrades. Si cal modificar fórmules o tractament d'incertesa, especificació i aprovació separada amb nova versió i regressions; no reduir llindars per força.
4. Sortida F2.6: presentar casos amb evidència suficient i contrast independent, cobertura i denominadors reals, motius de desacord, excepcions i polivalència. No establir percentatge objectiu arbitrari d'encert amb aquesta mostra. Si l'usuari prefereix tancament amb deute, cal aprovació explícita; F2.7 ha de conservar el deute. Recomanació: completar F2.6-B abans de F2.7.
## Revisió
R01 integritat/regressions i protocol de separació; R02 acceptar els resultats de l'execució parcial (no validació empírica); R03 acceptar el diagnòstic i mantenir fórmula congelada; R04 acordar continuació F2.6-B abans de tancar. Tots pendents d'aprovació. F2.6 no tancada; F2.7 PENDING. No s'han modificat conversions, catàlegs, HTML, main, ni DEC-040–057.

## Tancament aprovat · 2026-11-28
DEC-061–064: contracte de traducció funcional, investigació dirigida i doble canal aprovats; F2.6 CLOSED_WITH_TRACKED_DEBT; F2.7 READY. [Registre de validació](phase-02-6b-review.json) · [sis deutes oberts](phase-02-validation-debt.json) · [contracte F2.7](phase-02-7-entry.md). La validació empírica no està acreditada. Contrast independent F6/F7 abans F8; C03 continua PARTIAL. Cap canvi de fórmules, classificadors, fitxes o catàlegs.

# R7 — Pilot de 24 jugadors: punt de control parcial

Data: 2026-11-29. Autoritat DEC-192–195. Estat **IN_PROGRESS**. No és tancament ni sol·licitud de ratificació. R8 NOT_STARTED; F6.4 i holdout intactes; publicació falsa.

## Resultats

- 24 expedients preregistrats; 14 executats (5 E02 preservats, 9 nous), 13 complets provisionals, 1 condicional, 10 pendents de recerca/codificació. 13/24 = 54,17%; 13/13 elegibles resolts, no 24/24. Objectiu 23/24 no assolit.
- 490 punts d'atribut, E0 388, E1 102, E2/E3 0. Mitjana de pes E0 OVR: 75.96%; nous 84.11%. 12/13 majoria E0.
- 45/45 comprovacions V8 noves; 50/50 E02 històriques preservades, no sumar com a nova execució. Node natiu no executat. Zero escriptures canòniques i zero OVR>POT o M2 divergent en les sortides completes. No certifica validesa empírica.
- 33 registres de font en els nou expedients (29 declarats nous respecte els seus dossiers); no equivalen a 33 fonts independents. Temps/cost per era i discrepància entre revisors no mesurats.

## Taula de 24 expedients

| Jugador | Temporada | Posició | Arquetip | OVR | POT | Pes E0 | Estat |
|---|---|---|---|---:|---:|---:|---|
| Herbert Wimmer | 1976/77 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Uli Hoeneß | 1975/76 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Dieter Müller | 1976/77 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Steve Coppell | 1976/77 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Ray Wilkins | 1979/80 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Jesper Olsen | 1983/84 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Jan Mølby | 1985/86 | — | — | — | — | — | CONDITIONAL_ONLY |
| Michael Laudrup | 1991/92 | AL | AL-08 | 81 | 91 | 90.63% | PROVISIONAL_COMPLETE |
| Hristo Stoichkov | 1991/92 | ES | ES-06 | 86 | 90 | 83.01% | PROVISIONAL_COMPLETE |
| Wout Weghorst | 2020/21 | P | P-01 | 75 | 77 | 71.43% | PROVISIONAL_COMPLETE |
| Dejan Savićević | 1993/94 | AL | AL-08 | 78 | 86 | 86.88% | PROVISIONAL_COMPLETE |
| Teun Koopmeiners | 2023/24 | AP | AP-13 | 78 | 82 | 59.74% | PROVISIONAL_COMPLETE |
| Mousa Dembélé | 2016/17 | AP | AP-11 | 82 | 86 | 84.74% | PROVISIONAL_COMPLETE |
| Josip Iličić | 2019/20 | AL | AL-08 | 78 | 80 | 41.68% | PROVISIONAL_COMPLETE |
| Ivica Olić | 2009/10 | ES | ES-05 | 81 | 82 | 89.08% | PROVISIONAL_COMPLETE |
| James Ward-Prowse | 2021/22 | BA | BA-01 | 80 | 84 | 71.36% | PROVISIONAL_COMPLETE |
| Dimitri Payet | 2015/16 | AL | AL-08 | 75 | 83 | 75.64% | PROVISIONAL_COMPLETE |
| Rainer Bonhof | 1977/78 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Bas Dost | 2016/17 | P | P-01 | 76 | 82 | 92.66% | PROVISIONAL_COMPLETE |
| Giuseppe Signori | 1995/96 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Roberto Baggio | 1992/93 | ES | ES-05 | 83 | 89 | 83.01% | PROVISIONAL_COMPLETE |
| David Beckham | 1998/99 | AL | AL-08 | 74 | 79 | 57.61% | PROVISIONAL_COMPLETE |
| Demetrio Albertini | 1993/94 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |
| Juninho Pernambucano | 2005/06 | — | — | — | — | — | PENDING_RESEARCH_OR_CODING |

## Distribució per dècada d'inici de temporada

| Dècada | Total | Complets | Condicional | Pendents |
|---|---:|---:|---:|---:|
| 1970 | 6 | 0 | 0 | 6 |
| 1980 | 2 | 0 | 1 | 1 |
| 1990 | 7 | 5 | 0 | 2 |
| 2000 | 2 | 1 | 0 | 1 |
| 2010 | 4 | 4 | 0 | 0 |
| 2020 | 3 | 3 | 0 | 0 |

## Incidències

- **R7-I01 — BLOCKS_SCALE**: E0 domina OVR en 12 de 13 completes; les nou noves superen 70% E0. Acció: Revisió per atribut/pes i segona codificació independent; no canviar pesos ara.
- **R7-I02 — BLOCKS_SCALE**: E0 +/-5 amb M1 fix altera OVR fins a sis punts en cada sentit; alternatives posicionals fins a cinc punts en els casos nous. Acció: Contrastar sensibilitat per camp i posició amb oportunitats negatives; no seleccionar per OVR.
- **R7-I03 — BLOCKS_SCALE**: Compressió i possibles distorsions entre especialistes, creadors i finalitzadors: Beckham 74, Laudrup 81, Baggio 83, Olić 81, Stoichkov 86; no hi ha etiqueta externa que acrediti error o correcció. Acció: Revisar mecanismes i ancoratges per atribut; contrast cec de nivell i comparabilitat d'èpoques.
- **R7-I04 — BLOCKS_SCALE**: Els nou POT són trajectòries hipotètiques de l'avaluador, no projeccions empíriques; Laudrup 81→91 requereix justificació independent. Acció: Segon avaluador, escenaris temporals i límits d'edat revisats; no ajustar a posteriori.
- **R7-I05 — BLOCKS_CLOSE**: 10 expedients nous no han arribat a l'execució; Mølby segueix condicional. No són 11 abstencions del motor. Acció: Completar recerca/codificació i executar; documentar excepcions genuïnes.
- **R7-I06 — BLOCKS_EMPIRICAL_VALIDATION**: Un únic avaluador; temps, cost per era i discrepància entre revisors no mesurats. Node natiu pendent; no s'ha reexecutat A per als altres 19. Acció: Instrumentar temps i costos, doble revisió i execució Node abans de declarar viabilitat.
- **R7-I07 — REVIEW**: Algunes inferències E1 i condicions d'arquetip provenen d'un sol episodi. Savićević C2 i Ward-Prowse abast de temporada requereixen comprovació semàntica; frase d'edat de Payet al primer input conté una interrogació residual. No elevar E1 a observació ni corregir pins aprovats en silenci. Acció: Revisar traçabilitat i text en una revisió explícita, conservar el lot congelat.

## Expedients pendents

- **Herbert Wimmer (1976/77)**: Final 1977, substitució per lesió; mostra insuficient per separar oportunitat i rendiment; pes no verificat. [Font explorada](https://www.theguardian.com/football/1977/may/26/newsstory.sport). Següent: Partits sans de 1976/77, responsabilitat i físic.
- **Uli Hoeneß (1975/76)**: Alineació final 1976, sense codificació de desmarcatge ni rol de banda/punta; físic pendent. [Font explorada](https://datencenter.dfb.de/en/data-center/champions-league/1975-1976/final/bayern-munich-as-saint-etienne-648923). Següent: Cròniques d'accions i físic; no confondre alineació amb mecanisme.
- **Dieter Müller (1976/77)**: Gols i final de copa acreditables, però recepció/contacte no codificats; 182 cm originals és límit P excepcional; pes pendent. [Font explorada](https://datencenter.dfb.de/datencenter/dfb-pokal/1976-1977/finale/1-fc-koeln-hertha-bsc-562064). Següent: Recuperar rematades, duels i contrast ES/AP/P.
- **Steve Coppell (1976/77)**: Gol de semifinal i perfils físics divergents; falta codificació de centrades i execució 1976/77; excloure final 1976. [Font explorada](https://www.mufcinfo.com/manupag/match_data/match_sql.php?my_match_date=1977-04-23). Següent: Contrastar perfil físic, centrades i oportunitats fallides.
- **Ray Wilkins (1979/80)**: Perfil 173 cm i pes reportat; no hi ha prou accions d'iniciació de 1979/80 codificades. [Font explorada](https://www.mufcinfo.com/manupag/a-z_player_archive/a-z_player_archive_pages/player_profile_sql.php?dir=desc&sel_surname=wilkins_ray&sort=opp). Següent: Cròniques de distribució d'etapa.
- **Jesper Olsen (1983/84)**: Registre 1983/84 de participació; accions de 1982 o abril 1983 fora de finestra; pes no verificat. [Font explorada](https://www.statscrew.com/worldfootball/stats/p-olsenjes001). Següent: Codificar desbordaments i recepció 1983/84, verificar pes.
- **Rainer Bonhof (1977/78)**: Gol documentat de març 1978; falta mostra de distribució i responsabilitat central; pes no verificat. [Font explorada](https://www.sportschau.de/tor-des-monats/archiv/chronik70er/bonhof-erzielt-tor-des-monats-maerz-1978%2Cmaerz78tdm-sp-100.html). Següent: Recuperar seqüències centrals i perfil físic.
- **Giuseppe Signori (1995/96)**: Penals i finalització documentables, però acció definidora d'ES i recepció no prou codificades; físic heretat. [Font explorada](https://www.sslazio.it/it/news/storia/laziostory-signori-supera-chinaglia). Següent: Contrastar desmarcatge, recepció i finalització d'oportunitats fallides.
- **Demetrio Albertini (1993/94)**: Organització del mig del camp a la final 1994, però seqüències pròpies d'iniciació i contenció no codificades; físic heretat. [Font explorada](https://www.uefa.com/uefachampionsleague/news/0125-0e6a11f19623-2e29440f5997-1000--milan-find-perfect-pitch-in-dream-final/). Següent: Codificar passades d'iniciació i canvi de costat.
- **Juninho Pernambucano (2005/06)**: Faltes directes 2005/06 i intents fallits documentables; falta mecanisme de joc obert per seleccionar BA o ES. [Font explorada](https://www.uefa.com/uefachampionsleague/news/01b2-0e6d65fc4647-b5a0bb928927-1000--juninho-strike-leaves-lyon-on-top/). Següent: Codificar iniciació, passada o recepció en joc obert i perfil físic.

Mølby: E02 condicional preservat; falta resoldre elegibilitat i selecció posicional. Les deu files pendents són manca d'execució, no abstenció produïda pel motor. La comparació A/B només es manté per als cinc E02; A no reexecutat per als altres 19.

## Artefactes

- [Resultats consolidats](golden-dataset/experiments/f63-r7-results.json)
- [Incidències](golden-dataset/experiments/f63-r7-incidents.json)
- [Lot 1 entrades](golden-dataset/experiments/f63-r7-expansion-inputs.json) / [sortides](golden-dataset/experiments/f63-r7-expansion-outputs.json)
- [Lot 2 entrades](golden-dataset/experiments/f63-r7-expansion2-inputs.json) / [sortides](golden-dataset/experiments/f63-r7-expansion2-outputs.json)

## Decisió de treball

No alterar pesos congelats per forçar OVR, no obrir R8, no ratificar notes individuals. Continuar R7 amb els deu expedients pendents, Mølby, revisió de mecanismes i prova de viabilitat. Els 24 deutes anteriors es preserven; les incidències R7 no els substitueixen.

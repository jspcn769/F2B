# CCS Fase 2 — Matriu posicional definitiva: contracte d'entrada
Estat IN_PROGRESS · 2026-11-28. No és encara una matriu aprovada.
## Entrades vinculants
UNIVERSAL_PRINCIPLES.md v1.0 i universal-rules.json (27 aprovades); DEC-004, DEC-037 (U13/U14), DEC-015, DEC-007; MASTER_BASELINE.md; historical-cases.json, confirmed-field-baseline.json, phase-00-correction-audit.json; docs/POSITION_MATRIX.md (guia històrica, no regla executable). 
## Treball proposat
2.1: definir funcions i fronteres BA/ES/AL/AP/P, distingint posició natural, alternativa sostenible i ús situacional.
2.2: matriu física exhaustiva en cm reals i F2B, intervals no solapats i restriccions vs preferències. Resoldre C02/G04 (P: <195 F2B exclòs, 195–197 excepcional com a criteri històric pendent de ratificació), C03 (BA alts i híbrids), C10 (franges solapades i ES alt absent).
2.3: dimensions funcionals amb evidència observable, nivells i alternatives per dades històriques; creació, anotació, joc interior, físic, defensa, joc sense pilota, decisions. No dependència de xA.
2.4: mètode reproduïble de puntuació i precedència, marges de decisió, incertesa, candidats i justificació; no fixar pesos sense validació.
2.5: secundàries i terceres, combinacions poc convencionals, excepcions i REVIEW_REQUIRED.
2.6: contrast de les 18 posicions confirmades i casos històrics (Higuaín, Robben, Gudjohnsen, Xavi, Messi, Canales, Rego, Ricci, Emegha, etc.). Referències històriques no equivalen a aprovacions; Emegha temporada absent. Proves de frontera i casos contradictoris; no recalibrar 324 fitxes fins F8.
2.7: proposta final, validació explícita, registre i tancament.
## Entregables previstos
POSITION_ASSIGNMENT.md, position-matrix.json, position-acceptance-cases.json, registre de revisió i dependències. Reutilitzar codis de posició vigents; documentar substitució de la guia històrica sense eliminar-la.
## Criteris de sortida
Cinc posicions amb regles consistents, intervals i unitats explícits, criteris d'excepció i puntuació aprovats, comparació amb camps confirmats sense sobreescriptura, proves estructurals i casos documentats, validació de l'usuari; execució completa del protocol a F7. F3 només READY després del tancament F2.

## Seguiment 2.1–2.7
| Bloc | Estat |
|---|---|
| 2.1 | APPROVED (DEC-040) — [identitats](POSITION_IDENTITIES.md), [JSON](position-identities.json), [casos](phase-02-1-cases.json) |
| 2.2 | REVIEW_REQUIRED — [especificació](PHYSICAL_VIABILITY.md), [matriu](physical-matrix.json), [auditoria](phase-02-2-audit.json) |
| 2.3 | PENDING — després de ratificar F2.2 |
| 2.4 | PENDING |
| 2.5 | PENDING |
| 2.6 | PENDING |
| 2.7 | PENDING |
Llindars F2.2 candidats, no aprovats; sense ponderacions. Agrupacions descriptives dels 75 arquetips no són nova taxonomia. 18 casos confirmats i 12 sintètics especificats, no executats.

F2.2: 324 participacions, 594 assignacions, 65 E/R, cap X; 31 assignacions de 18 camps confirmats, una R (Pablo Hernández AL secundari) preservada. C02/C03/C10/G04 pendents ratificació. No recalibratge.

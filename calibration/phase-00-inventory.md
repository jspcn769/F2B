# Fase 0 — Inventari i diagnòstic inicial
Tall 2026-11-28. Inspecció estàtica del repositori i recuperació parcial de converses. No s'ha executat el compilador.
## Fonts canòniques i estat
- governance/DECISION_LOG.md: DEC-001–004 elegibilitat MF/FW, +15 cm, +7 kg, alçada real abans de conversió; DEC-009/013 Messi ES i Xavi BA; DEC-014 75 noms/codis; DEC-015 Higuaín P/AL/AP, Robben AL/ES, Guðjohnsen P/AP; DEC-016 13 OVR corregits; DEC-026 trajectòries i disponibilitat històriques. DEC-012 escala OVR REVIEWED, límits i POT oberts.
- data/catalog/archetypes.json: 75 entrades; dimensions C creació/conducció, A anotació/finalització, F física/atletisme, I interior, D defensa/recuperació. Escala ● ◐ ○ —. Originals BA-01 ●◐○—◐ i ES-01 ◐●◐—○; encaix 60/30/10, dues files originals. Les 73 restants no són recuperades. No copiar catàleg.
- data/catalog/archetype-profiles.json: perfils descriptius i propostes; contrast pendent.
- data/catalog/attributes.json: 36 codis exactes S1–S6, F1–F7, C1–C6, D1–D7, R1–R2, A1–A6, M1–M2. M2 és Potencial, no habilitat actual. El catàleg vigent preval com a inventari; les agrupacions alternatives recuperades de converses són discrepàncies a revisar.
- data/seasons/laliga/2008-09/conversions.json: 324 perfils; BA 67, ES 100, AL 57, AP 65, P 35. Confirmed=true: posició 18, OVR 17, POT 4; 30 perfils amb almenys un camp confirmat. No implica aprovació global. 306/307/320 camps respectivament no confirmats. Distribució OVR: <70 33; 70–74 65; 75–79 117; 80–84 79; 85–89 26; 90–94 4; >=95 0. No hi ha vectors d'atributs exactament duplicats; això no prova qualitat.
- data/catalog/player-corrections.json: registre compartit buit al tall; les correccions incorporades directament als perfils i les locals no són equivalents a aquest registre.
- scripts/build-encyclopedia.mjs: comprova 36 atributs 0–99, M2=POT, OVR<=POT<=99, físic, arquetip de posició principal i 1–3 posicions. No és una validació esportiva.
- data/seasons/italy/2009-10/inter.json: referències Inter, Sneijder 89, Milito 88, Cambiasso 86 segons informe de situació; verificar camps i font original abans d'incorporar al Golden Dataset.
## Decisions i casos recuperats
Referències de converses: 23/11/2026 aprovació 75 arquetips i cinc dimensions; 26/11/2026 encaix 60/30/10. 22/11 document original prioritza alçada real, rol, qualitats, context i coherència. 21/09 taula funcional: BA organització/passada; ES creació/anotació exterior; AL explosivitat/amplitud/1v1; AP físic/defensa/connexió; P finalització/mida/rebot. No són pesos aprovats. 15/10 OVR no és mitjana, POT separat, comparació interna F2B. Recuperació parcial, no transcripció íntegra.
Casos confirmats posició: Messi ES, Xavi BA, Eto'o ES/AL, Henry AL/AP, Iniesta BA/ES, Touré AP/P, Guðjohnsen P/AP, Robben AL/ES, Higuaín P/AL/AP, Maduro AP/P, Albelda AP, Baraja AP, Joaquín AL/ES, Pablo Hernández ES/AL, Edu AP/P, Morientes P, Angulo AL/ES, Žigić P.
Ancoratges confirmats OVR/POT: Messi 92/96, Xavi 90/91, Eto'o 90/90, Iniesta 88/92. OVR confirmats addicionals: Keita 83, Guðjohnsen 81, Hleb 81, Bojan 79, Pedro 77, Van Nistelrooy 85, Huntelaar 84, Sneijder 85, Lass 82, Saviola 81, Javi García 78, Parejo 76, Faubert 74. POT no confirmat en aquests casos.
## Contradiccions i riscos
1. DEC-004 alçada real primer vs formulacions funcionals posteriors: resoldre precedència F1/F2 sense revocar DEC-004 implícitament.
2. Regla recuperada P <195 cm convertits prohibit, 195–197 excepcional: Franco 197, Aduriz 196, Goiria 197 requereixen justificació individual; no hi ha P per sota de 195 en el conjunt inspeccionat. Formalitzar a F2.
3. M2=POT dins els 36 atributs: excloure de l'OVR actual és proposta a validar F4/F5, no canvi aplicat.
4. Escala històrica 95–97 vs ancoratge màxim Messi/Maradona 96; límit tècnic 99 no és límit esportiu aprovat. F5.
5. OVR<=POT obligatori al compilador; definir POT prospectiu vs retrospectiu i tractament de veterans F5.
6. 73 files originals de cada matriu absents: recuperar o reconstruir amb aprovació, mai presentar propostes com originals.
7. Registre compartit buit malgrat correccions històriques incorporades: crear índex de procedència sense fabricar dates ni motius.
8. Elegibilitat mixta i fonts físiques: revisar casos documentats a PROJECT_STATUS; no excloure automàticament sense evidència.
## Sortida
Inventari inicial complet per als fitxers inspeccionats; recuperació original i contrast exhaustiu pendents. No es modifica cap conversió. Següent bloc F0: recuperar taules originals i decisions de converses/fitxers, contrastar fonts i registrar buits; després validar tancament amb usuari.

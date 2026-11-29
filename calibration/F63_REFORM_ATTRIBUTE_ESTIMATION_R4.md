# CCS 2.0 · R4 — Estimador integral d'atributs
2026-11-29 · 2.0-RC1 · REVIEW_REQUIRED · DEC-180–183.
## Arquitectura
[Contracte de 35 capacitats](attribute-estimation-v2.json) · [Motor operatiu](prototype/operational-attributes.mjs). Constructes i ancoratges originals 30/70/80/92/97; 34 capacitats directes i M1 derivat de tres components amb 15 ancoratges descriptius candidats. M2 diferit. Proposta experta explícita, validació determinista i agregació; no model entrenat ni estimació numèrica automàtica a partir de fonts.
## Resultats
| Jugador | Punts | E0 | E1 | Estat | M1 |
|---|---:|---:|---:|---|---:|
| Jan Mølby | 35 | 26 | 9 | CONDITIONAL_ATTRIBUTE_VECTOR | 71 |
| David Beckham | 35 | 22 | 13 | PROVISIONAL_ATTRIBUTE_VECTOR | 76 |
| Josip Iličić | 35 | 18 | 17 | PROVISIONAL_ATTRIBUTE_VECTOR | 76 |
| Wout Weghorst | 35 | 26 | 9 | PROVISIONAL_ATTRIBUTE_VECTOR | 73 |
| Teun Koopmeiners | 35 | 20 | 15 | PROVISIONAL_ATTRIBUTE_VECTOR | 77 |
175/175 punts provisionals; 15 components M1; quatre vectors elegibles complets, Mølby condicional. 112 E0, 63 E1, zero E2/E3; cap OVR/POT/M2. E0 64%, no acreditació de qualitat. [Entrades i fonts](golden-dataset/experiments/f63-r4-attribute-inputs.json) · [Sortides i intervals](golden-dataset/experiments/f63-r4-attribute-outputs.json).
## Decisions candidates
- Pilot exact point values are manually authored expert hypotheses, not numerical inference by a trained/calibrated estimator. Deterministic engine validates anchors, bounds and provenance and derives M1.
- Default pilot ranges 38 points E0 and 24 E1, wider than approved minimums 20/8; no statistical confidence interval. E0 may be high/low contextually but no defining fields, extreme 0/99 or evidence claims.
- All numerical cross-sport transfers treated E1 or E0; no E2 or E3 point claimed. 11 weak transfer links downgraded to E0 with wider bounds, points retained.
- Five player-specific defining sets declared, including offensive differentiators for Koopmeiners; they remain candidate classifications.
- M1 uses three separately proposed components, 15 new descriptive component anchors, same arithmetic average and half-up rounding; weakest tier and confidence propagate. Missing component gives null point and diagnostic bounds with [0,99] unknown contribution.
- Ten paired-construct comparisons flag differences >=25 points for review, not hard caps. Zero flags in pilot does not establish semantic coherence.
## Proves
46/46 controls funcionals i invariants, 46/46 reexecució readback (mateixos controls), 15/15 estàtics. 42 pins A, 8 R1, 9 R2, 8 R3 i 24 deutes preservats. [Resultats](phase-06-3-r4-test-results.json) · [Suite](prototype/r4-attribute-checks.mjs) · [Runner Node](prototype/test-r4-operational-attributes.mjs) pendent.
## Limitacions
- Single evaluator, 112/175 E0 points (64%); residual assumptions are not validated abilities. 63/175 E1 points are inferences, not direct basketball observations; no E2/E3 point. Ratings not independent Golden labels.
- 11 supplemental source records (10 URLs): 9 opened records across 8 URLs, 1 stage-specific excerpt with failed 404 opening and 1 inherited R3 source not reopened. Additional attempts to open Mølby career page and German Weghorst analysis failed; neither used as new observation. Source independence not established. R2 records preserved, some inherited not reverified.
- The supplemental source layer stores scope and retrieval caveats; some observations use whole season bounds as declared scope, not exact event date. Source authenticity, semantic relevance, provenance of contexts and field class cannot be proven by R4 structural validation. Trusted R6 integration required.
- Mølby complete conditional attributes, not eligible complete and no selected position. No OVR/POT/M2 output. No automatic third position or archetype changes.
- 46 checks reexecuted after readback (same checks, not independent); V8 execution, native Node runner provided but not executed. No empirical accuracy/cost reduction or holdout exposure.
- All 24 earlier debts preserved. No canonical write or F6.4.
## Revisió
- A-R4-01 — Catàleg de 35 capacitats, ancoratges i estimació contextual: PENDING_USER_APPROVAL
- A-R4-02 — Motor operatiu, intervals, coherència i M1 derivat: PENDING_USER_APPROVAL
- A-R4-03 — Cinc vectors complets provisionals, distribució E0/E1 i cas condicional: PENDING_USER_APPROVAL
- A-R4-04 — Proves, limitacions i autorització R5: PENDING_USER_APPROVAL

## Ratificació 2026-11-29
A-R4-01–04 APPROVED (DEC-184–187), observacions cap. R4 CLOSED_WITH_TRACKED_DEBT; R5 READY. 16 pins verificats; no reexecució ni ratificació individual. Baseline de resultats: `c316bb2e8f0d36cd3c5910a38abc61110b02de07`.

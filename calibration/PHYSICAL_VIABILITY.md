# CCS Fase 2.2 — Matriu de viabilitat física v1.0-RC1
2026-11-28 · PARTIALLY_APPROVED. F2.1 aprovada (DEC-040). F01–F03 aprovats (DEC-041–043): franges i restricció P, pes contextual. F04 pendent de revisió; procediments detallats d'excepció i incertesa són candidats, sense perjudici de les regles F1 aprovades. Font de veritat: [physical-matrix.json](physical-matrix.json).
## Principis
Alçada REAL primer (DEC-004/037); +15 cm/+7 kg (DEC-002/003). La talla classifica viabilitat/preferència, no identitat. Les restriccions absolutes només entren en vigor amb aprovació. Pes no genera portes d'exclusió. No aplicar puntuacions, no modificar conversions.
## Graus
- N: natural height suitability; not a position assignment
- V: plausible; evidence required as usual
- E: exceptional; explicit additional functional and physical justification, review before publication
- R: rare/very exceptional; stronger case with independent evidence and explicit review; not a hard ban
- X: proposed hard exclusion, only P below 180 real; cannot override if approved without explicit decision
- U: unknown; no classification
## Intervals per posició
Intervals amb inclusivitat explícita. ∞ indica absència de límit; només alçades positives finites. P 180–182 inclusiu (195–197 F2B); >182 és viable. No arrodonir.
### BA
| Real cm | F2B cm | Grau |
|---|---|---|
| (-∞, 182) | (-∞, 197) | N |
| [182, 188) | [197, 203) | E |
| [188, 194) | [203, 209) | R |
| [194, ∞) | [209, ∞) | R |
### ES
| Real cm | F2B cm | Grau |
|---|---|---|
| (-∞, 182) | (-∞, 197) | N |
| [182, 188) | [197, 203) | V |
| [188, 194) | [203, 209) | E |
| [194, ∞) | [209, ∞) | R |
### AL
| Real cm | F2B cm | Grau |
|---|---|---|
| (-∞, 174) | (-∞, 189) | R |
| [174, 178) | [189, 193) | V |
| [178, 189) | [193, 204) | N |
| [189, 194) | [204, 209) | V |
| [194, ∞) | [209, ∞) | R |
### AP
| Real cm | F2B cm | Grau |
|---|---|---|
| (-∞, 174) | (-∞, 189) | R |
| [174, 180) | [189, 195) | E |
| [180, 183) | [195, 198) | V |
| [183, 194) | [198, 209) | N |
| [194, ∞) | [209, ∞) | V |
### P
| Real cm | F2B cm | Grau |
|---|---|---|
| (-∞, 180) | (-∞, 195) | X |
| [180, 182] | [195, 197] | E |
| (182, 185) | (197, 200) | V |
| [185, ∞) | [200, ∞) | N |
## Justificació
BA: guia H04 natural fins abans de 182, excepcional 182–<188, rar des de 188; 194 no és tall absolut. ES: natural sota 182, viable 182–<188, excepcional 188–<194, rar superior; resol absència antiga ES alt. AL: natural 178–<189, plausible 174–<178 i 189–<194; rar als extrems, inclou Pablo Hernández secundari 173 com a cas a revisar. AP: natural 183–<194, plausible 180–<183 i >=194, excepcional 174–<180, rar sota 174; no imposar P als alts. P: preservar criteri històric <195 F2B exclòs, 195–197 excepcional inclusiu; >197–<200 plausible, >=200 natural. Restricció aprovada única; cap exclusió nova BA/ES/AL/AP. Límits no originals (ES/AL/AP i transicions P) són decisions candidates dissenyades a partir de guia històrica, identitats F2.1 i contrast descriptiu del pilot; no representen llindars validats estadísticament.
## Pes i constitució
Pes real i derivat separats. No inventar amplitud d'envergadura, massa muscular, força, salt o velocitat. Distingir contacte, estabilitat, coordinació, mobilitat, resistència i capacitat de sostenir funció. Pes alt no garanteix AP/P ni pes baix exclou P. No índex BMI ni franges de pes normatives. Evidència específica, no inferència mecànica. No comptar una mateixa evidència dues vegades en F2.4.
## Incertesa i excepcions
Alçada desconeguda U; rang que travessa graus: conservar graus i REVIEW_REQUIRED. Sense arrodonir. E exigeix evidència funcional/física addicional i revisió abans de publicació; R cas rar amb corroboració independent quan disponible, si no revisió; X només P sota 180 real segons DEC-042, tant principal com secundària, no override automàtic. Posició confirmada divergent: conservar i elevar revisió. No modificar per necessitat plantilla. F2.5 definirà sostenibilitat alternativa.
## Contrast pilot
{
  "profiles": 324,
  "assignments": 594,
  "primary": {
    "N": 267,
    "V": 40,
    "E": 17,
    "R": 0,
    "X": 0,
    "U": 0
  },
  "all": {
    "N": 432,
    "V": 97,
    "E": 50,
    "R": 15,
    "X": 0,
    "U": 0
  },
  "confirmed": {
    "N": 27,
    "V": 3,
    "E": 0,
    "R": 1,
    "X": 0,
    "U": 0
  },
  "byPosition": {
    "BA": {
      "primary": {
        "N": 60,
        "V": 0,
        "E": 7,
        "R": 0,
        "X": 0,
        "U": 0
      },
      "all": {
        "N": 100,
        "V": 0,
        "E": 29,
        "R": 2,
        "X": 0,
        "U": 0
      },
      "confirmed": {
        "N": 2,
        "V": 0,
        "E": 0,
        "R": 0,
        "X": 0,
        "U": 0
      }
    },
    "ES": {
      "primary": {
        "N": 99,
        "V": 1,
        "E": 0,
        "R": 0,
        "X": 0,
        "U": 0
      },
      "all": {
        "N": 152,
        "V": 16,
        "E": 1,
        "R": 0,
        "X": 0,
        "U": 0
      },
      "confirmed": {
        "N": 7,
        "V": 0,
        "E": 0,
        "R": 0,
        "X": 0,
        "U": 0
      }
    },
    "AL": {
      "primary": {
        "N": 49,
        "V": 8,
        "E": 0,
        "R": 0,
        "X": 0,
        "U": 0
      },
      "all": {
        "N": 80,
        "V": 34,
        "E": 0,
        "R": 12,
        "X": 0,
        "U": 0
      },
      "confirmed": {
        "N": 6,
        "V": 0,
        "E": 0,
        "R": 1,
        "X": 0,
        "U": 0
      }
    },
    "AP": {
      "primary": {
        "N": 37,
        "V": 21,
        "E": 7,
        "R": 0,
        "X": 0,
        "U": 0
      },
      "all": {
        "N": 62,
        "V": 36,
        "E": 17,
        "R": 1,
        "X": 0,
        "U": 0
      },
      "confirmed": {
        "N": 6,
        "V": 2,
        "E": 0,
        "R": 0,
        "X": 0,
        "U": 0
      }
    },
    "P": {
      "primary": {
        "N": 22,
        "V": 10,
        "E": 3,
        "R": 0,
        "X": 0,
        "U": 0
      },
      "all": {
        "N": 38,
        "V": 11,
        "E": 3,
        "R": 0,
        "X": 0,
        "U": 0
      },
      "confirmed": {
        "N": 6,
        "V": 1,
        "E": 0,
        "R": 0,
        "X": 0,
        "U": 0
      }
    }
  },
  "checks": {
    "partition": true,
    "endpoints": true,
    "conversion": true,
    "pivotBoundary": true,
    "missing": true,
    "noConfirmedExcluded": true
  }
}
Els 594 registres són assignacions posicionals (principal i alternatives), no persones úniques. F2.2 no prediu posicions ni valida la qualitat de les mesures. No usar la coincidència com a prova d'encert esportiu. Audit complet a phase-02-2-audit.json.
## Conflictes
C02/G04: proposta P llindar inclusiu exacta. C03: BA alts no exclosos, evidència i revisió; F2.5 concretarà polivalència. C10: intervals exhaustius i ES alt explícit. C02 i C10 resolts en llindars i intervals; C03 parcial (franges BA aprovades, criteris funcionals i polivalència pendents), G04 parcial (procediment d'excepció pendent). F2.3 pendent de F04.

## Validació parcial
F01, F02 i F03 aprovats sense modificació de les franges. F04 REVIEW_REQUIRED. Observació literal: «No vs»; no interpretada. [Registre de validació](phase-02-2-review.json). Les descripcions RC1 de procediment E/R/U continuen com a proposta; no es modifiquen les regles F1 aprovades. L'auditoria anterior es conserva com a fotografia RC1. No es recalibren jugadors.

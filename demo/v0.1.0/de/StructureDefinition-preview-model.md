# Vorschaumodell - MiHUB-IG-Vorlage – Vorschau v0.1.0

## Logisches Modell: Vorschaumodell 

**Usages:**

* This Logical Model is not used by any profiles in this Specification

You can also check for [usages in the FHIR IG Statistics](https://packages2.fhir.org/xig/resource/de.mihub.template.preview|current/StructureDefinition/StructureDefinition-preview-model.json)

### Formale Ansichten des Profilinhalts

 [Beschreibung von Profilen, Differentials, Snapshots und deren Repräsentationen](http://build.fhir.org/ig/FHIR/ig-guidance/readingIgs.html#structure-definitions). 

*  [Differential-Tabelle](#tabs-diff) 
*  [Snapshot-Tabelle](#tabs-snap) 
*  [Statistiken/Referenzen](#tabs-summ) 
*  [Alle](#tabs-all) 

Diese Struktur ist abgeleitet von [Base](http://build.fhir.org/types.html#Base) 

Diese Struktur ist abgeleitet von [Base](http://build.fhir.org/types.html#Base) 

 **Differential-Ansicht** 

Diese Struktur ist abgeleitet von [Base](http://build.fhir.org/types.html#Base) 

 **Snapshot-AnsichtView** 

Diese Struktur ist abgeleitet von [Base](http://build.fhir.org/types.html#Base) 

 

Weitere Repräsentationen des Profils: [CSV](../StructureDefinition-preview-model.csv), [Excel](../StructureDefinition-preview-model.xlsx) 



## Resource Content

```json
{
  "resourceType" : "StructureDefinition",
  "id" : "preview-model",
  "url" : "https://github.com/forschungsgruppe-digital-health/ig-template-mihub/StructureDefinition/preview-model",
  "version" : "0.1.0",
  "name" : "PreviewModel",
  "title" : "Vorschaumodell",
  "status" : "draft",
  "date" : "2026-12-25T00:36:07+00:00",
  "publisher" : "MiHUB – Medical Informatics Hub (Forschungsgruppe Digital Health, TU Dresden)",
  "contact" : [{
    "name" : "MiHUB – Medical Informatics Hub (Forschungsgruppe Digital Health, TU Dresden)",
    "telecom" : [{
      "system" : "url",
      "value" : "https://mihub.digital"
    }]
  }],
  "description" : "Kleines logisches Modell, das nur für den Bau der Vorschau existiert.",
  "jurisdiction" : [{
    "coding" : [{
      "system" : "urn:iso:std:iso:3166",
      "code" : "DE",
      "display" : "Germany"
    }]
  }],
  "fhirVersion" : "4.0.1",
  "kind" : "logical",
  "abstract" : false,
  "type" : "https://github.com/forschungsgruppe-digital-health/ig-template-mihub/StructureDefinition/preview-model",
  "baseDefinition" : "http://hl7.org/fhir/StructureDefinition/Base",
  "derivation" : "specialization",
  "differential" : {
    "element" : [{
      "id" : "preview-model",
      "path" : "preview-model",
      "short" : "Vorschaumodell",
      "definition" : "Kleines logisches Modell, das nur für den Bau der Vorschau existiert."
    },
    {
      "id" : "preview-model.placeholder",
      "path" : "preview-model.placeholder",
      "short" : "Ein Platzhalterelement.",
      "definition" : "Ein Platzhalterelement.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }]
    }]
  }
}

```

// Minimal preview resources. They exist only so that the preview IG builds
// and its artifact pages render. They bind no terminology, carry no clinical
// content and are never published.
Logical: PreviewModel
Id: preview-model
Title: "Vorschaumodell"
Description: "Kleines logisches Modell, das nur für den Bau der Vorschau existiert."
* placeholder 0..1 string "Ein Platzhalterelement."

Profile: PreviewPatient
Parent: Patient
Id: preview-patient
Title: "Vorschau-Patient"
Description: "Kleines Profil, das nur für die Profilseite der Vorschau existiert."
* name 1..*

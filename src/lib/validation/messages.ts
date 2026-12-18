import type { Locale } from "@/i18n/dictionaries";

const de = {
  invalidRequest: "Ungültige Anfrage.",
  checkInput: "Bitte prüfen Sie Ihre Eingaben.",
  consentRequired: "Diese Einwilligung ist erforderlich.",
  email: "Bitte eine gültige E-Mail-Adresse eingeben.",
  emailTaken: "Diese E-Mail-Adresse ist bereits registriert.",
  passwordMin: "Das Passwort muss mindestens 8 Zeichen haben.",
  firstName: "Bitte Ihren Vornamen angeben.",
  lastName: "Bitte Ihren Nachnamen angeben.",
  birthDateFormat: "Bitte ein gültiges Datum angeben.",
  birthDateAge: "Bitte ein gültiges Geburtsdatum angeben (mindestens 15 Jahre).",
  headline: "Bitte Ihre Berufsbezeichnung angeben.",
  city: "Bitte Ihren Ort angeben.",
  desiredJobTypes: "Bitte mindestens eine Arbeitszeit wählen.",
  skills: "Bitte mindestens eine Fähigkeit angeben.",
  companyName: "Bitte den Unternehmensnamen angeben.",
  contactName: "Bitte eine Ansprechperson angeben.",
  companyCity: "Bitte den Unternehmensort angeben.",
  jobTitle: "Bitte einen Jobtitel angeben (min. 3 Zeichen).",
  category: "Bitte eine Kategorie wählen.",
  employmentType: "Bitte eine Arbeitszeit wählen.",
  description: "Bitte eine Beschreibung angeben (min. 20 Zeichen).",
  cvType: "Nur PDF-, DOC- oder DOCX-Dateien sind erlaubt.",
  cvSize: "Die Datei darf maximal 5 MB groß sein.",
  registerSuccess: (name: string) =>
    `Willkommen bei BinGoJob, ${name}! Bitte bestätigen Sie Ihre E-Mail-Adresse – wir haben Ihnen einen Verifizierungslink geschickt.`,
  jobAdSuccess: (title: string) =>
    `Vielen Dank! Ihre Anzeige „${title}“ wurde eingereicht und wird nach kurzer Prüfung veröffentlicht.`,
  loginInvalid: "E-Mail-Adresse oder Passwort ist falsch.",
  loginVerifyFirst:
    "Bitte bestätigen Sie zuerst Ihre E-Mail-Adresse – prüfen Sie Ihr Postfach.",
  loginPendingApproval:
    "Ihr Konto wartet noch auf die Freigabe durch das BinGoJob-Team.",
  loginBlocked: "Dieses Konto wurde deaktiviert.",
};

const en: typeof de = {
  invalidRequest: "Invalid request.",
  checkInput: "Please check your input.",
  consentRequired: "This consent is required.",
  email: "Please enter a valid email address.",
  emailTaken: "This email address is already registered.",
  passwordMin: "The password must be at least 8 characters long.",
  firstName: "Please enter your first name.",
  lastName: "Please enter your last name.",
  birthDateFormat: "Please enter a valid date.",
  birthDateAge: "Please enter a valid date of birth (minimum age 15).",
  headline: "Please enter your professional title.",
  city: "Please enter your city.",
  desiredJobTypes: "Please select at least one working time.",
  skills: "Please enter at least one skill.",
  companyName: "Please enter the company name.",
  contactName: "Please enter a contact person.",
  companyCity: "Please enter the company location.",
  jobTitle: "Please enter a job title (min. 3 characters).",
  category: "Please select a category.",
  employmentType: "Please select a working time.",
  description: "Please enter a description (min. 20 characters).",
  cvType: "Only PDF, DOC or DOCX files are allowed.",
  cvSize: "The file must not exceed 5 MB.",
  registerSuccess: (name: string) =>
    `Welcome to BinGoJob, ${name}! Please confirm your email address – we have sent you a verification link.`,
  jobAdSuccess: (title: string) =>
    `Thank you! Your listing "${title}" has been submitted and will be published after a short review.`,
  loginInvalid: "Incorrect email address or password.",
  loginVerifyFirst:
    "Please confirm your email address first – check your inbox.",
  loginPendingApproval:
    "Your account is still waiting for approval by the BinGoJob team.",
  loginBlocked: "This account has been deactivated.",
};

export type ApiMessages = typeof de;

export function apiMessages(locale: Locale): ApiMessages {
  return locale === "en" ? en : de;
}

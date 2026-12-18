import type { Metadata } from "next";
import { RegisterForm } from "@/components/forms/register-form";

export const metadata: Metadata = {
  title: "Registrieren",
  description:
    "Registrieren Sie sich bei BinGoJob – als Jobsuchende:r mit Talentprofil oder als Unternehmen.",
};

export default function RegistrierenPage() {
  return (
    <>
      <section className="bg-navy py-10">
        <div className="container max-w-3xl">
          <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Registrieren
          </h1>
          <p className="mt-2 text-sm text-white/75 sm:text-base">
            Erstellen Sie Ihr Konto – kostenlos und in wenigen Minuten.
          </p>
        </div>
      </section>
      <section className="container max-w-3xl py-8">
        <RegisterForm />
      </section>
    </>
  );
}

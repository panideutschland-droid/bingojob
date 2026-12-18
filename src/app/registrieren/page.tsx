import type { Metadata } from "next";
import { RegisterForm } from "@/components/forms/register-form";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return {
    title: d.register.title,
    description: d.register.subtitle,
  };
}

export default async function RegistrierenPage() {
  const d = await getDictionary();
  return (
    <>
      <section className="bg-navy py-10">
        <div className="container max-w-3xl">
          <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            {d.register.title}
          </h1>
          <p className="mt-2 text-sm text-white/75 sm:text-base">
            {d.register.subtitle}
          </p>
        </div>
      </section>
      <section className="container max-w-3xl py-8">
        <RegisterForm />
      </section>
    </>
  );
}

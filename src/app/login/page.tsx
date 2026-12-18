import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/forms/login-form";
import { getDictionary } from "@/i18n/server";
import { getSessionUser } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return { title: d.login.title };
}

export default async function LoginPage() {
  if (await getSessionUser()) redirect("/konto");
  return (
    <div className="container flex justify-center py-10 sm:py-16">
      <LoginForm />
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HERO_CHIPS } from "@/lib/demo-data";
import { useLocale } from "@/i18n/locale-provider";

export function Hero() {
  const { d } = useLocale();

  return (
    <section className="relative overflow-hidden bg-navy pb-24 pt-8 text-white sm:pt-14">
      {/* hero photo on the right, faded into the navy background */}
      <Image
        src="/assets/hero-woman.png"
        alt=""
        width={360}
        height={460}
        priority
        className="pointer-events-none absolute right-0 top-1/2 hidden w-[42%] max-w-sm -translate-y-1/2 object-contain opacity-90 [mask-image:linear-gradient(to_left,black_55%,transparent_100%)] sm:block"
      />
      <div
        aria-hidden
        className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-white/5 blur-3xl"
      />

      <div className="container relative">
        <h1 className="max-w-xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          {d.hero.headlineA}
          <br />
          {d.hero.headlineB}
        </h1>
        <p className="mt-3 font-display text-lg italic text-brand-orange sm:text-xl">
          {d.hero.subtitle}
        </p>

        {/* search card */}
        <form
          action="/jobs"
          method="GET"
          className="mt-8 max-w-2xl rounded-xl bg-white p-2 shadow-xl sm:flex sm:items-center sm:gap-2"
        >
          <div className="grid gap-2 sm:flex-1 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
            <input
              name="q"
              placeholder={d.hero.phKeyword}
              className="h-12 rounded-lg border border-border px-3 text-sm text-foreground outline-none placeholder:text-foreground/45 focus:border-brand-orange sm:border-0 sm:rounded-none"
            />
            <input
              name="ort"
              placeholder={d.hero.phOrt}
              className="h-12 rounded-lg border border-border px-3 text-sm text-foreground outline-none placeholder:text-foreground/45 focus:border-brand-orange sm:border-0 sm:rounded-none"
            />
            <select
              name="radius"
              defaultValue="25"
              aria-label={d.hero.radius}
              className="h-12 rounded-lg border border-border px-3 text-sm text-foreground/70 outline-none focus:border-brand-orange sm:border-0 sm:rounded-none"
            >
              <option value="5">+ 5 km</option>
              <option value="10">+ 10 km</option>
              <option value="25">+ 25 km</option>
              <option value="50">+ 50 km</option>
              <option value="100">+ 100 km</option>
              <option value="de">{d.hero.nationwide}</option>
            </select>
          </div>
          <Button type="submit" className="mt-2 h-12 w-full sm:mt-0 sm:w-auto sm:px-7">
            {d.hero.submit}
          </Button>
        </form>

        {/* quick chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {HERO_CHIPS.map((chip) => (
            <Link
              key={chip.label}
              href={`/jobs?kategorie=${encodeURIComponent(chip.category)}`}
              className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow transition-colors hover:bg-brand-orange hover:text-white"
            >
              {chip.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

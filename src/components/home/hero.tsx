import Image from "next/image";
import Link from "next/link";
import { Briefcase, ChevronDown, MapPin, Search } from "lucide-react";
import { HERO_CHIPS, RADIUS_OPTIONS } from "@/lib/demo-data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy">
      {/* hero photo, blended into navy via masks */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-[52%] sm:w-[46%] lg:w-[42%]"
      >
        <Image
          src="/assets/hero-woman.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 42vw, 52vw"
          className="object-cover object-top [mask-image:linear-gradient(to_right,transparent,black_35%)]"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy to-transparent" />
      </div>

      <div className="container relative z-10 pb-14 pt-8 sm:pt-12">
        <h1 className="max-w-[16ch] font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:max-w-none lg:text-5xl">
          Du wählst deinen
          <br />
          Erfolg.
        </h1>
        <p className="mt-2 font-display text-lg font-semibold italic text-brand-orange sm:text-xl">
          Treffen statt suchen.
        </p>

        {/* search card */}
        <form
          action="/jobs"
          className="relative z-10 mt-6 w-[62%] min-w-[270px] max-w-sm rounded-2xl bg-white p-3 shadow-xl sm:p-4 lg:w-full lg:max-w-4xl"
        >
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
            <label className="flex flex-1 items-center gap-3 rounded-xl border border-input bg-white px-4 py-3">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <span className="sr-only">Jobtitel, Branche oder Standort</span>
              <input
                type="text"
                name="q"
                placeholder="Jobtitel, Branche oder Standort"
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </label>

            <label className="flex flex-1 items-center gap-3 rounded-xl border border-input bg-white px-4 py-3">
              <MapPin className="h-5 w-5 shrink-0 text-muted-foreground" />
              <span className="sr-only">Ort oder PLZ</span>
              <input
                type="text"
                name="ort"
                placeholder="Ort oder PLZ"
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </label>

            <label className="flex flex-1 items-center gap-3 rounded-xl border border-input bg-white px-4 py-3">
              <Briefcase className="h-5 w-5 shrink-0 text-muted-foreground" />
              <span className="sr-only">Umkreis</span>
              <select
                name="radius"
                defaultValue="25"
                className="w-full cursor-pointer appearance-none bg-transparent text-sm text-foreground outline-none"
              >
                {RADIUS_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.value === "de" ? o.label : `Umkreis: ${o.label}`}
                  </option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </label>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              <Search className="h-4 w-4" />
              Jobs finden
            </button>
          </div>
        </form>

        {/* quick category chips on the navy area */}
        <div className="relative z-10 mt-6 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mt-8">
          {HERO_CHIPS.map((chip) => (
            <Link
              key={chip.label}
              href={`/jobs?kategorie=${encodeURIComponent(chip.category)}`}
              className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-semibold text-navy shadow transition-colors hover:bg-muted"
            >
              {chip.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

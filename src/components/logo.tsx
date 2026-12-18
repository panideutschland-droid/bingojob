import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** dark = for light backgrounds (Bin navy), light = for navy backgrounds (Bin white) */
  variant?: "dark" | "light";
  className?: string;
}

export function Logo({ variant = "dark", className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="BinGoJob – Startseite"
      className={cn("flex items-center gap-2", className)}
    >
      <Image
        src="/assets/logo-icon.png"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 rounded-full sm:h-10 sm:w-10"
        priority
      />
      <span className="leading-none">
        <span className="block text-xl font-extrabold tracking-tight sm:text-2xl">
          <span className={variant === "light" ? "text-white" : "text-navy"}>
            Bin
          </span>
          <span className="text-brand-orange">Go</span>
        </span>
        <span
          className={cn(
            "block text-[0.6rem] font-bold tracking-[0.32em] sm:text-[0.65rem]",
            variant === "light" ? "text-white/90" : "text-navy"
          )}
        >
          — JOB —
        </span>
      </span>
    </Link>
  );
}

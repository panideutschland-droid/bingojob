export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-navy px-6 text-center">
      <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
        Bin<span className="text-brand-orange">Go</span>
        <span className="ml-3 align-middle text-sm font-semibold tracking-[0.3em] text-white/80">
          JOB
        </span>
      </h1>
      <p className="mt-4 text-xl font-semibold text-white">
        Du wählst deinen Erfolg.
      </p>
      <p className="mt-1 text-lg font-medium text-brand-orange">
        Treffen statt suchen.
      </p>
      <p className="mt-8 max-w-md text-sm text-white/60">
        Phase 1 – Projektsetup abgeschlossen. Das finale Design folgt in Phase 2.
      </p>
    </main>
  );
}

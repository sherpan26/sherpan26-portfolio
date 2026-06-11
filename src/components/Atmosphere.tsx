/**
 * Fixed, full-viewport ambient layer that sits behind every section.
 * Soft sage glows + a whisper of film grain tie the page surface to the
 * misty hero photo so sections feel like one continuous environment.
 * Pure CSS — no scroll listeners, no repaints.
 */
export default function Atmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {/* Ambient glows — barely-there in light mode, deeper in dark */}
      <div className="absolute left-[-12%] top-[22%] h-[34rem] w-[34rem] rounded-full bg-forest-400/[0.07] blur-3xl dark:bg-forest-500/[0.06]" />
      <div className="absolute right-[-10%] top-[55%] h-[30rem] w-[30rem] rounded-full bg-moss-400/[0.06] blur-3xl dark:bg-forest-400/[0.05]" />
      <div className="absolute bottom-[-8%] left-[30%] h-[26rem] w-[26rem] rounded-full bg-sand-300/[0.05] blur-3xl dark:bg-moss-500/[0.04]" />

      {/* Filmic grain unifies photo and UI surfaces */}
      <div className="film-grain absolute inset-0 opacity-[0.025] dark:opacity-[0.04]" />
    </div>
  );
}

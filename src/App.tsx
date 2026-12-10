import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarHeart, ChevronDown, Hand, MapPin } from "lucide-react";
import Petals, { BAND_PETAL_COLORS } from "@/components/Petals";
import Rings from "@/components/Rings";
import { useMusic } from "@/hooks/useMusic";
import { strings, type Lang } from "@/i18n";

const HERO_PHOTO = "/Gemini_Generated_Image_j54erj54erj54erj (1).jpeg";
const VENUE_PHOTO =
  "https://images.pexels.com/photos/36028895/pexels-photo-36028895.jpeg?auto=compress&cs=tinysrgb&w=940";
const MAPS_URL = "https://maps.app.goo.gl/dAXtD5aNcdNQkcS16?g_st=atm";

type Phase = "closed" | "opening" | "open";

export default function App() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [lang, setLang] = useState<Lang>("uz");
  const { playing, start, toggle } = useMusic();
  const touchStartY = useRef<number | null>(null);
  const openedRef = useRef(false);

  const t = strings[lang];

  const openEnvelope = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    start();
    setPhase("opening");
    window.setTimeout(() => setPhase("open"), 1500);
  }, [start]);

  useEffect(() => {
    if (phase !== "closed") return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY.current = e.touches[0].clientY;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      const startY = touchStartY.current;
      touchStartY.current = null;
      if (startY !== null && e.changedTouches.length > 0) {
        if (startY - e.changedTouches[0].clientY > 45) {
          openEnvelope();
        }
      }
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [phase, openEnvelope]);

  useEffect(() => {
    document.body.style.overflow = phase === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  if (phase !== "open") {
    return (
      <div
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F8ECE7] px-6 text-center"
        onClick={openEnvelope}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") openEnvelope();
        }}
        aria-label={t.openHint}
      >
        <Petals count={10} />
        <p className="font-serif2 text-[13px] font-medium tracking-[0.45em] text-[#541920]/70">
          15 . 12
        </p>
        <h1 className="font-script mt-4 text-5xl leading-tight text-[#541920] sm:text-6xl">
          Xurshid <span className="text-[#C59B5F]">&amp;</span> Umida
        </h1>

        <div className="envelope-scene mt-12">
          <div className={"envelope" + (phase === "opening" ? " open" : "")}>
            <div className="env-back" />
            <div className="env-letter">
              <div className="flex h-full items-center justify-center">
                <span className="font-script text-2xl text-[#541920]/60">
                  X&amp;U
                </span>
              </div>
            </div>
            <div className="env-front" />
            <div className="env-flap" />
            <div className="env-seal">X&amp;U</div>
          </div>
        </div>

        <div
          className={
            "mt-12 flex flex-col items-center gap-2 transition-opacity duration-500 " +
            (phase === "opening" ? "opacity-0" : "opacity-100")
          }
        >
          <Hand
            className="hint-bounce h-5 w-5 text-[#541920]/70"
            strokeWidth={1.6}
          />
          <p className="font-serif2 text-sm italic text-[#541920]/80">
            {t.openHint}
          </p>
        </div>
      </div>
    );
  }

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="relative min-h-screen bg-[#FAF3EC] pb-10">
      <Petals count={16} />

      {/* Top controls, revealed after opening */}
      <div className="animate-fade-in fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause music" : "Play music"}
          className="flex h-11 w-11 items-center justify-center gap-[3px] rounded-full border border-[#C59B5F]/60 bg-white shadow-md shadow-[#541920]/10 backdrop-blur transition hover:scale-105 active:scale-95"
        >
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={"eq-bar" + (playing ? "" : " paused")}
              style={{ animationDelay: i * 0.15 + "s" }}
            />
          ))}
        </button>

        <div className="flex items-center overflow-hidden rounded-full border border-[#C59B5F]/50 bg-white px-1 shadow-md shadow-[#541920]/10 backdrop-blur">
          {(["uz", "ru"] as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              className={
                "rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-widest transition-colors " +
                (lang === l
                  ? "bg-[#541920] text-[#F8ECE7]"
                  : "bg-transparent text-[#541920]/60 hover:text-[#541920]")
              }
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* A) Hero card */}
      <section className="animate-fade-in mx-auto flex w-full max-w-md flex-col items-center px-6 pt-20 text-center">
        <div className="w-64 overflow-hidden rounded-t-[999px] rounded-b-2xl border-2 border-[#C59B5F]/70 bg-[#FFFDFB] p-2 shadow-lg shadow-[#541920]/10">
          <img
            src={HERO_PHOTO}
            alt="Xurshid & Umida"
            className="h-80 w-full rounded-t-[999px] rounded-b-xl object-cover"
            loading="eager"
          />
        </div>
        <h1 className="font-script mt-5 text-5xl leading-tight text-[#541920]">
          Xurshid <span className="text-[#C59B5F]">&amp;</span> Umida
        </h1>
        <p className="mt-3 text-xs font-medium tracking-[0.3em] text-[#541920]/75">
          {t.heroCaption}
        </p>
        <div className="mt-8 flex flex-col items-center gap-1 text-[#541920]/70">
          <span className="text-[11px] font-semibold tracking-[0.35em]">
            {t.scrollHint}
          </span>
          <ChevronDown className="hint-bounce h-4 w-4" strokeWidth={2} />
        </div>
      </section>

      {/* B) Invitation letter card */}
      <section className="relative mx-auto mt-12 w-full max-w-md px-5">
        <div className="rounded-t-[999px] rounded-b-3xl bg-white px-7 pt-16 pb-10 text-center shadow-[0_18px_40px_-18px_rgba(84,25,32,0.25)]">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C59B5F]" />
            <span className="text-xs font-semibold tracking-[0.35em] text-[#C59B5F]">
              X&amp;U
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C59B5F]" />
          </div>
          <h2 className="font-serif2 mt-5 text-2xl font-semibold text-[#541920]">
            {t.letterHeading}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#541920]/80">
            {t.letterP1}
          </p>
          <p className="font-serif2 mt-5 text-lg italic leading-snug text-[#541920]">
            {t.letterHighlight}
          </p>
        </div>
      </section>

      {/* C) Calendar card */}
      <section className="mx-auto mt-10 w-full max-w-md px-5">
        <div className="rounded-3xl border border-[#C59B5F]/50 bg-[#FFFDFB] px-6 py-8 text-center shadow-md shadow-[#541920]/5">
          <p className="font-script text-3xl text-[#C59B5F]">X&amp;U</p>
          <h2 className="font-script mt-2 text-4xl text-[#541920]">{t.month}</h2>

          <div className="mt-6 grid grid-cols-7 gap-x-1 gap-y-5">
            {t.weekdays.map((w) => (
              <span
                key={w}
                className="text-[10px] font-semibold tracking-wider text-[#541920]/50"
              >
                {w}
              </span>
            ))}
            {days.map((d) =>
              d === 15 ? (
                <span key={d} className="relative flex justify-center">
                  <span className="badge-float pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                    <span className="relative block rounded-full bg-[#B96A6F] px-2 py-0.5 text-[9.5px] font-semibold whitespace-nowrap text-white shadow-md shadow-[#541920]/25">
                      <CalendarHeart
                        className="mr-1 inline h-3 w-3 align-[-2px]"
                        strokeWidth={1.8}
                      />
                      {t.dateBadge}
                      <span className="absolute top-full left-1/2 h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[6px] border-x-transparent border-t-[#B96A6F]" />
                    </span>
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#541920] text-sm font-semibold text-[#F8ECE7] shadow-md shadow-[#541920]/30">
                    {d}
                  </span>
                </span>
              ) : (
                <span
                  key={d}
                  className="flex h-9 items-center justify-center text-sm text-[#541920]/70"
                >
                  {d}
                </span>
              ),
            )}
          </div>

          <span className="mt-5 inline-block rounded-full border border-[#C59B5F]/60 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#541920]">
            {t.dateBadge}
          </span>
        </div>
      </section>

      {/* D) Venue card */}
      <section className="mx-auto mt-10 w-full max-w-md px-5">
        <div className="rounded-3xl border border-[#C59B5F]/50 bg-[#FFFDFB] px-6 py-8 text-center shadow-md shadow-[#541920]/5">
          <div className="mx-auto w-56 overflow-hidden rounded-t-[999px] rounded-b-2xl border-2 border-[#C59B5F]/70 p-1.5">
            <img
              src={VENUE_PHOTO}
              alt={t.venueHeading}
              className="h-56 w-full rounded-t-[999px] rounded-b-xl object-cover"
              loading="lazy"
            />
          </div>
          <h2 className="font-serif2 mt-5 text-2xl font-semibold text-[#541920]">
            {t.venueHeading}
          </h2>
          <p className="mt-3 flex items-start justify-center gap-1.5 text-sm leading-relaxed text-[#541920]/80">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]"
              strokeWidth={1.8}
            />
            <span>{t.venueAddress}</span>
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-[#541920] px-7 py-3 text-xs font-semibold tracking-widest text-[#F8ECE7] shadow-md shadow-[#541920]/25 transition hover:bg-[#4A151B] hover:shadow-lg active:scale-95"
          >
            {t.venueButton}
          </a>
        </div>
      </section>

      {/* E) Deep burgundy band */}
      <section className="relative mt-12 overflow-hidden bg-[#541920] px-6 py-14 text-center">
        <Petals count={12} colors={BAND_PETAL_COLORS} />
        <div className="relative flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C59B5F]" />
          <span className="text-xs font-semibold tracking-[0.4em] text-[#C59B5F]">
            X&amp;U
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C59B5F]" />
        </div>
        <p className="font-serif2 relative mt-5 text-lg italic text-[#C59B5F]">
          {t.bandDream}
        </p>
        <p className="font-serif2 relative mx-auto mt-5 max-w-md text-xl italic leading-relaxed text-[#F8ECE7]">
          {t.bandInvite}
        </p>
        <div className="relative mt-8 flex justify-center">
          <Rings size={150} />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 pt-10 text-center">
        <p className="font-script text-4xl text-[#541920]">
          Xurshid <span className="text-[#C59B5F]">&amp;</span> Umida
        </p>
        <p className="mt-3 text-[11px] font-semibold tracking-[0.3em] text-[#541920]/70">
          {t.footerCaption}
        </p>
      </footer>
    </div>
  );
}
import { useEffect, useState, type CSSProperties } from "react";

import { introCtas, introMedia, introStats } from "~/data/moaDeck";

type CinematicIntroProps = {
  replaySignal: number;
  onSkip: () => void;
};

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setReducedMotion(query.matches);

    handleChange();
    query.addEventListener("change", handleChange);

    return () => query.removeEventListener("change", handleChange);
  }, []);

  return reducedMotion;
}

export function CinematicIntro({ replaySignal, onSkip }: CinematicIntroProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [beat, setBeat] = useState(0);
  const [videoState, setVideoState] = useState<"loading" | "ready" | "failed">(
    "loading",
  );

  useEffect(() => {
    if (reducedMotion) {
      setBeat(3);
      return;
    }

    setBeat(0);

    const timers = [
      window.setTimeout(() => setBeat(1), 420),
      window.setTimeout(() => setBeat(2), 1600),
      window.setTimeout(() => setBeat(3), 3300),
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [replaySignal, reducedMotion]);

  const shouldShowVideo = !reducedMotion && videoState !== "failed";

  return (
    <section
      id="intro"
      className={`cinematic-intro ${videoState === "ready" ? "has-video" : ""}`}
      aria-labelledby="intro-title"
    >
      <div className="cinematic-media" aria-hidden="true">
        <img
          className="cinematic-poster"
          src={introMedia.poster}
          alt=""
          fetchPriority="high"
        />
        {shouldShowVideo ? (
          <video
            className="cinematic-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={introMedia.poster}
            onCanPlay={() => setVideoState("ready")}
            onError={() => setVideoState("failed")}
          >
            <source src={introMedia.video} type="video/mp4" />
          </video>
        ) : null}
        <div className="cinematic-scrim" />
        <div className="cinematic-scanline" />
      </div>

      <button className="intro-skip" type="button" onClick={onSkip}>
        Skip intro
      </button>

      <div className="intro-content">
        <p className={`intro-kicker ${beat >= 1 ? "is-visible" : ""}`}>
          Mall of America sales platform
        </p>
        <h1 id="intro-title" className={beat >= 1 ? "is-visible" : ""}>
          Mall of America is not a mall.
          <span>It is a market, a stage, and a destination.</span>
        </h1>
        <p className={`intro-copy ${beat >= 2 ? "is-visible" : ""}`}>
          A browser-based sales deck for tenants, sponsors, and event partners
          who need to feel the scale before they read the pitch.
        </p>

        <ul className={`intro-stats ${beat >= 2 ? "is-visible" : ""}`}>
          {introStats.map((stat, index) => (
            <li
              key={stat.label}
              style={{ "--stat-delay": `${index * 110}ms` } as CSSProperties}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>

        <div className={`intro-actions ${beat >= 3 ? "is-visible" : ""}`}>
          {introCtas.map((cta) => (
            <a key={cta.intent} href={cta.href} className={`cta cta-${cta.intent}`}>
              {cta.label}
            </a>
          ))}
        </div>
      </div>

      {videoState === "loading" && !reducedMotion ? (
        <div className="intro-buffer" aria-hidden="true">
          <span />
        </div>
      ) : null}

      <div className="sr-only" aria-live="polite">
        {videoState === "loading" && !reducedMotion ? "Loading cinematic motion" : null}
        {videoState === "failed" || reducedMotion ? "Static cinematic mode" : null}
      </div>
    </section>
  );
}

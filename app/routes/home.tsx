import { useRef, useState } from "react";
import { useLoaderData } from "react-router";

import type { Route } from "./+types/home";
import { CinematicIntro } from "~/components/CinematicIntro";
import { MallMap } from "~/components/MallMap";
import { TurfBooking } from "~/components/TurfBooking";
import {
  canRequestBrochure,
  deckSections,
  getMallUnitById,
  partnerPaths,
  type RouteActionResponse,
  sourceLinks,
} from "~/data/moaDeck";
import { sendBrochureEmail } from "~/services/brochure.server";
import {
  createTurfBooking,
  getTurfBookingSnapshot,
  getTurfSlot,
  isDateInTurfWindow,
  isTurfSlotBooked,
} from "~/services/turfBooking.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Mall of America | Interactive Sales Deck" },
    {
      name: "description",
      content:
        "A cinematic, interactive sales deck for Mall of America leasing, sponsorship, and event opportunities.",
    },
  ];
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function loader() {
  return {
    turfBooking: getTurfBookingSnapshot(),
  };
}

export async function action({
  request,
}: Route.ActionArgs): Promise<RouteActionResponse> {
  const formData = await request.formData();
  const intent = String(formData.get("intent") ?? "");

  if (intent === "turf-booking") {
    const date = String(formData.get("date") ?? "");
    const slotId = String(formData.get("slotId") ?? "");
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const organization =
      String(formData.get("organization") ?? "").trim() || "Independent booking";
    const snapshot = getTurfBookingSnapshot();

    if (!name) {
      return {
        intent: "turf-booking",
        ok: false,
        message: "Enter your name to book the turf.",
        snapshot,
      };
    }

    if (!emailPattern.test(email)) {
      return {
        intent: "turf-booking",
        ok: false,
        message: "Enter a valid email address for the turf booking.",
        snapshot,
      };
    }

    if (!isDateInTurfWindow(date)) {
      return {
        intent: "turf-booking",
        ok: false,
        message: "Choose a date within the next two weeks.",
        snapshot,
      };
    }

    if (!getTurfSlot(slotId)) {
      return {
        intent: "turf-booking",
        ok: false,
        message: "Choose a valid turf time slot.",
        snapshot,
      };
    }

    if (isTurfSlotBooked(date, slotId)) {
      return {
        intent: "turf-booking",
        ok: false,
        message: "That turf slot is already booked. Pick another time.",
        snapshot,
      };
    }

    const booking = createTurfBooking({
      date,
      slotId,
      name,
      email,
      organization,
    });

    return {
      intent: "turf-booking",
      ok: true,
      message: "Turf slot booked. Your reservation now appears in booked slots.",
      booking,
      snapshot: getTurfBookingSnapshot(),
    };
  }

  if (intent !== "brochure-request") {
    return {
      intent: "brochure-request",
      ok: false,
      message: "This request could not be handled.",
    };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const unitId = String(formData.get("unitId") ?? "");
  const unit = getMallUnitById(unitId);

  if (!emailPattern.test(email)) {
    return {
      intent: "brochure-request",
      ok: false,
      message: "Enter a valid business email address.",
    };
  }

  if (!unit || !canRequestBrochure(unit)) {
    return {
      intent: "brochure-request",
      ok: false,
      message: "Select an available block or concept space before requesting brochures.",
    };
  }

  const deckUrl = process.env.APP_BASE_URL || new URL(request.url).origin;

  try {
    const result = await sendBrochureEmail({ email, unit, deckUrl });

    return {
      intent: "brochure-request",
      ok: true,
      mode: result.mode,
      message:
        result.mode === "sent"
          ? "Brochures sent. Check your email for the selected block details."
          : "Demo captured. Add Render email env vars to send this brochure automatically.",
    };
  } catch (error) {
    console.error(error);

    return {
      intent: "brochure-request",
      ok: false,
      message:
        "We could not send the brochure email right now. Please try again or contact leasing directly.",
    };
  }
}

const navItems = [
  { label: "Why MOA", href: "#why" },
  { label: "Map", href: "#map" },
  { label: "Turf", href: "#turf-booking" },
  { label: "Leasing", href: "#leasing" },
  { label: "Luxury", href: "#luxury" },
  { label: "Dining", href: "#dining" },
  { label: "Attractions", href: "#attractions" },
  { label: "Events", href: "#events" },
];

const activationFormats = [
  "Rotunda launch moment",
  "Family attraction takeover",
  "Retail-to-event pop-up",
  "Creator + press preview",
  "Seasonal sponsorship platform",
];

export default function Home() {
  const { turfBooking } = useLoaderData<typeof loader>();
  const deckRef = useRef<HTMLElement | null>(null);
  const [replaySignal, setReplaySignal] = useState(0);
  const [presenterMode, setPresenterMode] = useState(false);
  const [moduleOpen, setModuleOpen] = useState(false);

  const skipIntro = () => {
    deckRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const replayIntro = () => {
    setReplaySignal((signal) => signal + 1);
    document.getElementById("intro")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className={`deck-shell ${presenterMode ? "is-presenter" : ""}`}>
      <CinematicIntro replaySignal={replaySignal} onSkip={skipIntro} />

      <nav className="deck-nav" aria-label="Deck navigation">
        <a className="nav-mark" href="#intro" aria-label="Back to cinematic intro">
          MOA
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button type="button" onClick={replayIntro}>
            Replay intro
          </button>
          <button
            type="button"
            aria-pressed={presenterMode}
            onClick={() => setPresenterMode((enabled) => !enabled)}
          >
            Presenter
          </button>
        </div>
      </nav>

      <main id="deck" ref={deckRef} className="deck-main">
        <section className="deck-opening" aria-labelledby="deck-opening-title">
          <div>
            <p className="section-eyebrow">Interactive sales deck</p>
            <h2 id="deck-opening-title">
              Three buyer journeys. One destination platform.
            </h2>
          </div>
          <div className="journey-grid">
            {partnerPaths.map((path) => (
              <article className="journey-card" key={path.audience}>
                <p>{path.audience}</p>
                <h3>{path.pitch}</h3>
                <span>{path.proof}</span>
              </article>
            ))}
          </div>
        </section>

        <MallMap />

        <TurfBooking snapshot={turfBooking} />

        {deckSections.map((section) => (
          <section
            className={`story-section story-${section.id}`}
            id={section.id}
            key={section.id}
            aria-labelledby={`${section.id}-title`}
          >
            <div className="story-copy">
              <p className="section-eyebrow">{section.eyebrow}</p>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <p>{section.narrative}</p>
              <strong>{section.action}</strong>
            </div>

            <div className="proof-panel" aria-label={`${section.eyebrow} proof points`}>
              {section.proof.map((proof) => (
                <div className="proof-item" key={`${section.id}-${proof.label}`}>
                  <span>{proof.value}</span>
                  <p>{proof.label}</p>
                </div>
              ))}
            </div>

            {section.id === "events" ? (
              <div className="module-callout" id="sponsorship">
                <div>
                  <p className="section-eyebrow">Expandable module</p>
                  <h3>Events + partnerships workspace</h3>
                  <p>
                    Package event hosting, brand activation, sponsorship inventory,
                    and retail conversion into one tailored conversation.
                  </p>
                </div>
                <button type="button" onClick={() => setModuleOpen((open) => !open)}>
                  {moduleOpen ? "Close module" : "Open module"}
                </button>
              </div>
            ) : null}
          </section>
        ))}

        {moduleOpen ? (
          <section
            className="event-module"
            aria-labelledby="event-module-title"
            id="event-module"
          >
            <div className="module-header">
              <p className="section-eyebrow">Working subsection</p>
              <h2 id="event-module-title">Build the pitch around the moment.</h2>
              <button type="button" onClick={() => setModuleOpen(false)}>
                Close
              </button>
            </div>

            <div className="activation-grid">
              {activationFormats.map((format) => (
                <article key={format}>
                  <span>{format}</span>
                  <p>
                    Tie the live moment to signage, creator content, tenant offers,
                    and post-event follow-up.
                  </p>
                </article>
              ))}
            </div>

            <div className="booking-strip">
              <div>
                <p className="section-eyebrow">Next action</p>
                <h3>Move from interest to a scoped activation brief.</h3>
              </div>
              <a href="mailto:partnerships@moa.net?subject=Mall%20of%20America%20activation%20opportunity">
                Start partnership conversation
              </a>
            </div>
          </section>
        ) : null}

        <section className="source-section" aria-labelledby="sources-title">
          <div>
            <p className="section-eyebrow">Source discipline</p>
            <h2 id="sources-title">Built for polish, documented for review.</h2>
            <p>
              Facts and content direction are grounded in public Mall of America
              pages. The cinematic poster is clearly documented as AI-generated
              fallback art.
            </p>
          </div>
          <ul>
            {sourceLinks.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

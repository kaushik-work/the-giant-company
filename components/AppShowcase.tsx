import Link from "next/link";

export const trripahScreens = [
  { src: "/apps/trripah-onboarding-discover.jpg", label: "Discover", alt: "Trripah app onboarding screen: places you'll fall for" },
  { src: "/apps/trripah-onboarding-ai-planner.jpg", label: "AI planner", alt: "Trripah app onboarding screen: trip planned in minutes with Moonlight AI" },
  { src: "/apps/trripah-onboarding-sign-in.jpg", label: "Go together", alt: "Trripah app sign-in screen with phone login and guest mode" },
  { src: "/apps/trripah-home.jpg", label: "Home", alt: "Trripah app home screen with destination carousel in airplane-window cards" },
  { src: "/apps/trripah-destination.jpg", label: "Destination", alt: "Trripah app destination detail for Greece with best time, flight, budget and visa" },
  { src: "/apps/trripah-top-picks.jpg", label: "Top picks", alt: "Trripah app top picks card stack for Thailand" },
  { src: "/apps/trripah-where-to.jpg", label: "Where to?", alt: "Trripah app destination picker" },
];

const tints = ["var(--sky)", "var(--pink)", "var(--lime)", "var(--sun)"];

export function Phone({ src, alt, label, tint, priority }: { src: string; alt: string; label?: string; tint?: string; priority?: boolean }) {
  return (
    <figure className="phone-fig" style={tint ? ({ "--tint": tint } as React.CSSProperties) : undefined}>
      <div className="phone">
        <span className="phone-notch" aria-hidden="true" />
        <img src={src} alt={alt} width={560} height={996} loading={priority ? "eager" : "lazy"} />
      </div>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}

/** Horizontal scroll gallery of every app screen. */
export function PhoneStrip({ screens = trripahScreens }: { screens?: typeof trripahScreens }) {
  return (
    <div className="phone-strip" tabIndex={0} aria-label="App screenshots, scroll sideways">
      {screens.map((s, i) => <Phone key={s.src} {...s} tint={tints[i % tints.length]} />)}
    </div>
  );
}

/** Homepage promo block for mobile app development. */
export default function AppShowcase() {
  const hero = [trripahScreens[3], trripahScreens[4], trripahScreens[1]];
  return (
    <section id="apps" className="hx-sec app-sec">
      <div className="container app-grid">
        <div className="app-copy">
          <span className="hx-sticker sky">Mobile app development</span>
          <h2 className="hx-h2" data-reveal>Apps people <mark>actually</mark> open.</h2>
          <p className="hx-sub">
            We design and build Flutter apps for Android and iOS, with one codebase, smooth animation and live data from your CRM,
            AI and payments. Trripah, our travel app, is on real devices today.
          </p>
          <ul className="app-points">
            <li><b>Android + iOS</b> from a single Flutter codebase</li>
            <li><b>Live data</b> wired to your CRM, WhatsApp and payments</li>
            <li><b>AI built in</b>, like the Moonlight trip-planner chat</li>
            <li><b>Launch-ready</b>: Play Store and App Store submission handled</li>
          </ul>
          <div className="hx-cta">
            <Link href="/contact" className="hx-btn red">Build my app</Link>
            <Link href="/projects/trripah-mobile-app" className="hx-btn ghost">See the Trripah app ↗</Link>
          </div>
        </div>
        <div className="app-stage" aria-label="Trripah app screens">
          <span className="app-blob" aria-hidden="true" />
          {hero.map((s, i) => (
            <div key={s.src} className={`app-phone p${i}`}><Phone src={s.src} alt={s.alt} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Split project banner: brand block on the left, two overlapping screens on the right. */
export function AppBanner() {
  return (
    <div className="app-banner">
      <div className="ab-left">
        <img className="ab-icon" src="/logos/trripah-app.png" alt="Trripah app icon" width={96} height={96} />
        <b className="ab-name">Trripah</b>
        <span className="ab-tag">India&apos;s travel companion app</span>
        <ul className="ab-chips" aria-label="Platforms and tech">
          <li>Android</li><li>iOS</li><li>Flutter</li><li>Live data</li>
        </ul>
      </div>
      <div className="ab-right" aria-hidden="true">
        <div className="ab-phone abA"><Phone src={trripahScreens[4].src} alt="" priority /></div>
        <div className="ab-phone abB"><Phone src={trripahScreens[3].src} alt="" priority /></div>
      </div>
    </div>
  );
}

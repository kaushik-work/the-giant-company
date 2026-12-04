import Link from "next/link";

const items = [
  { href: "/services/mobile-app-development", tag: "Mobile app development", title: "Flutter apps for Android & iOS", text: "One codebase, live data from your CRM, payments and AI. See it in our own Trripah app.", cta: "Explore app development", icon: "📱", cls: "blue", img: "/apps/trripah-home.jpg" },
  { href: "/services/whatsapp-chatbot-development", tag: "Chatbot & WhatsApp bots", title: "AI bots that capture leads 24×7", text: "Website and WhatsApp chatbots on Claude with guardrails, human hand-off and CRM sync.", cta: "Explore bot development", icon: "🤖", cls: "green", img: "" },
];

/** Two big featured cards, used at the top of the services page. */
export default function FeaturedOfferings() {
  return (
    <div className="feat-grid">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={`feat-card ${it.cls}`}>
          <div>
            <span className="feat-tag">{it.icon} {it.tag}</span>
            <h2>{it.title}</h2>
            <p>{it.text}</p>
            <span className="feat-cta">{it.cta} ↗</span>
          </div>
          {it.img && <img src={it.img} alt="" loading="lazy" className="feat-img" />}
        </Link>
      ))}
    </div>
  );
}

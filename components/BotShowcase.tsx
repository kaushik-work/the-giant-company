import Link from "next/link";

const chat: { from: "bot" | "me"; text: string }[] = [
  { from: "me", text: "Hi, do you have a 5-day Goa trip for 4 people?" },
  { from: "bot", text: "Yes! 5N/6D Goa for 4. Beach stay or North Goa nightlife? 🌴" },
  { from: "me", text: "Beach stay, in December" },
  { from: "bot", text: "Lovely. Can I get your name and email so our team sends the quote?" },
  { from: "bot", text: "✓ Lead saved to CRM and assigned to Priya" },
];

/** Homepage promo block for chatbot / WhatsApp bot development. */
export default function BotShowcase() {
  return (
    <section id="bots" className="hx-sec bot-sec">
      <div className="container app-grid bot-grid">
        <div className="bot-stage" aria-label="Example WhatsApp chatbot conversation">
          <span className="bot-blob" aria-hidden="true" />
          <div className="bot-phone">
            <div className="bot-top"><i aria-hidden="true">🤖</i><div><b>Your Business Bot</b><small>online · replies in seconds</small></div></div>
            <div className="bot-body">
              {chat.map((m, i) => <p key={i} className={`bot-msg ${m.from}${i === chat.length - 1 ? " saved" : ""}`}>{m.text}</p>)}
            </div>
          </div>
          <span className="bot-badge b1" aria-hidden="true">24 × 7</span>
          <span className="bot-badge b2" aria-hidden="true">Lead → CRM</span>
        </div>
        <div className="app-copy">
          <span className="hx-sticker pink">Chatbot &amp; WhatsApp bot development</span>
          <h2 className="hx-h2" data-reveal>Bots that <mark>sell</mark> while you sleep.</h2>
          <p className="hx-sub">
            AI chatbots for your website and WhatsApp that answer customers, qualify enquiries and drop every lead into your CRM,
            with guardrails so they never say the wrong thing. Our Moonlight trip planner is live and doing exactly this.
          </p>
          <ul className="app-points">
            <li><b>Official WhatsApp Business API</b> and website chat, one brain</li>
            <li><b>Built on Claude</b> with your knowledge, tone and rules</li>
            <li><b>Lead capture</b> straight into a CRM with an owner assigned</li>
            <li><b>Human hand-off</b> one tap away when it matters</li>
          </ul>
          <div className="hx-cta">
            <Link href="/contact" className="hx-btn red">Build my bot</Link>
            <Link href="/services/whatsapp-chatbot-development" className="hx-btn ghost">WhatsApp bots ↗</Link>
            <Link href="/moonlight" className="hx-btn ghost">See Moonlight ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

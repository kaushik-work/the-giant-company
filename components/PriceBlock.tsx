import Link from "next/link";
import { inr, priceNote, type Price } from "@/lib/pricing";

export default function PriceBlock({ items, heading = "Starting prices" }: { items: Price[]; heading?: string }) {
  if (!items.length) return null;
  return (
    <section className="section" id="pricing">
      <div className="container head-center">
        <h2>{heading}</h2>
        <p className="section-sub">{priceNote}</p>
        <div className="price-grid">
          {items.map((p) => (
            <article className="price-card" key={p.id}>
              <h3>{p.name}</h3>
              <p className="price-from">From <b>{inr(p.from)}</b></p>
              <ul className="checklist">{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="price-ex"><strong>Not included:</strong> {p.excludes.join(", ")}.</p>
            </article>
          ))}
        </div>
        <p className="mt"><Link className="link-arrow" href="/pricing">All prices and what changes them</Link></p>
      </div>
    </section>
  );
}

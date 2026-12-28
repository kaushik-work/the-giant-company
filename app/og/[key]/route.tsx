import { ImageResponse } from "next/og";
import { COVER } from "@/lib/cover";
import { ogPages } from "@/lib/og-pages";
import { ogKey } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return ogPages().map((p) => ({ key: ogKey(p.path) }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const page = ogPages().find((p) => ogKey(p.path) === key);
  if (!page) return new Response("Not found", { status: 404 });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, borderBottom: "28px solid #ff3131", fontFamily: "sans-serif", color: "#0e0e12" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, fontWeight: 900 }}>
          <div style={{ display: "flex" }}><span>THE&nbsp;</span><span style={{ color: "#ff3131" }}>GAINT</span><span>&nbsp;COMPANY</span></div>
          <div style={{ display: "flex", fontSize: 26, padding: "8px 24px", border: "3px solid #0e0e12", borderRadius: 999 }}>{page.label}</div>
        </div>
        <div style={{ display: "flex", fontSize: page.title.length > 55 ? 66 : 82, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2 }}>{page.title}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#555" }}>thegaintcompany.com · Bengaluru</div>
      </div>
    ),
    COVER
  );
}

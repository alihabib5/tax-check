import { ImageResponse } from "next/og";

import { LogoMark } from "@/components/Logo";

export const alt = "TaxCheck PK — your real take-home, in plain English";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#04472b", color: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 44, fontWeight: 700 }}><LogoMark size={96} gradient={false} />TaxCheck PK</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>Your exact FBR take-home, the 75% side-hustle trap, and what you lose as a Non-Filer.</div>
        <div style={{ fontSize: 32, marginTop: 36, opacity: 0.85 }}>In 10 seconds. No login. Nothing leaves your browser.</div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

/** Square app icon for the home screen: lime tile on the brand green, with a safe margin for maskable crops. */
export function pwaIcon(size: number): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#073a26", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", width: size * 0.6, height: size * 0.6, borderRadius: size * 0.16, background: "#cdf545", alignItems: "center", justifyContent: "center", color: "#0a2316", fontSize: size * 0.32, fontWeight: 800 }}>
          Rs
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}

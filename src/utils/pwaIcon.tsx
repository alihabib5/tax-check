import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/Logo";

/** Square app icon for the home screen: the logo mark on the brand green, with a safe margin for maskable crops. */
export function pwaIcon(size: number): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#04472b", alignItems: "center", justifyContent: "center" }}>
        <LogoMark size={size * 0.62} bare />
      </div>
    ),
    { width: size, height: size },
  );
}

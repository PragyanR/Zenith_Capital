import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Zenith Capital, the investment fund of Alpha Epsilon Zeta at UC Berkeley";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const bars = [
    ["#174D91", 50],
    ["#3276C7", 25],
    ["#8FB0D9", 15],
    ["#D9C8AE", 10],
  ] as const;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#F7F4EA",
          color: "#174D91",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 34, letterSpacing: 6 }}>ZENITH CAPITAL</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05 }}>The Investment Fund of</div>
          <div style={{ fontSize: 76, lineHeight: 1.05 }}>Alpha Epsilon Zeta</div>
          <div style={{ display: "flex", gap: 6, marginTop: 48, width: 1040 }}>
            {bars.map(([c, w]) => (
              <div key={c} style={{ width: `${w}%`, height: 16, background: c, borderRadius: 4 }} />
            ))}
          </div>
          <div style={{ fontSize: 24, marginTop: 24, color: "#4F5D70", fontFamily: "sans-serif" }}>
            Long/short equity · Sector ETFs · Fixed income · Derivatives
          </div>
        </div>
      </div>
    ),
    size
  );
}

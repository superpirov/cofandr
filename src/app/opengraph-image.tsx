import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — запуск кофейни с нуля`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#f1ec8a",
          color: "#2d2d2d",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            bottom: -200,
            width: 520,
            height: 520,
            borderRadius: 999,
            backgroundColor: "#4d6080",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: "#ed711d",
            }}
          />
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 3 }}>
            {site.name.toUpperCase()}
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 20,
              letterSpacing: 3,
              color: "#4d6080",
            }}
          >
            КОФЕЙНЫЙ БИЗНЕС
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1 }}>
            КОФЕЙНЯ С НУЛЯ
          </div>
          <div
            style={{
              fontSize: 80,
              fontWeight: 700,
              lineHeight: 1,
              color: "#ed711d",
            }}
          >
            НА ОПЫТЕ 8+ ТОЧЕК
          </div>
          <div style={{ fontSize: 26, color: "#4a4a44", maxWidth: 780, marginTop: 10 }}>
            Практическая программа по запуску кофейни от владельцев действующих
            точек.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(45,45,45,0.25)",
            paddingTop: 24,
            fontSize: 19,
            letterSpacing: 1,
            color: "#4a4a44",
          }}
        >
          <span>БОЛЕЕ 7 ЛЕТ В КОФЕЙНОМ БИЗНЕСЕ</span>
          <span style={{ color: "#4d6080" }}>
            {site.tagline.toUpperCase()}
          </span>
        </div>
      </div>
    ),
    size,
  );
}

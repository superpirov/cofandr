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
          backgroundColor: "#1b1b1b",
          color: "#fefefe",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: "#ed711d",
            }}
          />
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 3,
              color: "#f1ec8a",
            }}
          >
            {site.name.toUpperCase()}
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 20,
              letterSpacing: 3,
              color: "rgba(254,254,254,0.6)",
            }}
          >
            КОФЕЙНЫЙ БИЗНЕС
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1 }}>
            КОФЕЙНЯ С НУЛЯ
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1,
              color: "#f1ec8a",
            }}
          >
            НА ОПЫТЕ 8+ ТОЧЕК
          </div>
          <div
            style={{
              fontSize: 26,
              color: "rgba(254,254,254,0.7)",
              maxWidth: 820,
              marginTop: 10,
            }}
          >
            Практическая программа по запуску кофейни от владельцев действующих
            точек.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(254,254,254,0.16)",
            paddingTop: 24,
            fontSize: 19,
            letterSpacing: 1,
            color: "rgba(254,254,254,0.6)",
          }}
        >
          <span>БОЛЕЕ 7 ЛЕТ В КОФЕЙНОМ БИЗНЕСЕ</span>
          <span style={{ color: "#ed711d" }}>{site.tagline.toUpperCase()}</span>
        </div>
      </div>
    ),
    size,
  );
}

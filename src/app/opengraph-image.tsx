import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

// Necessário para gerar a imagem no export estático.
export const dynamic = "force-static";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem exibida quando o link do site é compartilhado. */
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
          padding: 80,
          background: "linear-gradient(135deg, #07070a 0%, #13131b 55%, #1d1746 100%)",
          color: "#f3f2f8",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#a99dff" }}>
          APPS · JOGOS · WEB · ANDROID
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <div style={{ fontSize: 220, fontWeight: 700, lineHeight: 1, letterSpacing: -10 }}>
              UID
            </div>
            <div
              style={{
                width: 44,
                height: 44,
                marginLeft: 16,
                marginBottom: 30,
                borderRadius: 10,
                background: "#8b7cff",
              }}
            />
          </div>
          <div style={{ fontSize: 56, fontWeight: 600, marginTop: 8 }}>Software Development</div>
        </div>

        <div style={{ display: "flex", fontSize: 32, color: "#a4a2b6" }}>{SITE_TAGLINE}</div>
      </div>
    ),
    size,
  );
}

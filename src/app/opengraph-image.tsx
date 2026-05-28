import { ImageResponse } from "next/og";

export const alt = "RetainAI - AI CRM удержания клиентов";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 30% 10%, rgba(124,58,237,0.42), transparent 34%), linear-gradient(135deg, #020617 0%, #050816 55%, #0f172a 100%)",
          color: "white",
          display: "flex",
          fontFamily: "Arial",
          height: "100%",
          justifyContent: "center",
          padding: 72,
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(255,255,255,0.16)",
            borderRadius: 48,
            display: "flex",
            flexDirection: "column",
            gap: 28,
            padding: 56,
            width: "100%",
          }}
        >
          <div style={{ color: "#c4b5fd", fontSize: 30, letterSpacing: 4 }}>
            RETAINAI
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: -5,
              lineHeight: 0.95,
              maxWidth: 820,
            }}
          >
            Отток под контролем
          </div>
          <div
            style={{
              color: "#cbd5e1",
              fontSize: 30,
              lineHeight: 1.35,
              maxWidth: 850,
            }}
          >
            Enterprise AI CRM для прогнозирования оттока и удержания B2B
            SaaS-клиентов.
          </div>
        </div>
      </div>
    ),
    size,
  );
}

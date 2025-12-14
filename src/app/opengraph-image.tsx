import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Hats Protocol";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, #7c3aed 0%, transparent 50%), radial-gradient(circle at 75% 75%, #4c1d95 0%, transparent 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 80,
            fontWeight: 700,
            color: "white",
            marginBottom: 20,
          }}
        >
          🎩 Hats Protocol
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#a1a1aa",
          }}
        >
          Create and manage DAO roles on Base
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

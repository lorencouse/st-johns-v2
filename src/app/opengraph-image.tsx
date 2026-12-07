import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The share card for links to the site (Slack, iMessage, Facebook, X). It is
// rendered once at build time, so the font and mark files are only read then.
export const alt = "DotDasher: Sunday's sermon, Monday's blog post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [literata, markSvg] = await Promise.all([
    readFile(join(process.cwd(), "src/app/_og/literata-500.ttf")),
    readFile(join(process.cwd(), "public/icons/favicon.svg")),
  ]);
  const mark = `data:image/svg+xml;base64,${markSvg.toString("base64")}`;

  return new ImageResponse(
    (
      // The landing page's black band: white Literata on black, the red of
      // the "Ask for access" button as the one accent.
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#000000",
          color: "#ffffff",
          fontFamily: "Literata",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* The Dd mark sits on a white tile, since its navy reads as black here. */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 80,
              height: 80,
              backgroundColor: "#ffffff",
            }}
          >
            <img src={mark} width={64} height={64} alt="" />
          </div>
          <div style={{ fontSize: 44, letterSpacing: "-0.01em" }}>DotDasher</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 84,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            <span>Sunday’s sermon,</span>
            <span>Monday’s blog post</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 32, lineHeight: 1.35, color: "#d4d4d8", maxWidth: 940 }}>
            Your church’s YouTube livestreams, turned into edited blog posts for Squarespace or any CMS.
          </div>
        </div>

        <div style={{ display: "flex", width: 120, height: 8, backgroundColor: "#dc2626" }} />
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Literata", data: literata, style: "normal", weight: 500 }],
    },
  );
}

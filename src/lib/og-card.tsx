import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * Shared renderer for every route's share card, so a link to any page
 * looks like the site rather than a screenshot of it.
 *
 * Satori cannot read the hashed .woff2 files next/font emits — it needs
 * ttf/otf/woff — so a brand-adjacent sans is committed under src/app/_og-fonts
 * and read at build time. Manrope must be a *static* instance: Satori
 * throws on the variable Manrope[wght].ttf with "Cannot read properties
 * of undefined (reading '256')".
 *
 * The background is a photograph rather than CSS because Satori's radial
 * gradients render with a hard step — measured as a 33-level luminance
 * cliff in a single row. Linear gradients it handles cleanly.
 */
const fontDir = join(process.cwd(), "src/app/_og-fonts");
const assetDir = join(process.cwd(), "src/app/_og-assets");

const sand = "#f6e7d3";
const accent = "#f59a45";
const siteHostname = new URL(site.defaultUrl).hostname;
/* Lighter than the site's --muted. Over a photograph the background sits
 * around 74-90 luminance, where --muted only reaches ~3.2:1. */
const muted = "#ead9c6";

async function loadFonts() {
  const sans = await readFile(join(fontDir, "Manrope-Bold.ttf"));

  return [{ name: "Manrope", data: sans, weight: 700 as const, style: "normal" as const }];
}

async function loadBackground() {
  const jpeg = await readFile(join(assetDir, "og-background.jpg"));
  return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
}

type OgCardOptions = {
  /** Small label above the headline. */
  eyebrow: string;
  /** The headline. */
  title: string;
  /** One supporting line under the headline. */
  subtitle: string;
  /** Display size, so long titles do not overflow the frame. */
  titleSize?: number;
};

export async function renderOgCard({ eyebrow, title, subtitle, titleSize = 112 }: OgCardOptions) {
  const [background, fonts] = await Promise.all([loadBackground(), loadFonts()]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "#21151d",
        color: sand,
        fontFamily: "Manrope",
      }}
    >
      {/** biome-ignore lint/performance/noImgElement: Satori renders this
       * card outside the browser; next/image does not apply. */}
      <img
        src={background}
        alt=""
        width={ogSize.width}
        height={ogSize.height}
        style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 0,
          left: 0,
          width: ogSize.width,
          height: ogSize.height,
          background:
            "linear-gradient(90deg, rgba(33, 21, 29, 0.42) 0%, rgba(33, 21, 29, 0.2) 60%, rgba(33, 21, 29, 0) 100%)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 0,
          left: 0,
          width: ogSize.width,
          height: ogSize.height,
          background:
            "linear-gradient(0deg, rgba(47, 26, 29, 0.94) 0%, rgba(47, 26, 29, 0.7) 34%, rgba(47, 26, 29, 0) 46%)",
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 25,
          fontWeight: 700,
        }}
      >
        <span style={{ color: muted }}>{eyebrow}</span>
        <span style={{ color: accent }}>{site.location}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            display: "flex",
            maxWidth: 900,
            fontSize: titleSize,
            letterSpacing: "-0.045em",
            lineHeight: 1,
          }}
        >
          {title}
        </span>
        <span
          style={{
            display: "flex",
            maxWidth: 760,
            marginTop: 26,
            color: muted,
            fontSize: 29,
            lineHeight: 1.45,
          }}
        >
          {subtitle}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 26,
          fontSize: 25,
          fontWeight: 700,
        }}
      >
        <span style={{ color: muted }}>Design through deployment</span>
        <span style={{ color: sand }}>{siteHostname}</span>
      </div>
    </div>,
    { ...ogSize, fonts },
  );
}

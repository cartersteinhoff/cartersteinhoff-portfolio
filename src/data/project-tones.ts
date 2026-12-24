import type { CSSProperties } from "react";
import type { PortfolioProject } from "@/data/site";

type ProjectTone = {
  /** The project's sky: the field its title sits on. */
  readonly tone: string;
  /** Whether that field needs dark type. */
  readonly light?: boolean;
  /** The project's ground: the top layer, which darkens toward bedrock. */
  readonly stratum: string;
};

/** Each tone is drawn from the project's own interface. */
export const projectTones: Record<PortfolioProject["slug"], ProjectTone> = {
  "local-city-places": { tone: "#a83c10", stratum: "#17505b" },
  retailboss: { tone: "#cda85e", light: true, stratum: "#6d4e1b" },
  "pay-it-forward-card-shows": { tone: "#4b2379", stratum: "#1d4f5e" },
  provepharm: { tone: "#1d4a86", stratum: "#2b4a6b" },
  "anne-newgarden": { tone: "#c9b5e4", light: true, stratum: "#54397c" },
  "anne-ross": { tone: "#d9d4cc", light: true, stratum: "#4d4742" },
  cartersteinhoff: { tone: "#3a3069", stratum: "#6e3524" },
};

export function projectToneStyle(slug: PortfolioProject["slug"]) {
  const { tone, light, stratum } = projectTones[slug];

  return {
    "--tone": tone,
    "--on-tone": light ? "var(--bedrock)" : "var(--sand)",
    "--stratum": stratum,
  } as CSSProperties;
}

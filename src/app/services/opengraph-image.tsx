import { ogContentType, ogSize, renderOgCard } from "@/lib/og-card";

export const alt = "Website and product services from Carter Steinhoff";
export const size = ogSize;
export const contentType = ogContentType;

export default async function ServicesOpenGraphImage() {
  return renderOgCard({
    eyebrow: "Services · Web design & development",
    title: "Choose the help you need.",
    subtitle: "Websites, WordPress, web apps, fixes, site moves, and AI.",
  });
}

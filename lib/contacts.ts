import { site } from "./content";

// Simple outline icons for the navbar popup and the footer, drawn with a 2px round stroke on a 24px grid
// (from Lucide, ISC license; circles and rectangles are written as paths).
const lineIcons = {
  chat: ["M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"],
  mail: ["m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"],
  linkedin: [
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
    "M2 9h4v12H2z",
    "M2 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  ],
  github: [
    "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
    "M9 18c-4.51 2-5-2-7-2",
  ],
  pin: [
    "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
    "M9 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
  ],
};

/** `cta`: contacts that get a big labelled button in the footer; every contact also has an icon in the bottom row. */
export const contacts: {
  label: string;
  href: string;
  external: boolean;
  cta?: string;
  line: string[];
}[] = [
  { label: site.whatsappDisplay, href: site.whatsappHref, external: true, line: lineIcons.chat },
  { label: site.email, href: site.emailHref, external: false, cta: "Send me an email", line: lineIcons.mail },
  { label: "LinkedIn", href: site.linkedinHref, external: true, cta: "Connect on LinkedIn", line: lineIcons.linkedin },
  { label: "GitHub", href: site.githubHref, external: true, line: lineIcons.github },
  { label: site.timezone, href: site.mapsHref, external: true, line: lineIcons.pin },
];


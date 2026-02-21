/**
 * Transform prompt text for copy: color variants and font swap.
 */

export const COLOR_VARIANTS = [
  { id: "original", label: "Original" },
  { id: "warm", label: "Warm" },
  { id: "cool", label: "Cool" },
  { id: "mono", label: "Mono" },
] as const;

/** Hex palettes applied in order of occurrence in the prompt (primary, secondary, bg, text, …) */
const COLOR_PALETTES: Record<string, string[]> = {
  warm: ["#ea580c", "#78716c", "#fef3c7", "#1c1917", "#f5f5f4", "#44403c"],
  cool: ["#0284c7", "#64748b", "#f0f9ff", "#0f172a", "#f8fafc", "#475569"],
  mono: ["#404040", "#737373", "#fafafa", "#171717", "#f5f5f5", "#525252"],
};

export const GOOGLE_FONTS = [
  "Inter",
  "DM Sans",
  "Open Sans",
  "Roboto",
  "Lato",
  "Source Sans 3",
  "Nunito",
  "Work Sans",
  "Plus Jakarta Sans",
  "Figtree",
  "Outfit",
  "Manrope",
  "Sora",
  "Lexend",
  "Geist Sans",
  "Space Grotesk",
  "Karla",
  "Poppins",
  "Montserrat",
  "Playfair Display",
  "Lora",
  "Merriweather",
  "Averia Serif Libre",
];

export function transformPrompt(
  prompt: string,
  colorVariant: string,
  fontName: string
): string {
  let out = prompt;

  // Replace font: "Sans: X or system-ui" or "Sans: X." -> use selected font (keep rest of line)
  out = out.replace(
    /(Sans:\s*)[A-Za-z0-9\s]+(?=\s+or\s+system-ui|\.|$)/gi,
    `$1${fontName}`
  );

  if (colorVariant !== "original") {
    const palette = COLOR_PALETTES[colorVariant];
    if (palette) {
      let index = 0;
      out = out.replace(/#[0-9a-fA-F]{6}\b/g, () => {
        const hex = palette[index % palette.length];
        index++;
        return hex;
      });
    }
  }

  return out;
}

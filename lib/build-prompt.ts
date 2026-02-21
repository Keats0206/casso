import type { DesignTokens } from "./design-tokens";

export function buildCursorPrompt(
  tokens: DesignTokens,
  radiusValue: string,
  spacingValue: string
): string {
  const fontSansLabel = getFontLabel(tokens.fontSans);
  const fontMonoLabel = getFontLabel(tokens.fontMono);

  return `Apply this design system to all Tailwind CSS in this project so the UI is consistent:

**Colors**
- Primary (buttons, links, accents): ${tokens.primary}
- Secondary (muted text, borders): ${tokens.secondary}
- Background: ${tokens.background}
- Text: ${tokens.text}

**Typography**
- Sans: ${fontSansLabel} (use for body and headings)
- Mono: ${fontMonoLabel} (use for code)

**Layout**
- Border radius: ${radiusValue}
- Spacing between sections/elements: ${spacingValue}

When you generate or modify UI components, use these values so the result matches this design system. Prefer Tailwind arbitrary values where needed (e.g. bg-[${tokens.primary}], rounded-[${radiusValue}]).`;
}

function getFontLabel(variable: string): string {
  if (variable.includes("geist-sans")) return "Geist Sans";
  if (variable.includes("inter")) return "Inter";
  if (variable.includes("dm-sans")) return "DM Sans";
  if (variable.includes("geist-mono")) return "Geist Mono";
  return variable;
}

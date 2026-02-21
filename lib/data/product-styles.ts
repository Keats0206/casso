/**
 * Product style cards: real products with Cursor-ready Tailwind prompts.
 * Grouped by row for horizontal scroll on the homepage.
 */

export interface ProductStyle {
  id: string;
  name: string;
  description: string;
  tags: string[];
  prompt: string;
  productUrl?: string;
  /** Clearbit or other logo URL; fallback to initial if missing */
  logoUrl?: string;
  /** Local screenshot paths under /sites/ for gallery (e.g. /sites/notion_screenshot_1.png) */
  screenshots?: string[];
  /** Row key for grouping horizontal scroll sections */
  row: string;
  preview: {
    primary: string;
    background: string;
    radius: string;
  };
}

export const ROWS: { id: string; label: string }[] = [
  { id: "productivity", label: "Productivity & tools" },
  { id: "developer", label: "Developer & infrastructure" },
];

export const PRODUCT_STYLES: ProductStyle[] = [
  {
    id: "notion",
    name: "Notion",
    row: "productivity",
    description: "Neutral, document-first, calm.",
    productUrl: "https://notion.so",
    logoUrl: "/sites/notion_logo.png",
    screenshots: ["/sites/notion_screenshot_1.png", "/sites/notion_screenshot_2.png", "/sites/notion_screenshot_3.png", "/sites/notion_screenshot_4.png"],
    tags: ["doc-friendly", "muted", "readable", "neutral"],
    preview: { primary: "#2383e2", background: "#ffffff", radius: "4px" },
    prompt: `Apply this design system to all Tailwind CSS in this project so the UI matches Notion's aesthetic:

**Colors**
- Primary (links, actions): #2383e2 (soft blue)
- Secondary / muted: #6b7280 (gray-500)
- Background: #ffffff (light) / #191919 (dark). Warm white, not cold.
- Text: #37352f (light) / #ebebeb (dark). Slightly warm neutral.
- Surfaces: #f7f6f3 (light sidebar), #2f2f2f (dark). Subtle tint.

**Typography**
- Sans: Inter or system-ui. Optimized for long-form reading.
- Line height: relaxed (leading-relaxed for body). Comfortable for docs.
- Weights: 400 body, 500 for labels, 600 for headings. No heavy bold.

**Layout & components**
- Border radius: 4px (rounded). Minimal rounding, document-like.
- Spacing: Medium. gap-3, p-3, comfortable padding. Not dense like a dashboard.
- Buttons: Text-style or subtle fill. No loud CTAs. Ghost and secondary feel native.
- Inputs: Understated borders (border-gray-200). Focus ring subtle.

**Vibe**
- Calm, content-first. Feels like a doc or wiki. Muted palette, high readability.
- Use Tailwind: rounded, bg-[#f7f6f3], text-[#37352f], border-gray-200.`,
  },
  {
    id: "airbnb",
    name: "Airbnb",
    row: "productivity",
    description: "Warm, travel-friendly, photography-led.",
    productUrl: "https://airbnb.com",
    logoUrl: "/sites/airbnb_logo.png",
    screenshots: ["/sites/airbnb_screenshot_1.png", "/sites/airbnb_screenshot_2.png", "/sites/airbnb_screenshot_3.png", "/sites/airbnb_screenshot_4.png"],
    tags: ["warm", "travel", "photography", "friendly"],
    preview: { primary: "#ff5a5f", background: "#ffffff", radius: "12px" },
    prompt: `Apply this design system to all Tailwind CSS in this project so the UI matches Airbnb's aesthetic:

**Colors**
- Primary (buttons, links, accents): #ff5a5f (Rausch/coral)
- Secondary / muted: #717171 (gray)
- Background: #ffffff. Clean, light, airy.
- Text: #222222 (headings), #717171 (secondary).

**Typography**
- Sans: Cereal or system-ui. Friendly, readable.
- Headings: Medium to bold. Clear hierarchy.

**Layout & components**
- Border radius: 12px (rounded-xl) for cards and images. Pill for pills.
- Spacing: Generous. Large imagery, clear CTAs.
- Buttons: Rounded, primary coral. Ghost for secondary.
- Cards: White, subtle shadow, rounded corners. Image-first.

**Vibe**
- Warm, welcoming, travel and discovery. Photography-led. Trust and belonging.
- Use Tailwind: rounded-xl, bg-white, text-[#222222], border-gray-200.`,
  },
  {
    id: "coinbase",
    name: "Coinbase",
    row: "developer",
    description: "Clean, crypto-native, trustworthy.",
    productUrl: "https://coinbase.com",
    logoUrl: "/sites/coinbase_logo.png",
    screenshots: ["/sites/coinbase_screenshot_1.png", "/sites/coinbase_screenshot_2.png", "/sites/coinbase_screenshot_3.png", "/sites/coinbase_screenshot_4.png"],
    tags: ["crypto", "clean", "trust", "finance"],
    preview: { primary: "#0052ff", background: "#ffffff", radius: "8px" },
    prompt: `Apply this design system to all Tailwind CSS in this project so the UI matches Coinbase's aesthetic:

**Colors**
- Primary (buttons, links, accents): #0052ff (Coinbase blue)
- Secondary / muted: #5b636e
- Background: #ffffff (light) or #0d0d0d (dark).
- Text: #0d0d0d (light) / #ffffff (dark). High contrast.

**Typography**
- Sans: Inter or system-ui. Clear, professional, finance-grade.
- Mono for numbers/code where relevant.

**Layout & components**
- Border radius: 8px (rounded-lg). Balanced, not playful.
- Spacing: Clear hierarchy. Cards and sections well separated.
- Buttons: Primary blue, secondary outline. Clear CTAs.
- Data: Tables and numbers scannable. Trust through clarity.

**Vibe**
- Trustworthy, crypto-native, institutional polish. No whimsy.
- Use Tailwind: rounded-lg, bg-white, text-[#0d0d0d], border-gray-200.`,
  },
  {
    id: "openai",
    name: "OpenAI",
    row: "developer",
    description: "Minimal, AI-native, confident.",
    productUrl: "https://openai.com",
    logoUrl: "/sites/openai_logo.png",
    screenshots: ["/sites/openai_screenshot_1.png", "/sites/openai_screenshot_2.png", "/sites/openai_screenshot_3.png", "/sites/openai_screenshot_4.png"],
    tags: ["minimal", "AI", "confident", "clean"],
    preview: { primary: "#10a37f", background: "#ffffff", radius: "8px" },
    prompt: `Apply this design system to all Tailwind CSS in this project so the UI matches OpenAI's aesthetic:

**Colors**
- Primary (buttons, links, accents): #10a37f (teal/green)
- Secondary / muted: #6e6e80
- Background: #ffffff (light) or #171717 (dark).
- Text: #0d0d0d (light) / #ececec (dark).

**Typography**
- Sans: Colfax or system-ui. Clean, modern, tech.
- Headings: Clear weight hierarchy. No decorative fonts.

**Layout & components**
- Border radius: 8px (rounded-lg). Subtle rounding.
- Spacing: Balanced. Not cramped; clear sections.
- Buttons: Primary teal, secondary ghost/outline. Understated.
- Minimal decoration. Content and functionality first.

**Vibe**
- Minimal, AI-native, confident. Research/product feel.
- Use Tailwind: rounded-lg, bg-white, text-[#0d0d0d], border-gray-200.`,
  },
  {
    id: "shopify",
    name: "Shopify",
    row: "developer",
    description: "E-commerce, green accent, merchant-friendly.",
    productUrl: "https://shopify.com",
    logoUrl: "/sites/shopify_logo.png",
    screenshots: ["/sites/shopify_screenshot_1.png", "/sites/shopify_screenshot_2.png", "/sites/shopify_screenshot_3.png", "/sites/shopify_screenshot_4.png"],
    tags: ["ecommerce", "merchant", "green", "clean"],
    preview: { primary: "#008060", background: "#f6f6f7", radius: "8px" },
    prompt: `Apply this design system to all Tailwind CSS in this project so the UI matches Shopify's aesthetic:

**Colors**
- Primary (buttons, links, accents): #008060 (Shopify green)
- Secondary / muted: #6d7175
- Background: #f6f6f7 (light) or #1a1a1a (dark).
- Text: #202223 (light) / #f6f6f7 (dark).

**Typography**
- Sans: Shopify Sans or system-ui. Friendly, merchant-focused.
- Clear hierarchy for admin/dashboard and storefront.

**Layout & components**
- Border radius: 8px (rounded-lg). Cards and buttons consistent.
- Spacing: Comfortable. Lists and tables scannable.
- Buttons: Primary green, secondary outline. Polaris-style.
- Data dense where needed; friendly elsewhere.

**Vibe**
- E-commerce and merchant tools. Trust, clarity, green accent.
- Use Tailwind: rounded-lg, bg-[#f6f6f7], text-[#202223], border-gray-200.`,
  },
];

/** Styles grouped by row for homepage horizontal scroll */
export function getStylesByRow(): Map<string, ProductStyle[]> {
  const map = new Map<string, ProductStyle[]>();
  for (const style of PRODUCT_STYLES) {
    const list = map.get(style.row) ?? [];
    list.push(style);
    map.set(style.row, list);
  }
  return map;
}

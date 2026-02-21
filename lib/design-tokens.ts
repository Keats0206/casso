export interface DesignTokens {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  fontSans: string;
  fontMono: string;
  radius: "none" | "sm" | "md" | "lg" | "full";
  spacing: "tight" | "normal" | "airy";
}

export const RADIUS_MAP: Record<DesignTokens["radius"], string> = {
  none: "0",
  sm: "0.25rem",
  md: "0.5rem",
  lg: "1rem",
  full: "9999px",
};

export const SPACING_MAP: Record<DesignTokens["spacing"], string> = {
  tight: "0.75rem",
  normal: "1rem",
  airy: "1.5rem",
};

export const FONT_SANS_OPTIONS: { value: string; label: string }[] = [
  { value: "var(--font-geist-sans)", label: "Geist Sans" },
  { value: "var(--font-inter)", label: "Inter" },
  { value: "var(--font-dm-sans)", label: "DM Sans" },
];

export const FONT_MONO_OPTIONS: { value: string; label: string }[] = [
  { value: "var(--font-geist-mono)", label: "Geist Mono" },
];

export const DEFAULT_TOKENS: DesignTokens = {
  primary: "#171717",
  secondary: "#737373",
  background: "#ffffff",
  text: "#171717",
  fontSans: "var(--font-geist-sans)",
  fontMono: "var(--font-geist-mono)",
  radius: "md",
  spacing: "normal",
};

export type MasonrySize = "tall" | "normal" | "wide";

export const VIBE_PRESETS: {
  id: string;
  label: string;
  image: string;
  size?: MasonrySize;
  tokens: Partial<DesignTokens>;
}[] = [
  {
    id: "minimal",
    label: "Minimal",
    size: "tall",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop",
    tokens: {
      primary: "#0a0a0a",
      secondary: "#525252",
      background: "#fafafa",
      text: "#0a0a0a",
      radius: "sm",
      spacing: "airy",
    },
  },
  {
    id: "bold",
    label: "Bold",
    size: "wide",
    image:
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=600&h=400&fit=crop",
    tokens: {
      primary: "#dc2626",
      secondary: "#1f2937",
      background: "#fef2f2",
      text: "#1f2937",
      radius: "lg",
      spacing: "normal",
    },
  },
  {
    id: "ocean",
    label: "Ocean",
    size: "normal",
    image:
      "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?w=600&h=400&fit=crop",
    tokens: {
      primary: "#0369a1",
      secondary: "#0c4a6e",
      background: "#f0f9ff",
      text: "#0c4a6e",
      radius: "md",
      spacing: "airy",
    },
  },
  {
    id: "forest",
    label: "Forest",
    size: "tall",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop",
    tokens: {
      primary: "#15803d",
      secondary: "#14532d",
      background: "#f0fdf4",
      text: "#14532d",
      radius: "lg",
      spacing: "normal",
    },
  },
  {
    id: "sunset",
    label: "Sunset",
    size: "wide",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    tokens: {
      primary: "#ea580c",
      secondary: "#9a3412",
      background: "#fff7ed",
      text: "#431407",
      radius: "full",
      spacing: "tight",
    },
  },
  {
    id: "mono",
    label: "Mono",
    size: "normal",
    image:
      "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=600&h=400&fit=crop",
    tokens: {
      primary: "#18181b",
      secondary: "#71717a",
      background: "#ffffff",
      text: "#18181b",
      radius: "none",
      spacing: "tight",
    },
  },
  {
    id: "vintage",
    label: "Vintage",
    size: "tall",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    tokens: {
      primary: "#78350f",
      secondary: "#44403c",
      background: "#fefce8",
      text: "#292524",
      radius: "sm",
      spacing: "normal",
    },
  },
  {
    id: "glass",
    label: "Glass",
    size: "wide",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    tokens: {
      primary: "#0f766e",
      secondary: "#5eead4",
      background: "#f0fdfa",
      text: "#134e4a",
      radius: "lg",
      spacing: "airy",
    },
  },
];

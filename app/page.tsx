"use client";

import { useState } from "react";
import type { ProductStyle } from "@/lib/data/product-styles";
import { getStylesByRow, PRODUCT_STYLES } from "@/lib/data/product-styles";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PromptModal } from "@/components/prompt-modal";

export default function Home() {
  const stylesByRow = getStylesByRow();
  const styles = PRODUCT_STYLES;
  const [promptStyle, setPromptStyle] = useState<ProductStyle | null>(null);

  return (
    <main className="min-h-screen p-12 flex flex-col gap-12 bg-soft-grid">
      <div className="flex flex-col gap-4">
        <div className="text-6xl font-bold font-serif tracking-tight">
          Good artists copy, great artists steal
        </div>
        <div className="text-2xl font-bold">Copy the prompt, paste into Cursor</div>
      </div>
      {/* How it works */}
      <div className="flex flex-col gap-6">
        <div className="text-2xl font-bold">How it works</div>
        <p className="text-muted-foreground max-w-2xl">
          These are copyable prompts you can paste into Cursor to apply a product’s design system to your Tailwind CSS.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-stone-800 text-white font-bold text-lg">
              1
            </div>
            <div className="text-lg font-semibold">Pick a style</div>
            <p className="text-sm text-muted-foreground">
              Choose from real product design systems (Notion, Airbnb, Shopify, etc.). Each has a ready-made Tailwind prompt.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-stone-800 text-white font-bold text-lg">
              2
            </div>
            <div className="text-lg font-semibold">Copy the prompt</div>
            <p className="text-sm text-muted-foreground">
              Click to copy the full prompt. It includes colors, typography, layout, and component rules for that product’s look.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-stone-800 text-white font-bold text-lg">
              3
            </div>
            <div className="text-lg font-semibold">Paste into Cursor</div>
            <p className="text-sm text-muted-foreground">
              Paste into Cursor (chat or rules). Cursor will apply the design system to your project’s Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-12">
        {styles.map((style) => (
          <div key={style.id} className="flex flex-col gap-4 bg-white p-6 rounded-2xl border border-stone-200/80">
            <div className="flex flex-row gap-4 justify-between">
              <div className="flex flex-col gap-2">
                <Image src={style.logoUrl || ""} alt={style.name} width={72} height={72} className="rounded-xl" />
                <div className="text-2xl font-bold">{style.name}</div>
                <div className="text-sm text-muted-foreground">{style.description}</div>
              </div>
              <div className="flex flex-row gap-4">
                <Button onClick={() => setPromptStyle(style)}>View File</Button>
              </div>
            </div>
              <div className="grid grid-cols-2 gap-4">
                {style.screenshots?.map((screenshot) => (
                  <div key={screenshot} className="rounded-xl overflow-hidden border border-stone-200">
                    <Image src={screenshot} alt={style.name} width={1000} height={1000} />
                  </div>
                ))}
            </div>
          </div>
      ))}
      </div>

      <PromptModal
        style={promptStyle}
        open={!!promptStyle}
        onOpenChange={(open) => !open && setPromptStyle(null)}
      />

      {/* Footer: stripe with random-width blocks */}
      <footer className="mt-auto -mx-12 -mb-12">
        <div className="flex h-12 w-full">
          {[
            { color: "#66BB44", width: 18 },
            { color: "#FFCC00", width: 14 },
            { color: "#FF9500", width: 22 },
            { color: "#E31E24", width: 11 },
            { color: "#AF52DE", width: 19 },
            { color: "#007AFF", width: 16 },
          ].map((block) => (
            <div
              key={block.color}
              className="shrink-0"
              style={{ width: `${block.width}%`, backgroundColor: block.color }}
              aria-hidden
            />
          ))}
        </div>
      </footer>
    </main>
  );
}

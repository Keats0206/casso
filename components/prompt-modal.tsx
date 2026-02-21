"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import type { ProductStyle } from "@/lib/data/product-styles";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CopyIcon, CheckIcon } from "lucide-react";
import {
  COLOR_VARIANTS,
  GOOGLE_FONTS,
  transformPrompt,
} from "@/lib/prompt-transform";

export function PromptModal({
  style,
  open,
  onOpenChange,
}: {
  style: ProductStyle | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [colorVariant, setColorVariant] = useState("original");
  const [fontChoice, setFontChoice] = useState("Inter");

  useEffect(() => {
    if (style) {
      setColorVariant("original");
      setFontChoice("Inter");
    }
  }, [style?.id]);

  const transformedPrompt = useMemo(() => {
    if (!style?.prompt) return "";
    return transformPrompt(style.prompt, colorVariant, fontChoice);
  }, [style?.prompt, colorVariant, fontChoice]);

  const handleCopy = useCallback(async () => {
    if (!transformedPrompt) return;
    await navigator.clipboard.writeText(transformedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [transformedPrompt]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] flex flex-col gap-4">
        <DialogHeader>
          <DialogTitle>{style?.name ?? ""} — Prompt</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-3 flex-1 min-h-0">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="color-variant" className="text-sm font-medium text-stone-600">
                Colors
              </label>
              <select
                id="color-variant"
                value={colorVariant}
                onChange={(e) => setColorVariant(e.target.value)}
                className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
              >
                {COLOR_VARIANTS.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="font-choice" className="text-sm font-medium text-stone-600">
                Font
              </label>
              <select
                id="font-choice"
                value={fontChoice}
                onChange={(e) => setFontChoice(e.target.value)}
                className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 min-w-[11rem]"
              >
                {GOOGLE_FONTS.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </div>
            <div className="ml-auto">
              <Button
                size="sm"
                variant="outline"
                onClick={handleCopy}
                className="gap-2"
              >
                {copied ? (
                  <>
                    <CheckIcon className="size-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <CopyIcon className="size-4" />
                    Copy prompt
                  </>
                )}
              </Button>
            </div>
          </div>
          <pre
            className="flex-1 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm text-stone-800 whitespace-pre-wrap font-sans select-text"
            style={{ minHeight: "200px" }}
          >
            {transformedPrompt}
          </pre>
        </div>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import { GraduationCap, X, Copy, Check, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { IndustryAnalysis } from "@/lib/types";

interface InterviewPanelProps {
  data: IndustryAnalysis;
}

export function InterviewPanel({ data }: InterviewPanelProps) {
  const [open, setOpen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyText = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105 active:scale-95"
        aria-label="面试突击模式"
      >
        <GraduationCap className="h-6 w-6" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                <h2 className="font-semibold">面试突击</h2>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-6">
                <section>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                    3 分钟行业综述
                  </h3>
                  <p className="rounded-lg border border-border/50 bg-background/50 p-4 text-sm leading-relaxed text-muted-foreground">
                    {data.threeMinuteOverview}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={() => copyText(data.threeMinuteOverview, -1)}
                  >
                    {copiedIndex === -1 ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    复制综述
                  </Button>
                </section>

                <Separator />

                <section>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                    面试金句
                  </h3>
                  <div className="space-y-3">
                    {data.interviewQuotes.map((quote, index) => (
                      <div
                        key={index}
                        className="group relative rounded-lg border border-primary/20 bg-primary/5 p-4"
                      >
                        <p className="pr-8 text-sm leading-relaxed">&ldquo;{quote}&rdquo;</p>
                        <button
                          onClick={() => copyText(quote, index)}
                          className="absolute right-2 top-2 rounded p-1 text-muted-foreground opacity-0 transition-opacity hover:text-primary group-hover:opacity-100"
                        >
                          {copiedIndex === index ? (
                            <Check className="h-3.5 w-3.5 text-primary" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </ScrollArea>

            <div className="border-t border-border p-4">
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                <ChevronLeft className="h-4 w-4" />
                返回分析页
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

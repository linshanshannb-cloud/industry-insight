"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SUGGESTIONS = ["电力零售", "冷链物流", "工业 SaaS", "智慧医疗", "跨境支付"];

export function SearchHero() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSearch = (value?: string) => {
    const industry = (value ?? query).trim();
    if (!industry) return;

    setLoading(true);
    router.push(`/analysis?q=${encodeURIComponent(industry)}`);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 grid-bg">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-2xl space-y-8 text-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            AI 驱动的行业洞察引擎
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            洞察行业，
            <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
              发现 AI 机会
            </span>
          </h1>
          <p className="mx-auto max-w-lg text-muted-foreground">
            输入目标行业关键词，生成结构化深度报告与产业链知识图谱，助力 AI PM 快速建立行业认知
          </p>
        </div>

        <div className="animate-pulse-glow mx-auto max-w-xl rounded-2xl border border-primary/20 bg-card/50 p-2 backdrop-blur-sm">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="输入行业名称，如「冷链物流」"
                className="h-12 border-0 bg-transparent pl-10 text-base focus-visible:ring-0"
              />
            </div>
            <Button
              size="lg"
              onClick={() => handleSearch()}
              disabled={loading || !query.trim()}
              className="h-12 px-6"
            >
              {loading ? "分析中..." : "洞察"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-muted-foreground">热门：</span>
          {SUGGESTIONS.map((item) => (
            <button
              key={item}
              onClick={() => {
                setQuery(item);
                handleSearch(item);
              }}
              className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

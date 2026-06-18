"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2, RefreshCw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { IndustryTimeline } from "@/components/industry-timeline";
import { IndustryMap } from "@/components/industry-map";
import { AnalysisSections } from "@/components/analysis-sections";
import { InterviewPanel } from "@/components/interview-panel";
import { getMockAnalysis } from "@/lib/mock-data";
import type { IndustryAnalysis } from "@/lib/types";

function AnalysisContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";

  const [data, setData] = useState<IndustryAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [useMock, setUseMock] = useState(false);

  const fetchAnalysis = async (industry: string, forceMock = false) => {
    setLoading(true);
    setError(null);

    if (forceMock) {
      setData(getMockAnalysis(industry));
      setUseMock(true);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ industry }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "请求失败");
      }

      const result = await res.json();
      const { _source, ...analysis } = result;
      setData(analysis as IndustryAnalysis);
      setUseMock(_source === "mock");
    } catch (e) {
      setError(e instanceof Error ? e.message : "加载失败");
      setData(getMockAnalysis(industry));
      setUseMock(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!query) {
      router.push("/");
      return;
    }
    fetchAnalysis(query);
  }, [query, router]);

  if (!query) return null;

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground">正在生成 {query} 行业洞察...</p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen grid-bg">
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4" />
                返回
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold">{data.industry}</h1>
              <p className="text-xs text-muted-foreground">行业深度分析报告</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {useMock && (
              <span className="hidden text-xs text-yellow-500 sm:inline">
                演示模式 · Mock 数据
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => fetchAnalysis(query, useMock)}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              刷新
            </Button>
          </div>
        </div>
      </header>

      {error && (
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
          <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm text-yellow-400">
            {error} — 已加载演示数据
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <IndustryTimeline events={data.timeline} />
            <AnalysisSections data={data} />
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <IndustryMap
              nodes={data.supplyChain.nodes}
              edges={data.supplyChain.edges}
            />
          </div>
        </div>
      </main>

      <InterviewPanel data={data} />
    </div>
  );
}

export default function AnalysisPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <AnalysisContent />
    </Suspense>
  );
}

"use client";

import {
  AlertTriangle,
  Lightbulb,
  Building2,
  BarChart3,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { IndustryAnalysis } from "@/lib/types";

const SEVERITY_MAP = {
  high: { label: "高", className: "border-red-500/30 bg-red-500/10 text-red-400" },
  medium: { label: "中", className: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400" },
  low: { label: "低", className: "border-green-500/30 bg-green-500/10 text-green-400" },
};

interface AnalysisSectionsProps {
  data: IndustryAnalysis;
}

export function AnalysisSections({ data }: AnalysisSectionsProps) {
  const benchmarkChartData = data.benchmarks.map((b) => ({
    name: b.name,
    maturity: b.aiMaturity,
  }));

  return (
    <div className="space-y-6">
      <Card className="border-border/50 bg-card/80">
        <CardHeader>
          <CardTitle className="text-lg">行业综述</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="leading-relaxed text-muted-foreground">{data.summary}</p>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            核心痛点
          </CardTitle>
          <CardDescription>行业顽疾与业务挑战</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.painPoints.map((point) => {
              const severity = SEVERITY_MAP[point.severity];
              return (
                <div
                  key={point.id}
                  className="rounded-lg border border-border/50 bg-background/50 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium">{point.title}</h4>
                    <Badge variant="outline" className={severity.className}>
                      {severity.label}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{point.description}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Lightbulb className="h-5 w-5 text-primary" />
            AI 机会分析
          </CardTitle>
          <CardDescription>针对痛点的具体 AI 模型落地场景</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.aiOpportunities.map((opp) => {
              const painPoint = data.painPoints.find((p) => p.id === opp.painPointId);
              return (
                <div
                  key={opp.id}
                  className="rounded-lg border border-primary/20 bg-primary/5 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium text-primary">{opp.title}</h4>
                      {painPoint && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          对应痛点：{painPoint.title}
                        </p>
                      )}
                    </div>
                    <Badge variant="secondary">{opp.modelType}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{opp.description}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">落地影响力</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${opp.impact}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-primary">{opp.impact}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Building2 className="h-5 w-5 text-cyan-400" />
            对标分析
          </CardTitle>
          <CardDescription>龙头企业 AI 数字化进度</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={benchmarkChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={12} />
                <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={12} width={90} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="maturity" name="AI 成熟度" radius={[0, 4, 4, 0]}>
                  {benchmarkChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill="#2DD4BF" fillOpacity={0.8 - index * 0.15} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {data.benchmarks.map((company) => (
              <div
                key={company.name}
                className="rounded-lg border border-border/50 bg-background/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{company.name}</h4>
                  <div className="flex items-center gap-1 text-sm">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    <span className="text-primary">{company.aiMaturity}%</span>
                  </div>
                </div>
                <ul className="mt-2 space-y-1">
                  {company.highlights.map((h) => (
                    <li key={h} className="text-sm text-muted-foreground">
                      • {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

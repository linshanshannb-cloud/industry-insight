export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface PainPoint {
  id: string;
  title: string;
  severity: "high" | "medium" | "low";
  description: string;
}

export interface AiOpportunity {
  id: string;
  painPointId: string;
  title: string;
  modelType: string;
  description: string;
  impact: number;
}

export interface BenchmarkCompany {
  name: string;
  aiMaturity: number;
  highlights: string[];
}

export interface SupplyChainNode {
  id: string;
  label: string;
  tier: "upstream" | "midstream" | "downstream";
  aiUseCases: string[];
}

export interface SupplyChainEdge {
  source: string;
  target: string;
}

export interface IndustryAnalysis {
  industry: string;
  summary: string;
  timeline: TimelineEvent[];
  painPoints: PainPoint[];
  aiOpportunities: AiOpportunity[];
  benchmarks: BenchmarkCompany[];
  supplyChain: {
    nodes: SupplyChainNode[];
    edges: SupplyChainEdge[];
  };
  interviewQuotes: string[];
  threeMinuteOverview: string;
}

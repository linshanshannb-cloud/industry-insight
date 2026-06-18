import { z } from "zod";

export const industryAnalysisSchema = z.object({
  industry: z.string(),
  summary: z.string(),
  timeline: z.array(
    z.object({
      year: z.string(),
      title: z.string(),
      description: z.string(),
    })
  ),
  painPoints: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      severity: z.enum(["high", "medium", "low"]),
      description: z.string(),
    })
  ),
  aiOpportunities: z.array(
    z.object({
      id: z.string(),
      painPointId: z.string(),
      title: z.string(),
      modelType: z.string(),
      description: z.string(),
      impact: z.number().min(0).max(100),
    })
  ),
  benchmarks: z.array(
    z.object({
      name: z.string(),
      aiMaturity: z.number().min(0).max(100),
      highlights: z.array(z.string()),
    })
  ),
  supplyChain: z.object({
    nodes: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        tier: z.enum(["upstream", "midstream", "downstream"]),
        aiUseCases: z.array(z.string()),
      })
    ),
    edges: z.array(
      z.object({
        source: z.string(),
        target: z.string(),
      })
    ),
  }),
  interviewQuotes: z.array(z.string()).min(2).max(5),
  threeMinuteOverview: z.string(),
});

export const SYSTEM_PROMPT = `你是一位资深行业分析师，专为转型中的 AI 产品经理提供结构化行业洞察。

用户会提供一个行业关键词。请基于你的知识，输出严格的 JSON（不要 markdown 代码块），符合以下 schema：

{
  "industry": "行业名称",
  "summary": "100-150字行业综述",
  "timeline": [{"year": "年份", "title": "事件", "description": "描述"}] // 4-6个节点,
  "painPoints": [{"id": "pp1", "title": "痛点", "severity": "high|medium|low", "description": "描述"}] // 3-5个,
  "aiOpportunities": [{"id": "ai1", "painPointId": "pp1", "title": "场景", "modelType": "模型类型", "description": "描述", "impact": 0-100}] // 3-5个,
  "benchmarks": [{"name": "公司", "aiMaturity": 0-100, "highlights": ["亮点"]}] // 2-4家,
  "supplyChain": {
    "nodes": [{"id": "唯一id", "label": "环节名", "tier": "upstream|midstream|downstream", "aiUseCases": ["AI场景"]}],
    "edges": [{"source": "节点id", "target": "节点id"}]
  },
  "interviewQuotes": ["金句1", "金句2", "金句3"],
  "threeMinuteOverview": "200-300字口语化3分钟行业综述"
}

要求：
- 内容专业、具体，避免空泛
- AI 机会必须与痛点一一对应
- 产业链至少 5 个节点，覆盖上中下游
- 面试金句要有洞察感，适合 PM 面试场景
- 全部使用中文`;

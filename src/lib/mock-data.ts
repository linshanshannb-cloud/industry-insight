import type { IndustryAnalysis } from "./types";

export const MOCK_ANALYSIS: IndustryAnalysis = {
  industry: "冷链物流",
  summary:
    "冷链物流是保障生鲜、医药等高价值商品品质的关键基础设施，正经历从人工调度向数据驱动、AI 赋能的数字化升级。",
  timeline: [
    {
      year: "2008",
      title: "国标出台",
      description: "《冷冻食品物流包装、标志、运输和储存》国标发布，行业规范化起步。",
    },
    {
      year: "2015",
      title: "电商驱动爆发",
      description: "生鲜电商崛起，冷链需求激增，第三方冷链服务商快速扩张。",
    },
    {
      year: "2020",
      title: "疫苗冷链高光",
      description: "新冠疫情推动医药冷链基础设施升级，全程温控成为刚需。",
    },
    {
      year: "2023",
      title: "AI 调度试点",
      description: "头部企业开始部署 AI 路径优化与预测性温控，降本增效显著。",
    },
  ],
  painPoints: [
    {
      id: "pp1",
      title: "断链风险高",
      severity: "high",
      description: "温控设备故障、路由延误导致货损，缺乏实时预警机制。",
    },
    {
      id: "pp2",
      title: "空载率高",
      severity: "high",
      description: "回程空载、线路规划粗放，运力利用率普遍低于 60%。",
    },
    {
      id: "pp3",
      title: "合规追溯难",
      severity: "medium",
      description: "医药冷链需完整温控记录，纸质单据易丢失、难审计。",
    },
    {
      id: "pp4",
      title: "能耗成本攀升",
      severity: "medium",
      description: "制冷设备能耗占运营成本 30%+，缺乏精细化能耗管理。",
    },
  ],
  aiOpportunities: [
    {
      id: "ai1",
      painPointId: "pp1",
      title: "预测性维护",
      modelType: "时序异常检测 + LSTM",
      description: "基于传感器数据预测制冷设备故障，提前 24-48 小时告警。",
      impact: 92,
    },
    {
      id: "ai2",
      painPointId: "pp2",
      title: "智能调度优化",
      modelType: "强化学习 + VRP",
      description: "动态路径规划与订单拼车，降低空载率 15-25%。",
      impact: 88,
    },
    {
      id: "ai3",
      painPointId: "pp3",
      title: "区块链温控溯源",
      modelType: "IoT + 智能合约",
      description: "全程温控数据上链，自动生成合规报告，满足 GSP 审计。",
      impact: 85,
    },
    {
      id: "ai4",
      painPointId: "pp4",
      title: "能耗智能优化",
      modelType: "回归预测 + 规则引擎",
      description: "根据货量、外界温度动态调节制冷功率，节能 10-18%。",
      impact: 78,
    },
  ],
  benchmarks: [
    {
      name: "顺丰冷运",
      aiMaturity: 85,
      highlights: ["AI 路径规划已覆盖 80% 干线", "自研温控 IoT 平台"],
    },
    {
      name: "京东冷链",
      aiMaturity: 82,
      highlights: ["预测性补货模型", "无人仓 + 冷链联动"],
    },
    {
      name: "中外运冷链",
      aiMaturity: 68,
      highlights: ["数字化温控追溯", "医药冷链 GSP 合规系统"],
    },
  ],
  supplyChain: {
    nodes: [
      {
        id: "upstream-1",
        label: "制冷设备供应商",
        tier: "upstream",
        aiUseCases: ["设备健康预测", "远程诊断"],
      },
      {
        id: "upstream-2",
        label: "温控传感器/IoT",
        tier: "upstream",
        aiUseCases: ["边缘 AI 异常检测", "数据清洗"],
      },
      {
        id: "mid-1",
        label: "冷链仓储运营商",
        tier: "midstream",
        aiUseCases: ["库容预测", "智能分拣", "能耗优化"],
      },
      {
        id: "mid-2",
        label: "冷链运输车队",
        tier: "midstream",
        aiUseCases: ["动态路径规划", "负载均衡", "司机行为分析"],
      },
      {
        id: "down-1",
        label: "生鲜/医药零售商",
        tier: "downstream",
        aiUseCases: ["需求预测", "库存优化", "损耗分析"],
      },
      {
        id: "down-2",
        label: "终端消费者",
        tier: "downstream",
        aiUseCases: ["配送 ETA 预测", "个性化推荐"],
      },
    ],
    edges: [
      { source: "upstream-1", target: "mid-1" },
      { source: "upstream-2", target: "mid-1" },
      { source: "upstream-2", target: "mid-2" },
      { source: "mid-1", target: "mid-2" },
      { source: "mid-2", target: "down-1" },
      { source: "down-1", target: "down-2" },
    ],
  },
  interviewQuotes: [
    "冷链的本质不是运输，而是「品质保险」——AI 的价值在于把不可见的断链风险变成可量化的预警指标。",
    "这个行业的 AI 落地优先级：先调度优化（ROI 最快），再预测性维护，最后才是区块链溯源。",
    "对标顺丰和京东时，关键看 AI 成熟度差距在「数据闭环」而非单点算法。",
  ],
  threeMinuteOverview:
    "冷链物流是连接生产与消费的关键环节，市场规模超 5000 亿。核心痛点是断链风险、空载率高和合规追溯难。AI 机会集中在：① 预测性维护降低货损；② 智能调度提升运力利用率；③ 区块链温控溯源满足医药合规。头部玩家顺丰、京东已在路径规划和 IoT 平台投入，中小玩家可从调度优化切入，6-12 个月可见 ROI。",
};

export function getMockAnalysis(industry: string): IndustryAnalysis {
  return {
    ...MOCK_ANALYSIS,
    industry,
    summary: `${industry}行业正处于数字化转型的关键窗口期。${MOCK_ANALYSIS.summary}`,
  };
}

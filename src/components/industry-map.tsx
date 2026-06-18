"use client";

import { useCallback, useMemo, useState, type MouseEvent } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  Handle,
  Position,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";
import { Network, ChevronDown, ChevronUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { SupplyChainNode, SupplyChainEdge } from "@/lib/types";

const TIER_COLORS = {
  upstream: { bg: "bg-blue-500/10", border: "border-blue-500/40", text: "text-blue-400" },
  midstream: { bg: "bg-primary/10", border: "border-primary/40", text: "text-primary" },
  downstream: { bg: "bg-purple-500/10", border: "border-purple-500/40", text: "text-purple-400" },
};

const TIER_LABELS = {
  upstream: "上游",
  midstream: "中游",
  downstream: "下游",
};

interface CustomNodeData {
  label: string;
  tier: SupplyChainNode["tier"];
  aiUseCases: string[];
  expanded: boolean;
}

function SupplyChainNodeComponent({ data }: { data: CustomNodeData }) {
  const colors = TIER_COLORS[data.tier];

  return (
    <div
      className={`min-w-[180px] rounded-xl border ${colors.border} ${colors.bg} p-3 shadow-lg backdrop-blur-sm transition-all`}
    >
      <Handle type="target" position={Position.Left} className="!bg-primary !w-2 !h-2" />
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline" className={`text-[10px] ${colors.text}`}>
            {TIER_LABELS[data.tier]}
          </Badge>
        </div>
        <p className="text-sm font-semibold leading-tight">{data.label}</p>
        {data.expanded && data.aiUseCases.length > 0 && (
          <div className="space-y-1 border-t border-border/50 pt-2">
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              AI 结合点
            </p>
            {data.aiUseCases.map((useCase) => (
              <p key={useCase} className="text-xs text-primary/90">
                • {useCase}
              </p>
            ))}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} className="!bg-primary !w-2 !h-2" />
    </div>
  );
}

const nodeTypes = {
  supplyChain: SupplyChainNodeComponent,
};

interface IndustryMapProps {
  nodes: SupplyChainNode[];
  edges: SupplyChainEdge[];
}

function layoutNodes(supplyNodes: SupplyChainNode[]): Node[] {
  const tiers: Record<string, number> = { upstream: 0, midstream: 1, downstream: 2 };
  const tierCounts: Record<string, number> = { upstream: 0, midstream: 0, downstream: 0 };

  supplyNodes.forEach((n) => {
    tierCounts[n.tier]++;
  });

  const tierIndices: Record<string, number> = { upstream: 0, midstream: 0, downstream: 0 };

  return supplyNodes.map((node) => {
    const tierIndex = tierIndices[node.tier]++;
    const count = tierCounts[node.tier];
    const yOffset = tierIndex * 140 - ((count - 1) * 140) / 2;

    return {
      id: node.id,
      type: "supplyChain",
      position: { x: tiers[node.tier] * 320 + 40, y: yOffset + 200 },
      data: {
        label: node.label,
        tier: node.tier,
        aiUseCases: node.aiUseCases,
        expanded: false,
      },
    };
  });
}

export function IndustryMap({ nodes: supplyNodes, edges: supplyEdges }: IndustryMapProps) {
  const [expanded, setExpanded] = useState(true);

  const initialNodes = useMemo(() => layoutNodes(supplyNodes), [supplyNodes]);

  const initialEdges: Edge[] = useMemo(
    () =>
      supplyEdges.map((edge) => ({
        id: `${edge.source}-${edge.target}`,
        source: edge.source,
        target: edge.target,
        animated: true,
        style: { stroke: "#2DD4BF", strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: "#2DD4BF" },
      })),
    [supplyEdges]
  );

  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges] = useState<Edge[]>(initialEdges);

  const onNodeClick = useCallback(
    (_: MouseEvent, node: Node) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === node.id
            ? { ...n, data: { ...n.data, expanded: !n.data.expanded } }
            : n
        )
      );
    },
    []
  );

  return (
    <Card className="border-border/50 bg-card/80">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Network className="h-5 w-5 text-primary" />
            产业链全景
          </CardTitle>
          <CardDescription>点击节点展开 AI 结合点 · 拖拽可调整视图</CardDescription>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </CardHeader>
      {expanded && (
        <CardContent>
          <div className="h-[420px] rounded-xl border border-border/50 bg-background/50">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              onNodeClick={onNodeClick}
              fitView
              fitViewOptions={{ padding: 0.2 }}
              proOptions={{ hideAttribution: true }}
            >
              <Background color="#334155" gap={20} />
              <Controls className="!bg-card !border-border !shadow-lg [&>button]:!bg-card [&>button]:!border-border [&>button]:!text-foreground" />
              <MiniMap
                nodeColor={(n) => {
                  const tier = (n.data as CustomNodeData)?.tier;
                  if (tier === "upstream") return "#3b82f6";
                  if (tier === "downstream") return "#a855f7";
                  return "#2DD4BF";
                }}
                maskColor="rgba(15, 23, 42, 0.8)"
                className="!bg-card !border-border"
              />
            </ReactFlow>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

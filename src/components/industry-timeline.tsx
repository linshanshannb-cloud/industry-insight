"use client";

import { Clock } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { TimelineEvent } from "@/lib/types";

interface IndustryTimelineProps {
  events: TimelineEvent[];
}

export function IndustryTimeline({ events }: IndustryTimelineProps) {
  return (
    <Card className="border-border/50 bg-card/80">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Clock className="h-5 w-5 text-primary" />
          行业编年史
        </CardTitle>
        <CardDescription>关键发展节点与转折时刻</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {events.map((event, index) => (
            <div key={`${event.year}-${event.title}`} className="relative flex gap-4 pb-8 last:pb-0">
              {index < events.length - 1 && (
                <div className="absolute left-[19px] top-8 h-full w-px bg-border" />
              )}
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-xs font-bold text-primary">
                {event.year.slice(2)}
              </div>
              <div className="pt-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-primary">{event.year}</span>
                  <span className="font-medium">{event.title}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

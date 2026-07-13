import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  delta?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "flat";
  className?: string;
}

export function KpiCard({ label, value, delta, icon: Icon, trend = "flat", className }: KpiCardProps) {
  const trendColor =
    trend === "up" ? "text-emerald-600" : trend === "down" ? "text-destructive" : "text-muted-foreground";
  return (
    <div className={cn("glass-panel relative overflow-hidden rounded-2xl p-5", className)}>
      <div className="flex items-start justify-between">
        <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
        {Icon && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/70">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="num font-display text-3xl font-semibold tracking-tight">{value}</span>
        {delta && <span className={cn("text-xs font-medium", trendColor)}>{delta}</span>}
      </div>
    </div>
  );
}

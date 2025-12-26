"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import React from "react";

type ParameterDisplayProps = {
  icon: LucideIcon;
  label: string;
  value: string | number;
  unit: string;
  variant?: "default" | "warning" | "danger";
  precision?: number;
};

export function ParameterDisplay({
  icon: Icon,
  label,
  value,
  unit,
  variant = "default",
  precision = 1,
}: ParameterDisplayProps) {
  const formattedValue = typeof value === "number" ? value.toFixed(precision) : value;

  const colorClasses = {
    default: "text-foreground",
    warning: "text-yellow-400",
    danger: "text-red-400",
  };

  return (
    <div className="flex items-center justify-between rounded-lg bg-card p-3 shadow-sm border border-transparent">
      <div className="flex items-center gap-3">
        <Icon
          className={cn(
            "h-6 w-6 text-muted-foreground",
            variant !== "default" && colorClasses[variant]
          )}
        />
        <span className="font-medium text-sm">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span
          className={cn(
            "font-mono text-xl font-bold tracking-tight",
            colorClasses[variant]
          )}
        >
          {formattedValue}
        </span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

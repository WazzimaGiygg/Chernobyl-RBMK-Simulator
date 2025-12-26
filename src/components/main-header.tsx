"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NuclearIcon, RadiationIcon } from "./icons";
import { cn } from "@/lib/utils";

type HeaderProps = {
  status: string;
  az5: () => void;
  isAz5Active: boolean;
  powerOutput: number;
  time: number;
};

export function MainHeader({ status, az5, isAz5Active, powerOutput, time }: HeaderProps) {
  const getStatusColor = () => {
    switch (status) {
      case "Nominal":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Starting":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Warning":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30 animate-pulse";
      case "Alarm":
      case "Exploded":
        return "bg-red-500/20 text-red-400 border-red-500/30 animate-pulse";
      case "Scram":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <header className="flex h-16 items-center justify-between border-b px-4 shrink-0">
      <div className="flex items-center gap-4">
        <NuclearIcon className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold tracking-tighter">
          RBMK-1000 Simulator
        </h1>
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden md:flex items-center gap-2 rounded-md border p-2 text-sm font-mono">
            <span>T+ {time.toFixed(1)}s</span>
        </div>
         <div className="hidden md:flex items-center gap-2 rounded-md border p-2 text-sm font-mono">
            <span>{powerOutput.toFixed(0)} MW</span>
        </div>
        <Badge variant="outline" className={cn("text-sm", getStatusColor())}>
          {status}
        </Badge>
        <Button
          variant="destructive"
          onClick={az5}
          className={cn(
            "w-28 h-10 text-lg font-bold shadow-md transition-all",
            "active:scale-95",
            isAz5Active || status === "Exploded" ? "animate-pulse opacity-50 cursor-not-allowed" : "hover:scale-105"
          )}
          disabled={isAz5Active || status === 'Exploded'}
        >
          <RadiationIcon className="mr-2 h-5 w-5" />
          AZ-5
        </Button>
      </div>
    </header>
  );
}

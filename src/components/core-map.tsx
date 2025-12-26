"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import React from "react";

type CoreMapProps = {
  temperature: number;
  powerOutput: number;
  status: string;
};

const MemoizedCoreMapGrid = React.memo(function CoreMapGrid({ temperature, status }: { temperature: number; status: string }) {
    const getCellColorStyle = (temp: number, index: number) => {
        if (status === 'Offline' || status === 'Exploded') {
            return { backgroundColor: status === 'Exploded' ? '#ff0000' : '#4a5568' };
        }

        const center = 20.5;
        const col = index % 41;
        const row = Math.floor(index / 41);
        const dist = Math.sqrt(Math.pow(col - center, 2) + Math.pow(row - center, 2));
        const normalizedDist = dist / center; 

        const tempAtCell = temp * (1.2 - normalizedDist * 0.4);

        const hue = 240 - Math.min(tempAtCell / 15, 1) * 240; // blue (240) to red (0)
        const saturation = status === 'Warning' || status === 'Alarm' ? 100 : 70;
        const lightness = 50 + Math.min(tempAtCell / 3000, 1) * 20;

        return { backgroundColor: `hsl(${hue}, ${saturation}%, ${lightness}%)` };
    };

    const coreMask = (i: number) => {
        const center = 20;
        const col = i % 41;
        const row = Math.floor(i / 41);
        const dist = Math.sqrt(Math.pow(col - center, 2) + Math.pow(row - center, 2));
        return dist < 20;
    };

    return (
        <div className="aspect-square w-full grid grid-cols-41 grid-rows-41 gap-px bg-background p-1 rounded-md">
        {Array.from({ length: 41 * 41 }).map((_, i) => (
            coreMask(i) ? (
                <div key={i} className="w-full h-full rounded-[1px]" style={getCellColorStyle(temperature, i)} />
            ) : <div key={i} />
        ))}
        </div>
    );
});


export function CoreMap({ temperature, powerOutput, status }: CoreMapProps) {
  return (
    <Card className="flex-grow flex flex-col">
      <CardHeader>
        <CardTitle>Reactor Core</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center">
        <div className={cn("w-full transition-all duration-500", status === 'Exploded' && 'animate-shake')}>
            <MemoizedCoreMapGrid temperature={temperature} status={status} />
        </div>
      </CardContent>
    </Card>
  );
}

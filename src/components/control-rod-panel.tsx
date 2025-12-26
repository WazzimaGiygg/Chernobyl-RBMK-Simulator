"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Button } from "./ui/button";

type ControlRodPanelProps = {
  controlRods: { id: number; position: number }[];
  setControlRodPosition: (id: number, position: number) => void;
  setAllControlRods: (position: number) => void;
  disabled: boolean;
};

export function ControlRodPanel({
  controlRods,
  setControlRodPosition,
  setAllControlRods,
  disabled,
}: ControlRodPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Control Rods</CardTitle>
        <CardDescription>Position (0% out, 100% in)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {controlRods.map((rod) => (
            <div key={rod.id} className="grid grid-cols-5 items-center gap-2">
              <Label htmlFor={`rod-${rod.id}`} className="col-span-1 text-xs">
                {`G${rod.id + 1}`}
              </Label>
              <Slider
                id={`rod-${rod.id}`}
                min={0}
                max={100}
                step={1}
                value={[rod.position]}
                onValueChange={(value) =>
                  setControlRodPosition(rod.id, value[0])
                }
                className="col-span-3"
                disabled={disabled}
              />
              <span className="col-span-1 text-right text-xs font-mono">
                {rod.position.toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => setAllControlRods(0)} disabled={disabled}>All Out</Button>
            <Button size="sm" variant="secondary" onClick={() => setAllControlRods(50)} disabled={disabled}>All 50%</Button>
            <Button size="sm" variant="secondary" onClick={() => setAllControlRods(100)} disabled={disabled}>All In</Button>
        </div>
      </CardContent>
    </Card>
  );
}

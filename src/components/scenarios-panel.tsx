"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import type { ScenarioKey } from "@/lib/constants";
import { SCENARIOS } from "@/lib/constants";

type ScenariosPanelProps = {
  triggerScenario: (scenario: ScenarioKey) => void;
};

export function ScenariosPanel({ triggerScenario }: ScenariosPanelProps) {
  const scenarioKeys = Object.keys(SCENARIOS) as ScenarioKey[];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Scenario Control</CardTitle>
        <CardDescription>Initiate a pre-defined state.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2">
        {scenarioKeys.map((key) => (
          <Button
            key={key}
            variant={key === "Chernobyl Test" ? "destructive" : "secondary"}
            onClick={() => triggerScenario(key)}
          >
            {key}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}

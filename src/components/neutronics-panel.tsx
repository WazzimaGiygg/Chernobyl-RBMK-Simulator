"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ParameterDisplay } from "./parameter-display";
import { Atom, BarChartHorizontalBig, Beaker } from "lucide-react";
import { MIN_ORM } from "@/lib/constants";

type NeutronicsPanelProps = {
  reactivity: number;
  xenonLevel: number;
  orm: number;
};

export function NeutronicsPanel({
  reactivity,
  xenonLevel,
  orm,
}: NeutronicsPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Neutronics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ParameterDisplay
          icon={Atom}
          label="Reactivity"
          value={reactivity}
          unit="pcm"
          precision={0}
          variant={reactivity > 500 ? "danger" : reactivity > 100 ? "warning" : "default"}
        />
        <ParameterDisplay
          icon={Beaker}
          label="Xenon-135"
          value={xenonLevel}
          unit="abs. units"
          precision={0}
          variant={xenonLevel > 300 ? "warning" : "default"}
        />
        <ParameterDisplay
          icon={BarChartHorizontalBig}
          label="ORM"
          value={orm}
          unit="equiv. rods"
          precision={0}
          variant={orm < MIN_ORM ? "danger" : "default"}
        />
      </CardContent>
    </Card>
  );
}

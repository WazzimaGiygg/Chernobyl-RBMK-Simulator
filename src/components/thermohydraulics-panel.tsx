"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ParameterDisplay } from "./parameter-display";
import { Droplets, Gauge } from "lucide-react";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { TurbineIcon } from "./icons";

type ThermohydraulicsPanelProps = {
  waterFlow: number;
  steamPressure: number;
  turbineRpm: number;
  pumps: { id: number; active: boolean }[];
  setPumpStatus: (id: number, active: boolean) => void;
  disabled: boolean;
};

export function ThermohydraulicsPanel({
  waterFlow,
  steamPressure,
  turbineRpm,
  pumps,
  setPumpStatus,
  disabled
}: ThermohydraulicsPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Thermohydraulics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ParameterDisplay
          icon={Droplets}
          label="Water Flow"
          value={waterFlow}
          unit="%"
          precision={0}
          variant={waterFlow < 50 ? "warning" : "default"}
        />
        <ParameterDisplay
          icon={Gauge}
          label="Steam Pressure"
          value={steamPressure}
          unit="atm"
          variant={steamPressure > 75 ? "danger" : steamPressure > 68 ? "warning" : "default"}
        />
        <ParameterDisplay
          icon={TurbineIcon}
          label="Turbine"
          value={turbineRpm}
          unit="RPM"
          precision={0}
        />
        <div className="pt-2">
            <h4 className="text-sm font-medium mb-2">Main Circulation Pumps</h4>
            <div className="grid grid-cols-4 gap-2">
                {pumps.map(pump => (
                    <div key={pump.id} className="flex flex-col items-center gap-2 rounded-md p-2 bg-card border">
                        <Label htmlFor={`pump-${pump.id}`} className="text-xs">MCP {pump.id}</Label>
                        <Switch
                            id={`pump-${pump.id}`}
                            checked={pump.active}
                            onCheckedChange={(checked) => setPumpStatus(pump.id, checked)}
                            disabled={disabled}
                        />
                    </div>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

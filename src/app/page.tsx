"use client";

import { MainHeader } from "@/components/main-header";
import { CoreMap } from "@/components/core-map";
import { ControlRodPanel } from "@/components/control-rod-panel";
import { ThermohydraulicsPanel } from "@/components/thermohydraulics-panel";
import { NeutronicsPanel } from "@/components/neutronics-panel";
import { ScenariosPanel } from "@/components/scenarios-panel";
import { useReactorSimulation } from "@/hooks/use-reactor-simulation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const simulation = useReactorSimulation();

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <MainHeader
        status={simulation.status}
        az5={simulation.actions.triggerAZ5}
        isAz5Active={simulation.az5Active}
        powerOutput={simulation.powerOutput}
        time={simulation.simulationTime}
      />
      <main className="flex-1 overflow-hidden p-2 md:p-4">
        <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-12">
          <div className="flex h-full flex-col gap-4 md:col-span-4 lg:col-span-3">
            <CoreMap
              temperature={simulation.coreTemperature}
              powerOutput={simulation.powerOutput}
              status={simulation.status}
            />
            <ControlRodPanel
              controlRods={simulation.controlRods}
              setControlRodPosition={simulation.actions.setControlRodPosition}
              setAllControlRods={simulation.actions.setAllControlRods}
              disabled={
                simulation.status === "Offline" || simulation.status === "Scram"
              }
            />
          </div>

          <div className="h-full overflow-hidden md:col-span-8 lg:col-span-9">
            <ScrollArea className="h-full pr-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
                <div className="flex flex-col gap-4">
                  <ThermohydraulicsPanel
                    waterFlow={simulation.waterFlow}
                    steamPressure={simulation.steamPressure}
                    turbineRpm={simulation.turbineRpm}
                    setPumpStatus={simulation.actions.setPumpStatus}
                    pumps={simulation.pumps}
                    disabled={simulation.status === "Offline"}
                  />
                  <NeutronicsPanel
                    reactivity={simulation.reactivity}
                    xenonLevel={simulation.xenonLevel}
                    orm={simulation.orm}
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <Card className="h-full min-h-[300px]">
                    <CardHeader>
                      <CardTitle>Event Log</CardTitle>
                    </CardHeader>
                    <CardContent className="h-full pb-4">
                      <ScrollArea className="h-64 lg:h-[calc(100%-4rem)]">
                        <div className="flex flex-col-reverse gap-1 pr-2">
                          {simulation.log.map((entry, i) => (
                            <p
                              key={i}
                              className="text-xs font-mono text-muted-foreground"
                            >
                              <span className="text-foreground/50 mr-2">{`T+${entry.time.toFixed(1)}s`}</span>
                              {entry.message}
                            </p>
                          ))}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                </div>
                 <div className="flex flex-col gap-4">
                    <ScenariosPanel triggerScenario={simulation.actions.triggerScenario} />
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import { useReducer, useEffect, useMemo, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import * as C from "@/lib/constants";

type ReactorState = {
  simulationTime: number;
  status: "Offline" | "Starting" | "Nominal" | "Warning" | "Alarm" | "Scram" | "Exploded";
  powerOutput: number; // MW
  reactivity: number; // pcm
  coreTemperature: number; // °C
  waterFlow: number; // %
  steamPressure: number; // atm
  xenonLevel: number; // arbitrary units
  orm: number; // a.u.
  controlRods: { id: number; position: number }[];
  pumps: { id: number; active: boolean }[];
  az5Active: boolean;
  az5TriggeredTime: number;
  log: { time: number; message: string }[];
  turbineRpm: number;
};

type Action =
  | { type: "TICK" }
  | { type: "SET_CONTROL_ROD"; payload: { id: number; position: number } }
  | { type: "SET_ALL_CONTROL_RODS"; payload: { position: number } }
  | { type: "SET_PUMP_STATUS"; payload: { id: number; active: boolean } }
  | { type: "TRIGGER_AZ5" }
  | { type: "TRIGGER_SCENARIO"; payload: C.ScenarioKey };

const initialState: ReactorState = {
  simulationTime: 0,
  status: "Offline",
  powerOutput: 0,
  reactivity: -5000,
  coreTemperature: 20,
  waterFlow: 0,
  steamPressure: 1,
  xenonLevel: 10,
  orm: 20,
  controlRods: Array.from({ length: C.CONTROL_ROD_GROUPS }, (_, i) => ({
    id: i,
    position: 100,
  })),
  pumps: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, active: false })),
  az5Active: false,
  az5TriggeredTime: -1,
  log: [{ time: 0, message: "Reactor offline. Systems nominal." }],
  turbineRpm: 0,
};

const reducer = (state: ReactorState, action: Action): ReactorState => {
  switch (action.type) {
    case "TICK": {
      let newState = { ...state, simulationTime: state.simulationTime + C.SIMULATION_TICK_RATE / 1000 };

      // Calculate effects on reactivity
      const avgRodPosition = newState.controlRods.reduce((sum, rod) => sum + rod.position, 0) / newState.controlRods.length;
      const rodReactivity = (100 - avgRodPosition) * C.ROD_REACTIVITY_WORTH / 100;
      const xenonReactivity = -newState.xenonLevel * C.XENON_REACTIVITY_WORTH;
      const tempReactivity = (newState.coreTemperature - C.NOMINAL_TEMP) * C.TEMPERATURE_COEFFICIENT;
      
      const isBoiling = newState.coreTemperature > C.BOILING_POINT && newState.powerOutput > 0;
      const voidEffect = isBoiling ? Math.max(0, (newState.coreTemperature - C.BOILING_POINT)) * C.VOID_COEFFICIENT * (1 - newState.waterFlow / 100) : 0;
      
      let totalReactivity = rodReactivity + xenonReactivity + tempReactivity + voidEffect;

      // AZ-5 Graphite Tip Effect
      if (newState.az5Active && newState.simulationTime - newState.az5TriggeredTime < C.GRAPHITE_TIP_DURATION && avgRodPosition < 20) {
        totalReactivity += C.GRAPHITE_TIP_REACTIVITY;
        if(newState.simulationTime - newState.az5TriggeredTime < C.SIMULATION_TICK_RATE / 1000 * 2) {
          newState.log = [{ time: newState.simulationTime, message: "WARNING: Graphite tip effect causing positive reactivity surge!" }, ...newState.log];
        }
      }
      
      newState.reactivity = totalReactivity;

      // Power Output
      if (newState.status !== 'Offline' && newState.status !== 'Exploded' && newState.status !== 'Scram') {
        const powerChangeFactor = 1 + (totalReactivity / 100000) * (C.SIMULATION_TICK_RATE / 1000);
        newState.powerOutput = Math.max(0, newState.powerOutput * powerChangeFactor);
      } else if (newState.status === 'Scram') {
         newState.powerOutput *= 0.95;
         if (newState.powerOutput < 1) newState.powerOutput = 0;
      }
      
      // Temperature
      const heatFromPower = newState.powerOutput * C.POWER_TO_HEAT;
      const heatRemoved = newState.waterFlow / 100 * newState.coreTemperature * C.HEAT_REMOVAL_FACTOR;
      newState.coreTemperature += (heatFromPower - heatRemoved) * (C.SIMULATION_TICK_RATE / 1000);
      newState.coreTemperature = Math.max(20, newState.coreTemperature);

      // Water Flow & Pumps
      const activePumps = newState.pumps.filter(p => p.active).length;
      newState.waterFlow = Math.min(100, activePumps * (100 / C.MAX_PUMPS));
      
      // Steam Pressure & Turbines
      if (newState.coreTemperature > C.BOILING_POINT) {
        newState.steamPressure += (newState.coreTemperature - C.BOILING_POINT) * 0.01;
      } else {
        newState.steamPressure = Math.max(1, newState.steamPressure * 0.99);
      }
      newState.steamPressure = Math.max(1, newState.steamPressure);
      newState.turbineRpm = Math.max(0, (newState.steamPressure -1) * 200);


      // Xenon Poisoning
      const xenonProduction = newState.powerOutput * C.XENON_PRODUCTION_FACTOR;
      const xenonDecay = newState.xenonLevel * C.XENON_DECAY_FACTOR;
      newState.xenonLevel += (xenonProduction - xenonDecay) * (C.SIMULATION_TICK_RATE / 1000);
      newState.xenonLevel = Math.max(0, newState.xenonLevel);

      // ORM
      const ormValue = C.CONTROL_ROD_GROUPS * 10 - newState.controlRods.filter(r => r.position < 95).length;
      newState.orm = ormValue;
      
      // Status update
      if (newState.coreTemperature > C.EXPLOSION_TEMP || newState.powerOutput > C.EXPLOSION_POWER) {
        if (newState.status !== 'Exploded') {
            newState.log = [{ time: newState.simulationTime, message: "REACTOR CORE EXPLODED" }, ...newState.log];
        }
        newState.status = 'Exploded';
        newState.powerOutput = 0;
        newState.coreTemperature = 5000;

      } else if (newState.coreTemperature > C.ALARM_TEMP || newState.powerOutput > C.MAX_POWER_ALARM) {
        if (newState.status !== 'Alarm') {
            newState.log = [{ time: newState.simulationTime, message: "ALARM: Core temperature or power critical" }, ...newState.log];
        }
        newState.status = 'Alarm';
      } else if (newState.orm < C.MIN_ORM || newState.powerOutput > C.MAX_POWER_NOMINAL) {
         if (newState.status !== 'Warning' && newState.status !== 'Alarm') {
            newState.log = [{ time: newState.simulationTime, message: "WARNING: Operating parameters out of nominal range" }, ...newState.log];
        }
        if (newState.status !== 'Alarm') newState.status = 'Warning';
      } else if (newState.powerOutput > 10 && newState.status !== 'Exploded' && newState.status !== 'Scram' && newState.status !== 'Alarm') {
        newState.status = 'Nominal';
      }
      
      if (newState.az5Active) {
         const newRods = newState.controlRods.map(rod => ({ ...rod, position: Math.min(100, rod.position + C.ROD_INSERTION_SPEED * (C.SIMULATION_TICK_RATE / 1000)) }));
         newState.controlRods = newRods;
         if (newRods.every(r => r.position === 100)) {
            newState.az5Active = false;
            newState.status = 'Scram';
            newState.log = [{ time: newState.simulationTime, message: "All control rods inserted. Reactor in SCRAM state." }, ...newState.log];
         }
      }

      return newState;
    }
    case "SET_CONTROL_ROD": {
        if (state.az5Active || state.status === 'Exploded') return state;
        const newRods = state.controlRods.map(rod => rod.id === action.payload.id ? { ...rod, position: action.payload.position } : rod);
        const newStatus = state.powerOutput < 10 ? "Starting" : state.status;
        return { ...state, controlRods: newRods, status: newStatus };
    }
    case "SET_ALL_CONTROL_RODS": {
      if (state.az5Active || state.status === 'Exploded') return state;
      const newRods = state.controlRods.map(rod => ({ ...rod, position: action.payload.position }));
      const newStatus = state.powerOutput < 10 ? "Starting" : state.status;
      return { ...state, controlRods: newRods, status: newStatus };
    }
    case "SET_PUMP_STATUS": {
        if (state.status === 'Exploded') return state;
        const newPumps = state.pumps.map(pump => pump.id === action.payload.id ? { ...pump, active: action.payload.active } : pump);
        const newStatus = state.powerOutput < 10 ? "Starting" : state.status;
        return { ...state, pumps: newPumps, status: newStatus };
    }
    case "TRIGGER_AZ5": {
      if (state.az5Active || state.status === 'Exploded') return state;
      return {
        ...state,
        az5Active: true,
        az5TriggeredTime: state.simulationTime,
        status: 'Scram',
        log: [{ time: state.simulationTime, message: "EMERGENCY: AZ-5 (SCRAM) button activated!" }, ...state.log]
      };
    }
    case "TRIGGER_SCENARIO": {
        let scenarioState = C.SCENARIOS[action.payload];
        let newLog = [{ time: state.simulationTime, message: `SCENARIO: ${action.payload} initiated.` }, ...state.log];
        if (action.payload === 'Chernobyl Test') {
            scenarioState.xenonLevel = state.xenonLevel > 150 ? state.xenonLevel : 150;
        }

        return {
            ...state,
            ...scenarioState,
            log: newLog,
        };
    }
    default:
      return state;
  }
};

export const useReactorSimulation = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
      dispatch({ type: "TICK" });
    }, C.SIMULATION_TICK_RATE);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (state.status === "Alarm") {
      toast({
        variant: "destructive",
        title: "REACTOR ALARM",
        description: "Critical parameters exceeded. Immediate action required.",
      });
    } else if (state.status === 'Exploded') {
        toast({
            variant: "destructive",
            title: "CORE MELTDOWN",
            description: "REACTOR HAS EXPLODED. R.B.M.K.",
        });
    }
  }, [state.status, toast]);
  
  const actions = useMemo(() => ({
    setControlRodPosition: (id: number, position: number) => dispatch({ type: 'SET_CONTROL_ROD', payload: { id, position } }),
    setAllControlRods: (position: number) => dispatch({ type: 'SET_ALL_CONTROL_RODS', payload: { position } }),
    setPumpStatus: (id: number, active: boolean) => dispatch({ type: 'SET_PUMP_STATUS', payload: { id, active } }),
    triggerAZ5: () => dispatch({ type: 'TRIGGER_AZ5' }),
    triggerScenario: (scenario: C.ScenarioKey) => dispatch({ type: 'TRIGGER_SCENARIO', payload: scenario }),
  }), []);

  return { ...state, actions };
};

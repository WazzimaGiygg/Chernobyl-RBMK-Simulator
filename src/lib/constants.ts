export const SIMULATION_TICK_RATE = 500; // ms

export const CONTROL_ROD_GROUPS = 12;
export const ROD_INSERTION_SPEED = 18; // % per second

// Reactivity Coefficients (in pcm)
export const ROD_REACTIVITY_WORTH = -1000;
export const XENON_REACTIVITY_WORTH = -30;
export const TEMPERATURE_COEFFICIENT = 0.5; // Positive temp coefficient
export const VOID_COEFFICIENT = 20; // Positive void coefficient

// AZ-5 / SCRAM
export const GRAPHITE_TIP_DURATION = 3; // seconds
export const GRAPHITE_TIP_REACTIVITY = 1500; // pcm

// Thermal
export const NOMINAL_TEMP = 280; // °C
export const BOILING_POINT = 284; // °C
export const POWER_TO_HEAT = 0.5; // Arbitrary conversion
export const HEAT_REMOVAL_FACTOR = 1.1; // Arbitrary conversion

// Safety limits
export const MAX_POWER_NOMINAL = 3200; // MW
export const MAX_POWER_ALARM = 3800; // MW
export const EXPLOSION_POWER = 45000; // MW
export const ALARM_TEMP = 1000; // °C
export const EXPLOSION_TEMP = 2500; // °C
export const MIN_ORM = 15; // Minimum operational reactivity margin

// Xenon
export const XENON_PRODUCTION_FACTOR = 0.0002;
export const XENON_DECAY_FACTOR = 0.005;

// Pumps
export const MAX_PUMPS = 8;

// Scenarios
export type ScenarioKey = 'Cold Shutdown' | 'Nominal Power' | 'Power Surge' | 'Loss of Coolant' | 'Turbine Trip' | 'Chernobyl Test';

export const SCENARIOS: Record<ScenarioKey, any> = {
    'Cold Shutdown': {
        status: "Offline",
        powerOutput: 0,
        coreTemperature: 20,
        controlRods: Array.from({ length: CONTROL_ROD_GROUPS }, (_, i) => ({ id: i, position: 100 })),
        pumps: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, active: false })),
        xenonLevel: 10,
    },
    'Nominal Power': {
        status: "Nominal",
        powerOutput: 3200,
        coreTemperature: 285,
        controlRods: Array.from({ length: CONTROL_ROD_GROUPS }, (_, i) => ({ id: i, position: 50 })),
        pumps: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, active: true })),
        xenonLevel: 250,
    },
    'Power Surge': {
        powerOutput: 3500,
        coreTemperature: 400,
        status: "Warning",
    },
    'Loss of Coolant': {
        pumps: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, active: i < 2 })),
        status: "Warning",
    },
    'Turbine Trip': {
        steamPressure: 80,
        turbineRpm: 0,
        status: "Warning",
    },
    'Chernobyl Test': {
        powerOutput: 200,
        coreTemperature: 260,
        controlRods: Array.from({ length: CONTROL_ROD_GROUPS }, (_, i) => ({ id: i, position: 5 })),
        pumps: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, active: true })),
        xenonLevel: 200, // Will be higher if run after nominal
        orm: 8,
        status: "Warning",
    }
};

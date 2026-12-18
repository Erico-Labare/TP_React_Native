import * as Battery from "expo-battery";

export const useBattery = () => {
  const rawLevel = Battery.useBatteryLevel();
  const batteryState = Battery.useBatteryState();
  const lowPowerMode = Battery.useLowPowerMode();

  const batteryLevel = rawLevel >= 0 ? rawLevel : null;
  const enCharge =
    batteryState === Battery.BatteryState.CHARGING ||
    batteryState === Battery.BatteryState.FULL;
  const modeEco =
    lowPowerMode ||
    (batteryLevel !== null &&
      batteryLevel < 0.2 &&
      batteryState !== Battery.BatteryState.UNKNOWN &&
      !enCharge);

  return {
    batteryLevel,
    batteryState,
    enCharge,
    chargingStatusKnown: batteryState !== Battery.BatteryState.UNKNOWN,
    modeEco,
    photoQuality: modeEco ? 0.3 : 0.8,
    flashMode: modeEco ? ("off" as const) : ("auto" as const),
  };
};
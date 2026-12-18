import { StyleSheet, Text, View } from "react-native";

interface BatteryIndicatorProps {
  percentage: number | null;
  charging: boolean | null;
  ecoMode: boolean;
}

const BatteryIndicator = ({ percentage, charging, ecoMode }: BatteryIndicatorProps) => (
  <View style={styles.container}>
    <View style={styles.copy}>
      <Text style={styles.title}>
        {percentage === null ? "Batterie indisponible" : `Batterie ${percentage} %`}
      </Text>
      <Text style={styles.subtitle}>
        {charging === null ? "État de charge inconnu" : charging ? "En charge" : "Sur batterie"}
        {ecoMode ? " · Mode économie" : " · Qualité standard"}
      </Text>
    </View>
    <Text style={[styles.icon, ecoMode && styles.ecoIcon]}>{ecoMode ? "◒" : "▰"}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    minHeight: 62,
    marginHorizontal: 18,
    marginTop: 12,
    marginBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: "#1B1C21",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  copy: { gap: 3 },
  title: { color: "#F6F6F7", fontSize: 13, fontWeight: "700" },
  subtitle: { color: "#9A9BA4", fontSize: 11 },
  icon: { color: "#7EE0B3", fontSize: 23 },
  ecoIcon: { color: "#F5C96B" },
});

export default BatteryIndicator;
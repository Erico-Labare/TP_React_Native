import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import type { CameraType } from "expo-camera";

interface CameraControlsProps {
  facing: CameraType;
  ready: boolean;
  capturing: boolean;
  torchEnabled: boolean;
  onToggleTorch: () => void;
  disabled: boolean;
  onToggleCamera: () => void;
  onTakePhoto: () => void;
}

const CameraControls = ({
  facing,
  ready,
  capturing,
  torchEnabled,
  onToggleTorch,
  disabled,
  onToggleCamera,
  onTakePhoto,
}: CameraControlsProps) => (
  <View style={styles.container}>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Changer de caméra"
      onPress={onToggleCamera}
      style={({ pressed }) => [styles.sideButton, pressed && styles.pressed]}
    >
      <Text style={styles.sideIcon}>↻</Text>
      <Text style={styles.sideLabel}>{facing === "back" ? "Arrière" : "Avant"}</Text>
    </Pressable>

    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Prendre une photo"
      disabled={!ready || capturing}
      onPress={onTakePhoto}
      style={({ pressed }) => [
        styles.shutterOuter,
        (!ready || capturing) && styles.disabled,
        pressed && ready && styles.pressed,
      ]}
    >
      {capturing ? <ActivityIndicator color="#101114" /> : <View style={styles.shutterInner} />}
    </Pressable>

    <Pressable
      accessibilityRole="button"
      accessibilityLabel={torchEnabled ? "Éteindre la lampe" : "Allumer la lampe"}
      disabled={disabled}
      onPress={onToggleTorch}
      style={({ pressed }) => [
        styles.torchButton,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text style={styles.sideIcon}>{torchEnabled ? "☼" : "✦"}</Text>
      <Text style={styles.sideLabel}>
        {torchEnabled ? "Éteindre la lampe" : "Allumer la lampe"}
      </Text>
      <Text style={styles.statusLabel}>{ready ? "Prêt" : "Préparation"}</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  container: {
    minHeight: 112,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#101114",
  },
  sideButton: { width: 76, alignItems: "center", justifyContent: "center" },
  torchButton: { width: 112, alignItems: "center", justifyContent: "center" },
  sideIcon: { color: "#F8F8F8", fontSize: 28, lineHeight: 34 },
  sideLabel: { color: "#A5A6AE", fontSize: 10, marginTop: 2, textAlign: "center" },
  statusLabel: { color: "#777983", fontSize: 9, marginTop: 2 },
  shutterOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: "#F7F7F8",
    alignItems: "center",
    justifyContent: "center",
  },
  shutterInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#F7F7F8" },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.42 },
});

export default CameraControls;
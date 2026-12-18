import { Pressable, StyleSheet, Text, View } from "react-native";

interface PermissionScreenProps {
  canAskAgain: boolean;
  onRequestPermission: () => void;
  onOpenSettings: () => void;
}

const PermissionScreen = ({
  canAskAgain,
  onRequestPermission,
  onOpenSettings,
}: PermissionScreenProps) => (
  <View style={styles.container}>
    <Text style={styles.eyebrow}>PHOTOLAB</Text>
    <Text style={styles.icon}>◎</Text>
    <Text style={styles.title}>Votre caméra{`\n`}vous attend</Text>
    <Text style={styles.description}>
      Autorisez l’accès à la caméra pour prendre et conserver vos photos sur cet appareil.
    </Text>
    <Pressable
      accessibilityRole="button"
      onPress={canAskAgain ? onRequestPermission : onOpenSettings}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.buttonLabel}>{canAskAgain ? "Autoriser la caméra" : "Ouvrir les réglages"}</Text>
    </Pressable>
    {!canAskAgain && <Text style={styles.help}>L’autorisation a été refusée. Vous pouvez la modifier dans les réglages du téléphone.</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 32, alignItems: "center", justifyContent: "center", backgroundColor: "#101114" },
  eyebrow: { color: "#7EE0B3", fontSize: 11, letterSpacing: 4, fontWeight: "700" },
  icon: { color: "#EDEDF0", fontSize: 74, marginTop: 30, marginBottom: 16 },
  title: { color: "#F8F8F9", fontSize: 32, lineHeight: 38, fontWeight: "800", textAlign: "center" },
  description: { color: "#A5A6AE", fontSize: 14, lineHeight: 22, textAlign: "center", marginTop: 14, maxWidth: 300 },
  button: { marginTop: 28, borderRadius: 14, paddingHorizontal: 24, paddingVertical: 15, backgroundColor: "#7EE0B3" },
  buttonLabel: { color: "#101114", fontSize: 14, fontWeight: "800" },
  help: { color: "#8E8F98", fontSize: 12, lineHeight: 18, textAlign: "center", marginTop: 14, maxWidth: 300 },
  pressed: { opacity: 0.75 },
});

export default PermissionScreen;
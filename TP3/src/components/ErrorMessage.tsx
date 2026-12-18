import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

const ErrorMessage = ({
  message,
  onRetry,
}: ErrorMessageProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icone}>⚠️</Text>

      <Text style={styles.titre}>
        Une erreur est survenue
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      <TouchableOpacity
        style={styles.bouton}
        onPress={onRetry}
      >
        <Text style={styles.boutonTexte}>
          Réessayer
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  icone: {
    fontSize: 45,
    marginBottom: 15,
  },

  titre: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#DC2626",
    marginBottom: 10,
  },

  message: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 20,
  },

  bouton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
  },

  boutonTexte: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});

export default ErrorMessage;

import React, { useState } from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import { useUsers } from "../hooks/useUsers";
import { useFavoris } from "../context/FavorisContext";

import UserCard from "../components/UserCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

// En-tête : récupère directement le contexte des favoris
const Header = ({
  afficherFavoris,
  changerFiltre,
}: {
  afficherFavoris: boolean;
  changerFiltre: () => void;
}) => {
  const { favoris } = useFavoris();

  return (
    <View style={styles.header}>
      <Text style={styles.titre}>
        📒 Mon Annuaire
      </Text>

      <Text style={styles.compteur}>
        Favoris : {favoris.length}
      </Text>

      <TouchableOpacity
        style={styles.boutonFiltre}
        onPress={changerFiltre}
      >
        <Text style={styles.boutonFiltreTexte}>
          {afficherFavoris
            ? "Afficher tous les utilisateurs"
            : "Afficher les favoris seulement"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const HomeScreen = () => {
  const {
    users,
    loading,
    refreshing,
    erreur,
    reessayer,
    actualiser,
  } = useUsers();

  const { favoris } = useFavoris();

  const [afficherFavoris, setAfficherFavoris] =
    useState(false);

  // Filtrer les utilisateurs selon les favoris
  const utilisateursAffiches = afficherFavoris
    ? users.filter((user) => favoris.includes(user.id))
    : users;

  const changerFiltre = () => {
    setAfficherFavoris((ancienEtat) => !ancienEtat);
  };

  // Chargement initial
  if (loading && users.length === 0) {
    return <Loading />;
  }

  // Erreur lors du premier chargement
  if (erreur && users.length === 0) {
    return (
      <ErrorMessage
        message={erreur}
        onRetry={reessayer}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {erreur && (
        <Text style={styles.erreurActualisation}>
          {erreur}
        </Text>
      )}

      <FlatList
        data={utilisateursAffiches}
        keyExtractor={(item) => item.id.toString()}

        renderItem={({ item }) => (
          <UserCard user={item} />
        )}

        ListHeaderComponent={
          <Header
            afficherFavoris={afficherFavoris}
            changerFiltre={changerFiltre}
          />
        }

        ListEmptyComponent={
          <View style={styles.vide}>
            <Text style={styles.texteVide}>
              {afficherFavoris
                ? "⭐ Aucun favori pour le moment."
                : "Aucun utilisateur disponible."}
            </Text>
          </View>
        }

        refreshing={refreshing}
        onRefresh={actualiser}

        contentContainerStyle={styles.liste}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  liste: {
    paddingBottom: 20,
    flexGrow: 1,
  },

  header: {
    backgroundColor: "#2563EB",
    padding: 25,
    paddingTop: 35,
    marginBottom: 15,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },

  titre: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },

  compteur: {
    fontSize: 17,
    color: "#DBEAFE",
    marginBottom: 18,
  },

  boutonFiltre: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  boutonFiltreTexte: {
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 14,
  },

  vide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },

  texteVide: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
  },

  erreurActualisation: {
    color: "#DC2626",
    backgroundColor: "#FEE2E2",
    padding: 12,
    textAlign: "center",
  },
});

export default HomeScreen;

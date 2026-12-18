import React from "react";

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import { User } from "../types/User";
import { useFavoris } from "../context/FavorisContext";

interface UserCardProps {
    user: User;
}

const UserCard = ({ user }: UserCardProps) => {
    const { toggleFavori, isFavori } = useFavoris();

    const favori = isFavori(user.id);

    return (
        <View style={styles.card}>
            <View style={styles.informations}>
                <Text style={styles.nom}>{user.name}</Text>

                <Text style={styles.email}>{user.email}</Text>

                <Text style={styles.telephone}>
                    Téléphone : {user.phone}
                </Text>

                <Text style={styles.entreprise}>
                    Entreprise : {user.company.name}
                </Text>
            </View>

            <TouchableOpacity
                style={styles.boutonFavori}
                onPress={() => toggleFavori(user.id)}
                accessibilityRole="button"
                accessibilityLabel={
                    favori
                        ? `Retirer ${user.name} des favoris`
                        : `Ajouter ${user.name} aux favoris`
                }
            >
                <Text style={styles.etoile}>
                    {favori ? "★" : "☆"}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: 16,
        marginVertical: 7,
        padding: 16,
        borderRadius: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },

    informations: {
        flex: 1,
        marginRight: 10,
    },

    nom: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#1E293B",
        marginBottom: 5,
    },

    email: {
        fontSize: 14,
        color: "#2563EB",
        marginBottom: 5,
    },

    telephone: {
        fontSize: 13,
        color: "#64748B",
        marginBottom: 4,
    },

    entreprise: {
        fontSize: 13,
        color: "#64748B",
    },

    boutonFavori: {
        padding: 8,
    },

    etoile: {
        fontSize: 30,
        color: "#F59E0B",
    },
});

export default UserCard;

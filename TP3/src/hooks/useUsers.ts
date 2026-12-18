import { useCallback, useEffect, useState } from "react";
import { getUsers } from "../api/usersApi";
import { User } from "../types/User";

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const chargerUsers = useCallback(async (refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setErreur(null);

    try {
      const donnees = await getUsers();
      setUsers(donnees);
    } catch (error) {
      console.error("Erreur API :", error);

      setErreur(
        "Impossible de récupérer les utilisateurs. Vérifiez votre connexion Internet."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Chargement initial
  useEffect(() => {
    chargerUsers();
  }, [chargerUsers]);

  // Réessayer après une erreur
  const reessayer = () => {
    chargerUsers();
  };

  // Actualiser la liste
  const actualiser = () => {
    chargerUsers(true);
  };

  return {
    users,
    loading,
    refreshing,
    erreur,
    reessayer,
    actualiser,
  };
};

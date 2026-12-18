import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

interface FavorisContextType {
  favoris: number[];
  toggleFavori: (id: number) => void;
  isFavori: (id: number) => boolean;
}

interface FavorisProviderProps {
  children: ReactNode;
}

const FavorisContext = createContext<FavorisContextType | undefined>(
  undefined
);

export const FavorisProvider = ({
  children,
}: FavorisProviderProps) => {
  const [favoris, setFavoris] = useState<number[]>([]);
  const [initialisationTerminee, setInitialisationTerminee] =
    useState(false);

  // Charger les favoris sauvegardés au démarrage
  useEffect(() => {
    const chargerFavoris = async () => {
      try {
        const donnees = await AsyncStorage.getItem("favoris");

        if (donnees !== null) {
          const favorisSauvegardes: unknown = JSON.parse(donnees);

          if (
            Array.isArray(favorisSauvegardes) &&
            favorisSauvegardes.every(
              (id) => typeof id === "number"
            )
          ) {
            setFavoris(favorisSauvegardes);
          }
        }
      } catch (error) {
        console.error("Erreur de chargement des favoris :", error);
      } finally {
        setInitialisationTerminee(true);
      }
    };

    chargerFavoris();
  }, []);

  // Sauvegarder les favoris à chaque modification
  useEffect(() => {
    if (!initialisationTerminee) return;

    const sauvegarderFavoris = async () => {
      try {
        await AsyncStorage.setItem(
          "favoris",
          JSON.stringify(favoris)
        );
      } catch (error) {
        console.error("Erreur de sauvegarde :", error);
      }
    };

    sauvegarderFavoris();
  }, [favoris, initialisationTerminee]);

  // Ajouter ou supprimer un favori
  const toggleFavori = (id: number) => {
    setFavoris((anciensFavoris) => {
      if (anciensFavoris.includes(id)) {
        return anciensFavoris.filter(
          (favori) => favori !== id
        );
      }

      return [...anciensFavoris, id];
    });
  };

  // Vérifier si un utilisateur est favori
  const isFavori = (id: number): boolean => {
    return favoris.includes(id);
  };

  return (
    <FavorisContext.Provider
      value={{
        favoris,
        toggleFavori,
        isFavori,
      }}
    >
      {children}
    </FavorisContext.Provider>
  );
};

// Hook personnalisé
export const useFavoris = (): FavorisContextType => {
  const context = useContext(FavorisContext);

  if (context === undefined) {
    throw new Error(
      "useFavoris doit être utilisé dans un FavorisProvider"
    );
  }

  return context;
};

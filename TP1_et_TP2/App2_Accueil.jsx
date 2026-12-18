import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  Pressable,
} from 'react-native';

import produits from './App2_Produits';
import styles from './App2_Styles';

export default function App2_Accueil({ navigation }) {
  const [recherche, setRecherche] = useState('');

  const produitsFiltres = produits.filter(produit =>
    produit.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <View style={styles.accueil}>

      <View style={styles.navigation}>
        <Button
          title="Profil"
          onPress={() => navigation.navigate('Profil')}
        />

        <Button
          title="Inscription"
          onPress={() => navigation.navigate('Inscription')}
        />
      </View>

      <Text style={styles.titre}>Nos produits</Text>

      <TextInput
        style={styles.input}
        placeholder="Rechercher un produit..."
        value={recherche}
        onChangeText={setRecherche}
      />

      <FlatList
        data={produitsFiltres}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text>Aucun produit trouvé.</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.produit}
            onPress={() =>
              navigation.navigate('Détails', {
                produit: item,
              })
            }
          >
            <Text style={styles.produitNom}>
              {item.nom}
            </Text>

            <Text>{item.prix} €</Text>
          </Pressable>
        )}
      />

    </View>
  );
}
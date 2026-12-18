import React from 'react';

import {
  View,
  Text,
} from 'react-native';

import styles from './App2_Styles';

export default function App2_Details({ route }) {
  const { produit } = route.params;

  return (
    <View style={styles.container}>

      <View style={styles.carte}>

        <Text style={styles.titre}>
          {produit.nom}
        </Text>

        <Text style={styles.prix}>
          Prix : {produit.prix} €
        </Text>

        <Text style={styles.description}>
          {produit.description}
        </Text>

      </View>

    </View>
  );
}
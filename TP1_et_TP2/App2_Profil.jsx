import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
} from 'react-native';

import styles from './App2_Styles';

export default function App2_Profil() {
  return (
    <View style={styles.container}>

      <View style={styles.carte}>

        <Image
          source={{ uri: 'https://picsum.photos/200' }}
          style={styles.photo}
        />

        <Text style={styles.nom}>
          Jean Dupont
        </Text>

        <Text style={styles.formation}>
          Formation React Native
        </Text>

        <View style={styles.actions}>

          <Pressable
            style={styles.action}
            onPress={() => console.log('Appeler')}
          >
            <Text>Appeler</Text>
          </Pressable>

          <Pressable
            style={styles.action}
            onPress={() => console.log('Message')}
          >
            <Text>Message</Text>
          </Pressable>

          <Pressable
            style={styles.action}
            onPress={() => console.log('Suivre')}
          >
            <Text>Suivre</Text>
          </Pressable>

        </View>

      </View>

    </View>
  );
}
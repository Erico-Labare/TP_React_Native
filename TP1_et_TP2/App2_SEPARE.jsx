import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Accueil from './App2_Accueil';
import Profil from './App2_Profil';
import Inscription from './App2_Inscription';
import Details from './App2_Details';

// Ici on essayai de faire le TP2

const Stack = createNativeStackNavigator();

export default function App2_Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Accueil"
          component={Accueil}
          options={{ title: 'Accueil' }}
        />

        <Stack.Screen
          name="Profil"
          component={Profil}
          options={{ title: 'Mon profil' }}
        />

        <Stack.Screen
          name="Inscription"
          component={Inscription}
          options={{ title: 'Inscription' }}
        />

        <Stack.Screen
          name="Détails"
          component={Details}
          options={({ route }) => ({
            title: route.params.produit.nom,
          })}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
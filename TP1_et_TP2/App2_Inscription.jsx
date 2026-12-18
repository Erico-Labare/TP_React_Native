import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
} from 'react-native';

import styles from './App2_Styles';

export default function App2_Inscription() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');

  const [message, setMessage] = useState('');
  const [succes, setSucces] = useState(false);

  const valider = () => {
    if (
      nom.trim() === '' ||
      email.trim() === '' ||
      motDePasse.trim() === ''
    ) {
      setMessage('Veuillez remplir tous les champs.');
      setSucces(false);
    } else {
      setMessage(`Bienvenue, ${nom} !`);
      setSucces(true);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.formulaire}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={styles.titre}>Inscription</Text>

      <TextInput
        style={styles.input}
        placeholder="Nom"
        value={nom}
        onChangeText={setNom}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        value={motDePasse}
        onChangeText={setMotDePasse}
        secureTextEntry
      />

      <Button
        title="Valider"
        onPress={valider}
      />

      {message !== '' && (
        <Text style={succes ? styles.succes : styles.erreur}>
          {message}
        </Text>
      )}

    </ScrollView>
  );
}
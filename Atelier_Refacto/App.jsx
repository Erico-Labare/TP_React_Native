import React, { useState } from 'react';
import {
  Alert,
  StatusBar,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import RootNavigator from './src/navigation/RootNavigator.jsx';
import { styles } from './src/theme';

const INITIAL_CLIENTS = [
  {
    id: '1',
    name: 'Camille Laurent',
    company: 'TechSolutions France',
    email: 'camille@techsolutions.fr',
    phone: '+33 6 12 34 56 78',
    status: 'Actif',
    revenue: '12 500 €',
    notes: 'Contrat annuel renouvelé. Intéressée par le module mobile.',
  },
  {
    id: '2',
    name: 'Lucas Moreau',
    company: 'LogiExpress',
    email: 'l.moreau@logiexpress.com',
    phone: '+33 6 98 76 54 32',
    status: 'Prospect',
    revenue: '4 800 €',
    notes: 'Devis envoyé mardi dernier. Relance prévue vendredi.',
  },
  {
    id: '3',
    name: 'Élodie Bernard',
    company: 'Studio Créatif',
    email: 'elodie@studiocreatif.io',
    phone: '+33 7 45 67 89 10',
    status: 'Actif',
    revenue: '8 200 €',
    notes: 'Paiements réguliers. Besoin d’une refonte UI en Q2.',
  },
];

function AuthScreen({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('demo@entreprise.com');
  const [password, setPassword] = useState('123456');

  const handleSubmit = () => {
    if (
      !email.trim() ||
      !password.trim() ||
      (isRegister && !fullName.trim())
    ) {
      Alert.alert('Champs requis', 'Veuillez remplir tous les champs.');
      return;
    }

    onLogin({
      name: isRegister ? fullName.trim() : 'Thomas Mercier',
      email: email.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.authContainer}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.authCard}>
        <View style={styles.logoBadge}>
          <Ionicons name="briefcase" size={32} color="#2563EB" />
        </View>

        <Text style={styles.authTitle}>
          {isRegister ? 'Créer un compte' : 'Connexion CRM'}
        </Text>

        <Text style={styles.authSubtitle}>
          {isRegister
            ? 'Inscrivez-vous pour gérer votre portefeuille clients'
            : 'Accédez à votre espace professionnel'}
        </Text>

        {isRegister && (
          <TextInput
            style={styles.input}
            placeholder="Nom complet"
            value={fullName}
            onChangeText={setFullName}
          />
        )}

        <TextInput
          style={styles.input}
          placeholder="Adresse e-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handleSubmit}
        >
          <Text style={styles.primaryBtnText}>
            {isRegister ? "S'inscrire" : 'Se connecter'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.switchAuthBtn}
          onPress={() => setIsRegister(!isRegister)}
        >
          <Text style={styles.switchAuthText}>
            {isRegister
              ? 'Déjà un compte ? Se connecter'
              : "Pas encore de compte ? S'inscrire"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [clients, setClients] = useState(INITIAL_CLIENTS);

  const handleAddClient = (newClient) => {
    setClients((prev) => [newClient, ...prev]);
  };

  const handleDeleteClient = (id) => {
    setClients((prev) => prev.filter((client) => client.id !== id));
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />

      {user ? (
        <RootNavigator
          user={user}
          clients={clients}
          onLogout={() => setUser(null)}
          onAddClient={handleAddClient}
          onDeleteClient={handleDeleteClient}
        />
      ) : (
        <AuthScreen onLogin={setUser} />
      )}
    </SafeAreaProvider>
  );
}

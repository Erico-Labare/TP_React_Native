import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Screen from '../components/Screen';
import Header from '../components/Header';
import Card from '../components/Card';
import { styles, colors } from '../theme';

export default function HomeScreen({ clients, navigation }) {
  const activeClients = clients.filter(
    (client) => client.status === 'Actif'
  ).length;

  const prospects = clients.filter(
    (client) => client.status === 'Prospect'
  ).length;

  return (
    <Screen>
      <Header
        title="Tableau de bord"
        subtitle="Bienvenue dans votre espace CRM."
      />

      <View style={styles.kpiRow}>
        <View style={[styles.kpiCard, { backgroundColor: colors.primary }]}>
          <Text style={styles.kpiValue}>{clients.length}</Text>
          <Text style={styles.kpiLabel}>Total Clients</Text>
        </View>

        <View style={[styles.kpiCard, { backgroundColor: colors.dark }]}>
          <Text style={styles.kpiValue}>{activeClients}</Text>
          <Text style={styles.kpiLabel}>Clients Actifs</Text>
        </View>
      </View>

      <View style={styles.kpiRow}>
        <View style={[styles.kpiCard, { backgroundColor: '#D97706' }]}>
          <Text style={styles.kpiValue}>{prospects}</Text>
          <Text style={styles.kpiLabel}>Prospects</Text>
        </View>
      </View>

      <Card>
        <Text style={styles.detailLabel}>Votre portefeuille</Text>

        <Text style={styles.detailRow}>
          Vous gérez actuellement {clients.length} client(s).
        </Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('Search')}
        >
          <Text style={styles.primaryBtnText}>
            Consulter mes clients
          </Text>
        </TouchableOpacity>
      </Card>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="briefcase-outline" size={24} color={colors.primary} />
          <Text style={[styles.detailLabel, { marginLeft: 10, marginBottom: 0 }]}>
            Espace professionnel
          </Text>
        </View>
        <Text style={[styles.detailNotes, { marginTop: 12 }]}>
          Gérez vos clients, suivez vos prospects et consultez les informations
          de votre portefeuille depuis votre application.
        </Text>
      </Card>
    </Screen>
  );
}

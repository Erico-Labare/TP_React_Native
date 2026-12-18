import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Screen from '../components/Screen';
import Header from '../components/Header';
import { styles, colors } from '../theme';

export default function SearchScreen({ clients, navigation }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tous');

  const query = search.trim().toLowerCase();

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(query) ||
      client.company.toLowerCase().includes(query);

    const matchesFilter =
      filter === 'Tous' || client.status === filter;

    return matchesSearch && matchesFilter;
  });

  const renderClient = ({ item }) => {
    const isActive = item.status === 'Actif';

    return (
      <TouchableOpacity
        style={styles.clientCard}
        onPress={() =>
          navigation.navigate('Details', { client: item })
        }
      >
        <View style={styles.clientAvatar}>
          <Text style={styles.clientAvatarText}>
            {item.name.charAt(0)}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.clientName}>{item.name}</Text>
          <Text style={styles.clientCompany}>{item.company}</Text>
          <Text style={styles.clientRevenue}>
            CA : {item.revenue}
          </Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: isActive
                ? colors.activeBackground
                : colors.prospectBackground,
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color: isActive
                  ? colors.activeText
                  : colors.prospectText,
              },
            ]}
          >
            {item.status}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Screen>
      <Header
        title="Mes clients"
        subtitle={`${clients.length} client(s) dans votre portefeuille`}
      />

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.muted} />

        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un client ou une société..."
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={20} color={colors.muted} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.filterRow}>
        {['Tous', 'Actif', 'Prospect'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.filterChip,
              filter === tab && styles.filterChipActive,
            ]}
            onPress={() => setFilter(tab)}
          >
            <Text
              style={[
                styles.filterText,
                filter === tab && styles.filterTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredClients}
        keyExtractor={(item) => item.id}
        renderItem={renderClient}
        contentContainerStyle={{ paddingBottom: 90 }}
        ListEmptyComponent={
          <Text style={styles.detailNotes}>
            Aucun client trouvé.
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddClient')}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </Screen>
  );
}

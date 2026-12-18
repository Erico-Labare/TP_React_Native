import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

import Card from '../components/Card';
import { styles, colors } from '../theme';

function ClientDetails({ client, navigation, onDeleteClient }) {
  const confirmDelete = () => {
    Alert.alert(
      'Supprimer le client',
      `Voulez-vous vraiment supprimer ${client.name} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            onDeleteClient(client.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.detailHeader}>
        <View style={styles.detailAvatar}>
          <Text style={styles.detailAvatarText}>
            {client.name.charAt(0)}
          </Text>
        </View>

        <Text style={styles.detailName}>{client.name}</Text>
        <Text style={styles.detailCompany}>{client.company}</Text>
      </View>

      <Card>
        <Text style={styles.detailLabel}>Coordonnées</Text>

        <Text style={styles.detailRow}>📧 {client.email}</Text>
        <Text style={styles.detailRow}>📞 {client.phone}</Text>
        <Text style={styles.detailRow}>
          💰 Chiffre d'affaires : {client.revenue}
        </Text>
        <Text style={styles.detailRow}>
          🏷️ Statut : {client.status}
        </Text>
      </Card>

      <Card>
        <Text style={styles.detailLabel}>Notes de suivi</Text>
        <Text style={styles.detailNotes}>
          {client.notes || 'Aucune note enregistrée.'}
        </Text>
      </Card>

      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={confirmDelete}
      >
        <Text style={styles.deleteBtnText}>
          Supprimer ce client
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function AddClient({ navigation, onAddClient }) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [revenue, setRevenue] = useState('');
  const [status, setStatus] = useState('Prospect');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    if (!name.trim() || !company.trim()) {
      Alert.alert(
        'Erreur',
        'Le nom et la société sont obligatoires.'
      );
      return;
    }

    onAddClient({
      id: Date.now().toString(),
      name: name.trim(),
      company: company.trim(),
      email: email.trim() || 'non-renseigne@client.com',
      phone: phone.trim() || '+33 6 -- -- -- --',
      revenue: revenue.trim()
        ? `${revenue.trim()} €`
        : '0 €',
      status,
      notes: notes.trim(),
    });

    navigation.goBack();
  };

  return (
    <ScrollView
      style={styles.screenContainer}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.formLabel}>Nom *</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Nom complet"
      />

      <Text style={styles.formLabel}>Société *</Text>
      <TextInput
        style={styles.input}
        value={company}
        onChangeText={setCompany}
        placeholder="Société"
      />

      <Text style={styles.formLabel}>E-mail</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="client@exemple.com"
      />

      <Text style={styles.formLabel}>Téléphone</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        placeholder="+33 6 00 00 00 00"
      />

      <Text style={styles.formLabel}>
        Chiffre d'affaires (€)
      </Text>
      <TextInput
        style={styles.input}
        value={revenue}
        onChangeText={setRevenue}
        keyboardType="numeric"
        placeholder="5000"
      />

      <Text style={styles.formLabel}>Statut</Text>

      <View style={styles.filterRow}>
        {['Prospect', 'Actif'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterChip,
              status === item && styles.filterChipActive,
            ]}
            onPress={() => setStatus(item)}
          >
            <Text
              style={[
                styles.filterText,
                status === item && styles.filterTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.formLabel}>Notes</Text>
      <TextInput
        style={[
          styles.input,
          { height: 80, textAlignVertical: 'top' },
        ]}
        value={notes}
        onChangeText={setNotes}
        multiline
        placeholder="Informations complémentaires..."
      />

      <TouchableOpacity
        style={[styles.primaryBtn, { marginBottom: 40 }]}
        onPress={handleSave}
      >
        <Text style={styles.primaryBtnText}>
          Enregistrer
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default function DetailsScreen(props) {
  const { route } = props;

  if (route.name === 'AddClient') {
    return <AddClient {...props} />;
  }

  return <ClientDetails {...props} />;
}

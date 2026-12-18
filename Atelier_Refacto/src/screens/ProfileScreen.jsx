import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import Screen from '../components/Screen';
import Card from '../components/Card';
import { styles } from '../theme';

export default function ProfileScreen({ user, onLogout }) {
  return (
    <Screen contentStyle={styles.profileContainer}>
      <View style={styles.detailAvatar}>
        <Text style={styles.detailAvatarText}>
          {user.name.charAt(0)}
        </Text>
      </View>

      <Text style={styles.detailName}>{user.name}</Text>
      <Text style={styles.detailCompany}>{user.email}</Text>

      <Card style={{ width: '100%', marginTop: 24 }}>
        <Text style={styles.detailLabel}>Compte</Text>
        <Text style={styles.detailRow}>
          Espace professionnel CRM
        </Text>
      </Card>

      <TouchableOpacity
        style={[styles.deleteBtn, { width: '100%' }]}
        onPress={onLogout}
      >
        <Text style={styles.deleteBtnText}>
          Se déconnecter
        </Text>
      </TouchableOpacity>
    </Screen>
  );
}

import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../theme';

export default function Header({ title, subtitle }) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      {subtitle ? (
        <Text style={styles.headerSubtitle}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

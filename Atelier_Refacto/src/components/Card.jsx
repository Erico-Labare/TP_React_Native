import React from 'react';
import { View } from 'react-native';
import { styles } from '../theme';

export default function Card({ children, style }) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

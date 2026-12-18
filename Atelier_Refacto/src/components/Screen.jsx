
import React from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../theme';

export default function Screen({
  children,
  scroll = false,
  contentStyle,
}) {
  const Container = scroll ? ScrollView : View;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Container
        style={[styles.screenContainer, contentStyle]}
        contentContainerStyle={scroll ? { flexGrow: 1 } : undefined}
        keyboardShouldPersistTaps={scroll ? 'handled' : undefined}
      >
        {children}
      </Container>
    </SafeAreaView>
  );
}

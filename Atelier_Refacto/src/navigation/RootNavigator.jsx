import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TabNavigator from './TabNavigator';
import DetailsScreen from '../screens/DetailsScreen.jsx';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

export default function RootNavigator({
    user,
    clients,
    onLogout,
    onAddClient,
    onDeleteClient,
}) {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: colors.white,
                    },
                    headerTintColor: colors.dark,
                    headerTitleStyle: {
                        fontWeight: '700',
                    },
                    contentStyle: {
                        backgroundColor: colors.background,
                    },
                }}
            >
                <Stack.Screen
                    name="MainTabs"
                    options={{ headerShown: false }}
                >
                    {(props) => (
                        <TabNavigator
                            {...props}
                            user={user}
                            clients={clients}
                            onLogout={onLogout}
                        />
                    )}
                </Stack.Screen>

                <Stack.Screen
                    name="Details"
                    options={{ title: 'Fiche Client' }}
                >
                    {(props) => (
                        <DetailsScreen
                            {...props}
                            onDeleteClient={onDeleteClient}
                        />
                    )}
                </Stack.Screen>

                <Stack.Screen
                    name="AddClient"
                    options={{ title: 'Nouveau Client' }}
                >
                    {(props) => (
                        <DetailsScreen
                            {...props}
                            onAddClient={onAddClient}
                        />
                    )}
                </Stack.Screen>
            </Stack.Navigator>
        </NavigationContainer>
    );
}

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../theme';

const Tab = createBottomTabNavigator();

export default function TabNavigator({
  user,
  clients,
  onLogout,
}) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondary,

        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = 'home-outline';
              break;
            case 'Search':
              iconName = 'people-outline';
              break;
            case 'Profile':
              iconName = 'person-circle-outline';
              break;
            default:
              iconName = 'ellipse-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        options={{ title: 'Accueil' }}
      >
        {(props) => (
          <HomeScreen
            {...props}
            clients={clients}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Search"
        options={{ title: 'Clients' }}
      >
        {(props) => (
          <SearchScreen
            {...props}
            clients={clients}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        options={{ title: 'Mon Compte' }}
      >
        {() => (
          <ProfileScreen
            user={user}
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

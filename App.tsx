// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Text } from 'react-native';
import SavedHome from './src/SavedHome';

const Tab = createBottomTabNavigator();

function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home</Text>
    </View>
  );
}

function OutfitsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Outfits</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Saved"
        screenOptions={({ route }) => ({
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            let iconName: keyof typeof MaterialCommunityIcons.glyphMap =
              'home-outline';

            if (route.name === 'Home') {
              iconName = 'home-outline';
            } else if (route.name === 'Outfits') {
              iconName = 'view-column'; 
            } else if (route.name === 'Saved') {
              iconName = 'bookmark-outline';
            }

            return (
              <MaterialCommunityIcons name={iconName} size={28} color={color} />
            );
          },
          tabBarActiveTintColor: '#FF6A3D',
          tabBarInactiveTintColor: '#C2C2C2', // gray for inactive
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
            height: 80,
            padding:10
          },
        })}>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Outfits" component={OutfitsScreen} />
        <Tab.Screen name="Saved" component={SavedHome} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

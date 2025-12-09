import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import HomeScreen from './screens/HomeScreen'
import MainDishesScreen from './screens/MainDishesScreen'
import DessertsScreen from './screens/DessertsScreen'

const Tab = createBottomTabNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#fa6c00ff',
        tabBarInactiveTintColor: '#999',
        tabBarStyle:{
          backgroundColor: '#fff',
          paddingBottom: 8,
          paddingTop: 8,
          height: 65,
          borderTopWidth: 1,
          borderTopColor: '#ff30b2',
        },
        tabBarLabelStyle:{
          fontSize: 13,
          fontWeight: '600',
          marginTop: 2,
        },
        headerStyle:{
          backgroundColor: '#ff9800',
          elevation: 5,
          shadowOpacity: 0.3,
          shadowRadius: 5,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
      }}
      >
        <Tab.Screen
        name='Home'
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({color, size}) => (
            <Text style={{ fontSize: size}}>🏠</Text>
          ),
          headerTitle: 'ร้านอาหารอร่อย',
        }}
        />

        <Tab.Screen
        name='MainDishes'
        component={MainDishesScreen}
        options={{
          tabBarLabel: 'Main Dishe',
          tabBarIcon: ({color, size}) => (
            <Text style={{ fontSize: size}}>🥣</Text>
          ),
          headerTitle: '🥣 อาหารคาว',
        }}
        />

        <Tab.Screen
        name='Dessert'
        component={DessertsScreen}
        options={{
          tabBarLabel: 'Dessert',
          tabBarIcon: ({color, size}) => (
            <Text style={{ fontSize: size}}>🍰</Text>
          ),
          headerTitle: '🍰 ของหวาน',
        }}
        />

      </Tab.Navigator>
    </NavigationContainer>
  )
}
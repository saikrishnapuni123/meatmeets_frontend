import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';

import { useTheme } from '../design-system/themes/ThemeContext';
import HomeNavigator from './HomeNavigator';
import CartNavigator from './CartNavigator';
import AlertsScreen from '../screens/Alerts';
import ProfileNavigator from './ProfileNavigator';
import { fontFamily } from '../design-system/tokens/typography';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const routeName = getFocusedRouteNameFromRoute(route);
        let display: 'flex' | 'none' = 'flex';

        // Hide tab bar on sub-screens of navigators
        if (route.name === 'HomeTab' && routeName && routeName !== 'Home') {
          display = 'none';
        } else if (route.name === 'CartTab' && routeName && routeName !== 'Cart') {
          display = 'none';
        } else if (route.name === 'ProfileTab' && routeName && routeName !== 'Profile') {
          display = 'none';
        }

        return {
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            switch (route.name) {
              case 'HomeTab':
                iconName = focused ? 'home' : 'home-outline';
                break;
              case 'CartTab':
                iconName = focused ? 'cart' : 'cart-outline';
                break;
              case 'AlertsTab':
                iconName = focused ? 'notifications' : 'notifications-outline';
                break;
              case 'ProfileTab':
                iconName = focused ? 'person' : 'person-outline';
                break;
              default:
                iconName = 'help-circle-outline';
            }

            return <Ionicons name={iconName} size={size + 2} color={color} />;
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textSecondary,
          tabBarLabel: ({ children }) => {
            let label = children;
            if (children === 'HomeTab') label = 'Home';
            if (children === 'CartTab') label = 'Cart';
            if (children === 'AlertsTab') label = 'Alerts';
            if (children === 'ProfileTab') label = 'Profile';
            return label;
          },
          tabBarStyle: {
            display,
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            borderTopWidth: 1,
            height: Platform.OS === 'ios' ? 88 : 68,
            paddingBottom: Platform.OS === 'ios' ? 28 : 10,
            paddingTop: 8,
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            elevation: 10,
            shadowColor: theme.isDark ? '#000000' : '#1C1410',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: theme.isDark ? 0.25 : 0.06,
            shadowRadius: 10,
          },
          tabBarLabelStyle: {
            fontFamily: fontFamily.semiBold,
            fontSize: 11,
            marginTop: 2,
          },
        };
      }}
    >
      <Tab.Screen name="HomeTab" component={HomeNavigator} />
      <Tab.Screen name="CartTab" component={CartNavigator} />
      <Tab.Screen name="AlertsTab" component={AlertsScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileNavigator} />
    </Tab.Navigator>
  );
}

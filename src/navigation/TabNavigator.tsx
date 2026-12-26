import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MainTabParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import ProgramsScreen from '../screens/ProgramsScreen';
import ExercisesScreen from '../screens/ExercisesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AppIcon from '../components/AppIcon';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES } from '../constants/theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

interface TabIconProps {
  color: string;
}

function renderHomeIcon({ color }: TabIconProps) {
  return <AppIcon name="home" color={color} size={20} />;
}

function renderProgramsIcon({ color }: TabIconProps) {
  return <AppIcon name="programs" color={color} size={20} />;
}

function renderExercisesIcon({ color }: TabIconProps) {
  return <AppIcon name="exercises" color={color} size={20} />;
}

function renderProfileIcon({ color }: TabIconProps) {
  return <AppIcon name="profile" color={color} size={20} />;
}

export default function TabNavigator() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 10);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 56 + bottomPadding,
          paddingBottom: bottomPadding,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerShadowVisible: false,
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontSize: FONT_SIZES.large,
          fontWeight: '700',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Ana Sayfa',
          headerShown: false,
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="Programs"
        component={ProgramsScreen}
        options={{
          title: 'Programlar',
          tabBarIcon: renderProgramsIcon,
        }}
      />
      <Tab.Screen
        name="Exercises"
        component={ExercisesScreen}
        options={{
          title: 'Hareketler',
          tabBarIcon: renderExercisesIcon,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profil',
          tabBarIcon: renderProfileIcon,
        }}
      />
    </Tab.Navigator>
  );
}

import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { injectLexendWebFont, font } from '../theme/typography';
import { colors } from '../theme/colors';

export default function RootLayout() {
  useEffect(() => {
    injectLexendWebFont();
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontFamily: font.family,
            fontWeight: '700',
            color: colors.white,
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Practical Work Hub',
          }}
        />
        <Stack.Screen
          name="exercise1"
          options={{
            title: 'Exercise #1: Registration',
          }}
        />
        <Stack.Screen
          name="exercise2"
          options={{
            title: 'Exercise #2: Admission',
          }}
        />
        <Stack.Screen
          name="exercise3"
          options={{
            title: 'Exercise #3: Banking Transfer',
          }}
        />
        <Stack.Screen
          name="exercise4"
          options={{
            title: 'Exercise #4: Hospital Appt',
          }}
        />
        <Stack.Screen
          name="exercise5"
          options={{
            title: 'Exercise #5: Job Application',
          }}
        />
        <Stack.Screen
          name="exercise6"
          options={{
            title: 'Exercise #6: E-Commerce Checkout',
          }}
        />
        <Stack.Screen
          name="exercise7"
          options={{
            title: 'Exercise #7: Event Registration',
          }}
        />
        <Stack.Screen
          name="assets-guide"
          options={{
            title: 'Mobile App Assets Guide',
          }}
        />
      </Stack>
    </>
  );
}

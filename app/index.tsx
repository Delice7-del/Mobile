import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { font, injectLexendWebFont } from '../theme/typography';
import { colors } from '../theme/colors';

interface ExerciseCardProps {
  number: string;
  title: string;
  subtitle: string;
  badgeText: string;
  iconName: keyof typeof Ionicons.glyphMap;
  route: string;
}

function ExerciseCard({
  number,
  title,
  subtitle,
  badgeText,
  iconName,
  route,
}: ExerciseCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => router.push(route as any)}
    >
      <View style={styles.iconBox}>
        <Ionicons name={iconName} size={24} color={colors.white} />
      </View>

      <View style={styles.cardContent}>
        <View style={styles.cardTopRow}>
          <Text style={styles.cardNumber}>{number}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badgeText}</Text>
          </View>
        </View>

        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle} numberOfLines={2}>
          {subtitle}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color={colors.primary} />
    </TouchableOpacity>
  );
}

export default function PracticalHubScreen() {
  const router = useRouter();

  useEffect(() => {
    injectLexendWebFont();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerOverline}>REACT NATIVE PRACTICAL LAB</Text>
        <Text style={styles.bannerTitle}>Form Design & Validation</Text>
        <Text style={styles.bannerDescription}>
          Comprehensive implementation of Exercises #1 through #7 and Mobile App Assets.
          Styled exclusively in Lexend font, dark blue, and crisp white.
        </Text>
      </View>

      {/* Exercises List */}
      <Text style={styles.sectionHeader}>PRACTICAL EXERCISES (#1 - #7)</Text>

      {/* Exercise 1 */}
      <ExerciseCard
        number="EXERCISE #1"
        title="User Registration Form"
        subtitle="Full Name, Email, Password (8+ chars), Confirm, Phone, Terms Switch & inline validation"
        badgeText="Slide 36"
        iconName="person-add"
        route="/exercise1"
      />

      {/* Exercise 2 */}
      <ExerciseCard
        number="EXERCISE #2"
        title="Student Admission Form"
        subtitle="Gender & Program selector, DOB, Prev School, Score 0-100 & Challenge: Score >= 50"
        badgeText="Slide 37 • Challenge"
        iconName="school"
        route="/exercise2"
      />

      {/* Exercise 3 */}
      <ExerciseCard
        number="EXERCISE #3"
        title="Online Banking Transfer"
        subtitle="Account number check, Amount > 0, Currency picker, 4-digit PIN & Confirmation Screen"
        badgeText="Slide 38 • 2-Step"
        iconName="card"
        route="/exercise3"
      />

      {/* Exercise 4 */}
      <ExerciseCard
        number="EXERCISE #4"
        title="Hospital Appointment Form"
        subtitle="Department & dynamic doctors, Time slot, Reason (10+ chars) & Challenge: No past dates"
        badgeText="Slide 39 • Challenge"
        iconName="medical"
        route="/exercise4"
      />

      {/* Exercise 5 */}
      <ExerciseCard
        number="EXERCISE #5"
        title="Job Application Form"
        subtitle="Position & Edu level, Years exp >= 0, Cover letter (min 50 chars), CV Attachment"
        badgeText="Slide 40 • Challenge"
        iconName="briefcase"
        route="/exercise5"
      />

      {/* Exercise 6 */}
      <ExerciseCard
        number="EXERCISE #6"
        title="E-Commerce Checkout Form"
        subtitle="Address & city, Delivery & Payment options, Challenge: Quantity must be > 0"
        badgeText="Slide 41 • Challenge"
        iconName="cart"
        route="/exercise6"
      />

      {/* Exercise 7 */}
      <ExerciseCard
        number="EXERCISE #7"
        title="Event Registration Form"
        subtitle="Tech conference, Attendance type, Days restricted 1-3, Challenge: Summary format"
        badgeText="Slide 42 • Challenge"
        iconName="calendar"
        route="/exercise7"
      />

      {/* Asset Guide Card */}
      <Text style={[styles.sectionHeader, { marginTop: 14 }]}>THEORY & ARCHITECTURE</Text>
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.7}
        onPress={() => router.push('/assets-guide')}
      >
        <View style={styles.iconBox}>
          <Ionicons name="cube-outline" size={24} color={colors.white} />
        </View>
        <View style={styles.cardContent}>
          <View style={styles.cardTopRow}>
            <Text style={styles.cardNumber}>ASSETS GUIDE</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Slide 35</Text>
            </View>
          </View>
          <Text style={styles.cardTitle}>Mobile App Assets Overview</Text>
          <Text style={styles.cardSubtitle}>
            Definitions, folder structures, and practical examples of Images, Icons, Fonts, Videos & Data JSON.
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.primary} />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
    backgroundColor: colors.background,
  },
  banner: {
    backgroundColor: colors.primaryDark,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  bannerOverline: {
    fontFamily: font.family,
    fontSize: 11,
    fontWeight: '700',
    color: '#93C5FD',
    letterSpacing: 1,
    marginBottom: 6,
  },
  bannerTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
    marginBottom: 8,
  },
  bannerDescription: {
    fontFamily: font.family,
    fontSize: 13,
    color: '#E2E8F0',
    lineHeight: 20,
  },
  sectionHeader: {
    fontFamily: font.family,
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 0.8,
    marginBottom: 10,
    marginLeft: 4,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
    marginRight: 8,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cardNumber: {
    fontFamily: font.family,
    fontSize: 10,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 0.5,
  },
  badge: {
    backgroundColor: colors.primarySurface,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  badgeText: {
    fontFamily: font.family,
    fontSize: 10,
    fontWeight: '700',
    color: colors.primary,
  },
  cardTitle: {
    fontFamily: font.family,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  cardSubtitle: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 16,
  },
});

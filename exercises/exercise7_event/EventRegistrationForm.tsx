import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  EventRegistrationFormData,
  EventRegistrationErrors,
  validateEventRegistration,
} from './validation';
import { font, injectLexendWebFont } from '../../theme/typography';
import { colors } from '../../theme/colors';

const ATTENDANCE_TYPES = [
  { id: 'Physical', label: 'Physical (In-Person)', icon: 'business-outline' as const },
  { id: 'Virtual', label: 'Virtual (Online)', icon: 'videocam-outline' as const },
];

const DAYS_OPTIONS = ['1', '2', '3'];

const DIETARY_OPTIONS = ['None', 'Vegetarian', 'Vegan', 'Halal', 'Gluten-Free'];

export default function EventRegistrationForm() {
  const [formData, setFormData] = useState<EventRegistrationFormData>({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    jobTitle: '',
    attendanceType: 'Physical',
    numberOfDays: '2',
    dietaryRequirement: 'None',
  });

  const [errors, setErrors] = useState<EventRegistrationErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [registeredSummary, setRegisteredSummary] = useState<EventRegistrationFormData | null>(null);

  useEffect(() => {
    injectLexendWebFont();
  }, []);

  const handleChange = (field: keyof EventRegistrationFormData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (isSubmitted) {
      setErrors(validateEventRegistration(updated));
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const valErrors = validateEventRegistration(formData);
    setErrors(valErrors);

    if (Object.keys(valErrors).length === 0) {
      setRegisteredSummary({ ...formData });
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      jobTitle: '',
      attendanceType: 'Physical',
      numberOfDays: '2',
      dietaryRequirement: 'None',
    });
    setErrors({});
    setIsSubmitted(false);
    setRegisteredSummary(null);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.keyboardContainer}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Ionicons name="calendar" size={30} color={colors.white} />
          </View>
          <Text style={styles.headerTitle}>Tech Conference 2026</Text>
          <Text style={styles.headerSubtitle}>
            Exercise #7: Event Participant Registration & Days Restriction
          </Text>
        </View>

        {/* Challenge Summary (Dark Blue & White) */}
        {registeredSummary ? (
          <View style={styles.summaryCard}>
            <View style={styles.successBadge}>
              <Ionicons name="checkmark-done-circle" size={56} color={colors.primary} />
            </View>

            {/* Slide 42 Exact Challenge Format */}
            <Text style={styles.challengeSummaryTitle}>Registration Successful</Text>

            <View style={styles.challengeCardBox}>
              <View style={styles.challengeRow}>
                <Text style={styles.challengeKey}>Name:</Text>
                <Text style={styles.challengeVal}>{registeredSummary.fullName}</Text>
              </View>
              <View style={styles.challengeRow}>
                <Text style={styles.challengeKey}>Organization:</Text>
                <Text style={styles.challengeVal}>{registeredSummary.organization}</Text>
              </View>
              <View style={styles.challengeRow}>
                <Text style={styles.challengeKey}>Attendance:</Text>
                <Text style={[styles.challengeVal, { color: colors.primary, fontWeight: '700' }]}>
                  {registeredSummary.attendanceType}
                </Text>
              </View>
              <View style={styles.challengeRow}>
                <Text style={styles.challengeKey}>Days:</Text>
                <Text style={[styles.challengeVal, { fontWeight: '700' }]}>
                  {registeredSummary.numberOfDays}
                </Text>
              </View>
            </View>

            {/* Additional details */}
            <View style={styles.extraDetailsTable}>
              <View style={styles.extraRow}>
                <Text style={styles.extraKey}>Job Title:</Text>
                <Text style={styles.extraVal}>{registeredSummary.jobTitle}</Text>
              </View>
              <View style={styles.extraRow}>
                <Text style={styles.extraKey}>Email:</Text>
                <Text style={styles.extraVal}>{registeredSummary.email}</Text>
              </View>
              <View style={styles.extraRow}>
                <Text style={styles.extraKey}>Phone:</Text>
                <Text style={styles.extraVal}>{registeredSummary.phone}</Text>
              </View>
              <View style={styles.extraRow}>
                <Text style={styles.extraKey}>Dietary:</Text>
                <Text style={styles.extraVal}>
                  {registeredSummary.dietaryRequirement || 'None'}
                </Text>
              </View>
              <View style={styles.extraRow}>
                <Text style={styles.extraKey}>Pass Badge ID:</Text>
                <Text style={[styles.extraVal, { fontWeight: '700', color: colors.primary }]}>
                  CONF-{Math.floor(10000 + Math.random() * 90000)}
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.registerAnotherBtn} onPress={handleReset}>
              <Ionicons name="person-add-outline" size={18} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.registerAnotherBtnText}>Register Another Participant</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formCard}>
            {/* Full Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Full Name <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.fullName ? styles.inputError : null]}>
                <Ionicons name="person-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. John Doe"
                  placeholderTextColor="#94A3B8"
                  value={formData.fullName}
                  onChangeText={(val) => handleChange('fullName', val)}
                />
              </View>
              {errors.fullName && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.fullName}
                </Text>
              )}
            </View>

            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Email Address <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.email ? styles.inputError : null]}>
                <Ionicons name="mail-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="john.doe@abcltd.com"
                  placeholderTextColor="#94A3B8"
                  value={formData.email}
                  onChangeText={(val) => handleChange('email', val)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {errors.email && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.email}
                </Text>
              )}
            </View>

            {/* Phone */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Phone Number <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.phone ? styles.inputError : null]}>
                <Ionicons name="call-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="0788123456"
                  placeholderTextColor="#94A3B8"
                  value={formData.phone}
                  onChangeText={(val) => handleChange('phone', val)}
                  keyboardType="phone-pad"
                />
              </View>
              {errors.phone && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.phone}
                </Text>
              )}
            </View>

            {/* Organization */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Organization / Company <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.organization ? styles.inputError : null]}>
                <Ionicons name="business-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. ABC Ltd"
                  placeholderTextColor="#94A3B8"
                  value={formData.organization}
                  onChangeText={(val) => handleChange('organization', val)}
                />
              </View>
              {errors.organization && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.organization}
                </Text>
              )}
            </View>

            {/* Job Title */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Job Title <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.jobTitle ? styles.inputError : null]}>
                <Ionicons name="briefcase-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Lead Software Engineer"
                  placeholderTextColor="#94A3B8"
                  value={formData.jobTitle}
                  onChangeText={(val) => handleChange('jobTitle', val)}
                />
              </View>
              {errors.jobTitle && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.jobTitle}
                </Text>
              )}
            </View>

            {/* Attendance Type (Selection Control) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Attendance Type <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.attendanceRow}>
                {ATTENDANCE_TYPES.map((type) => {
                  const isSelected = formData.attendanceType === type.id;
                  return (
                    <TouchableOpacity
                      key={type.id}
                      style={[styles.attendanceCard, isSelected && styles.attendanceCardActive]}
                      onPress={() => handleChange('attendanceType', type.id)}
                    >
                      <Ionicons
                        name={type.icon}
                        size={20}
                        color={isSelected ? colors.white : colors.primary}
                      />
                      <Text
                        style={[
                          styles.attendanceText,
                          isSelected && styles.attendanceTextActive,
                        ]}
                      >
                        {type.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.attendanceType && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.attendanceType}
                </Text>
              )}
            </View>

            {/* Number of Days (Restrict to 1-3) */}
            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>
                  Number of Days (1 - 3) <Text style={styles.required}>*</Text>
                </Text>
                <Text style={styles.daysNotice}>Max 3 Conference Days</Text>
              </View>
              <View style={styles.daysRow}>
                {DAYS_OPTIONS.map((day) => {
                  const isSelected = formData.numberOfDays === day;
                  return (
                    <TouchableOpacity
                      key={day}
                      style={[styles.dayPill, isSelected && styles.dayPillActive]}
                      onPress={() => handleChange('numberOfDays', day)}
                    >
                      <Text style={[styles.dayText, isSelected && styles.dayTextActive]}>
                        {day} {day === '1' ? 'Day' : 'Days'}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.numberOfDays && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.numberOfDays}
                </Text>
              )}
            </View>

            {/* Dietary Requirement (Optional) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Dietary Requirement <Text style={styles.optional}>(Optional)</Text>
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 4 }}>
                {DIETARY_OPTIONS.map((diet) => {
                  const isSelected = formData.dietaryRequirement === diet;
                  return (
                    <TouchableOpacity
                      key={diet}
                      style={[styles.dietChip, isSelected && styles.dietChipActive]}
                      onPress={() => handleChange('dietaryRequirement', diet)}
                    >
                      <Text style={[styles.dietChipText, isSelected && styles.dietChipTextActive]}>
                        {diet}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitBtnText}>Register for Conference</Text>
              <Ionicons name="checkmark-circle-outline" size={18} color={colors.white} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  headerSubtitle: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 3,
  },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  inputGroup: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontFamily: font.family,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  required: {
    color: colors.error,
  },
  optional: {
    fontFamily: font.family,
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: 'normal',
  },
  daysNotice: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.primary,
    fontWeight: '700',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
  },
  inputError: {
    borderColor: colors.errorBorder,
    backgroundColor: colors.errorBg,
  },
  fieldIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: font.family,
    fontSize: 14,
    color: colors.textPrimary,
  },
  errorText: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.error,
    marginTop: 4,
    fontWeight: '500',
  },
  attendanceRow: {
    flexDirection: 'row',
    gap: 10,
  },
  attendanceCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
    gap: 8,
  },
  attendanceCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  attendanceText: {
    fontFamily: font.family,
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  attendanceTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  daysRow: {
    flexDirection: 'row',
    gap: 10,
  },
  dayPill: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
  },
  dayPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dayText: {
    fontFamily: font.family,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  dayTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  dietChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  dietChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dietChipText: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  dietChipTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  submitBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  submitBtnText: {
    fontFamily: font.family,
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  successBadge: {
    marginBottom: 8,
  },
  challengeSummaryTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 16,
  },
  challengeCardBox: {
    width: '100%',
    backgroundColor: colors.primarySurface,
    borderWidth: 1.5,
    borderColor: colors.primaryBorder,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 8,
  },
  challengeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  challengeKey: {
    fontFamily: font.family,
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  challengeVal: {
    fontFamily: font.family,
    fontSize: 14,
    color: colors.primaryDark,
    fontWeight: '700',
  },
  extraDetailsTable: {
    width: '100%',
    backgroundColor: colors.inputBg,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 20,
    gap: 6,
  },
  extraRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  extraKey: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.textMuted,
  },
  extraVal: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  registerAnotherBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  registerAnotherBtnText: {
    fontFamily: font.family,
    color: colors.white,
    fontWeight: '600',
    fontSize: 15,
  },
});

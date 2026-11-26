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
  StudentAdmissionFormData,
  StudentAdmissionErrors,
  validateAdmissionForm,
} from './validation';
import { font, injectLexendWebFont } from '../../theme/typography';
import { colors } from '../../theme/colors';

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];
const PROGRAM_OPTIONS = [
  'Computer Science',
  'Software Engineering',
  'Information Technology',
  'Business Administration',
  'Data Science',
];

export default function StudentAdmissionForm() {
  const [formData, setFormData] = useState<StudentAdmissionFormData>({
    studentName: '',
    dateOfBirth: '',
    gender: '',
    nationality: '',
    email: '',
    phone: '',
    previousSchool: '',
    program: '',
    academicScore: '',
  });

  const [errors, setErrors] = useState<StudentAdmissionErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<StudentAdmissionFormData | null>(null);

  useEffect(() => {
    injectLexendWebFont();
  }, []);

  const handleChange = (field: keyof StudentAdmissionFormData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (isSubmitted) {
      const liveErrors = validateAdmissionForm(updated);
      setErrors(liveErrors);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const validationErrors = validateAdmissionForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData({ ...formData });
    }
  };

  const handleReset = () => {
    setFormData({
      studentName: '',
      dateOfBirth: '',
      gender: '',
      nationality: '',
      email: '',
      phone: '',
      previousSchool: '',
      program: '',
      academicScore: '',
    });
    setErrors({});
    setIsSubmitted(false);
    setSubmittedData(null);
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
            <Ionicons name="school" size={30} color={colors.white} />
          </View>
          <Text style={styles.headerTitle}>Student Admission</Text>
          <Text style={styles.headerSubtitle}>
            Exercise #2: School Admission Application & Academic Validation
          </Text>
        </View>

        {/* Confirmation Screen / Message (Dark Blue & White) */}
        {submittedData ? (
          <View style={styles.confirmationCard}>
            <View style={styles.confirmBadge}>
              <Ionicons name="checkmark-done-circle" size={54} color={colors.primary} />
            </View>
            <Text style={styles.confirmTitle}>Admission Application Received!</Text>
            <Text style={styles.confirmSubtitle}>
              Your application has met all academic criteria.
            </Text>

            <View style={styles.challengePassBanner}>
              <Ionicons name="ribbon-outline" size={20} color={colors.primary} />
              <Text style={styles.challengePassText}>
                Challenge Passed: Academic Score {submittedData.academicScore}/100 (&ge; 50 required)
              </Text>
            </View>

            <View style={styles.detailsTable}>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Application ID:</Text>
                <Text style={styles.detailValue}>
                  ADM-{Math.floor(100000 + Math.random() * 900000)}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Student Name:</Text>
                <Text style={styles.detailValue}>{submittedData.studentName}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Program Applied:</Text>
                <Text style={[styles.detailValue, { color: colors.primary, fontWeight: '700' }]}>
                  {submittedData.program}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Gender:</Text>
                <Text style={styles.detailValue}>{submittedData.gender}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Date of Birth:</Text>
                <Text style={styles.detailValue}>{submittedData.dateOfBirth}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Nationality:</Text>
                <Text style={styles.detailValue}>{submittedData.nationality}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Email:</Text>
                <Text style={styles.detailValue}>{submittedData.email}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Phone:</Text>
                <Text style={styles.detailValue}>{submittedData.phone}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Previous School:</Text>
                <Text style={styles.detailValue}>{submittedData.previousSchool}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Academic Score:</Text>
                <Text style={[styles.detailValue, { fontWeight: '700', color: colors.primary }]}>
                  {submittedData.academicScore}%
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.newAppButton} onPress={handleReset}>
              <Ionicons name="add-circle-outline" size={18} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.newAppButtonText}>Submit Another Application</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formCard}>
            {/* Challenge Notice (Amber for necessary warning) */}
            <View style={styles.challengeBox}>
              <Ionicons name="alert-circle-outline" size={18} color={colors.warning} />
              <Text style={styles.challengeBoxText}>
                <Text style={{ fontWeight: '700' }}>Challenge Rule:</Text> Academic Score must be at least 50 to qualify for admission.
              </Text>
            </View>

            {/* Student Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Student Name <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.studentName ? styles.inputError : null]}>
                <Ionicons name="person-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Marie Claire"
                  placeholderTextColor="#94A3B8"
                  value={formData.studentName}
                  onChangeText={(val) => handleChange('studentName', val)}
                />
              </View>
              {errors.studentName && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.studentName}
                </Text>
              )}
            </View>

            {/* Date of Birth */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Date of Birth (YYYY-MM-DD) <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.dateOfBirth ? styles.inputError : null]}>
                <Ionicons name="calendar-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="2005-06-15"
                  placeholderTextColor="#94A3B8"
                  value={formData.dateOfBirth}
                  onChangeText={(val) => handleChange('dateOfBirth', val)}
                />
              </View>
              {errors.dateOfBirth && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.dateOfBirth}
                </Text>
              )}
            </View>

            {/* Gender Selection Controls */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Gender <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.genderRow}>
                {GENDER_OPTIONS.map((g) => {
                  const isSelected = formData.gender === g;
                  return (
                    <TouchableOpacity
                      key={g}
                      style={[styles.genderChip, isSelected && styles.genderChipActive]}
                      onPress={() => handleChange('gender', g)}
                    >
                      <Ionicons
                        name={
                          g === 'Male'
                            ? 'male'
                            : g === 'Female'
                            ? 'female'
                            : 'people'
                        }
                        size={16}
                        color={isSelected ? colors.white : colors.primary}
                      />
                      <Text style={[styles.genderChipText, isSelected && styles.genderChipTextActive]}>
                        {g}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.gender && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.gender}
                </Text>
              )}
            </View>

            {/* Nationality */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Nationality <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.nationality ? styles.inputError : null]}>
                <Ionicons name="flag-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Rwandan"
                  placeholderTextColor="#94A3B8"
                  value={formData.nationality}
                  onChangeText={(val) => handleChange('nationality', val)}
                />
              </View>
              {errors.nationality && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.nationality}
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
                  placeholder="student@school.edu"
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
                  placeholder="0788000000"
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

            {/* Previous School */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Previous School Attended <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.previousSchool ? styles.inputError : null]}>
                <Ionicons name="business-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Kigali High School"
                  placeholderTextColor="#94A3B8"
                  value={formData.previousSchool}
                  onChangeText={(val) => handleChange('previousSchool', val)}
                />
              </View>
              {errors.previousSchool && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.previousSchool}
                </Text>
              )}
            </View>

            {/* Program Selection Controls */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Select Academic Program <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.programList}>
                {PROGRAM_OPTIONS.map((prog) => {
                  const isSelected = formData.program === prog;
                  return (
                    <TouchableOpacity
                      key={prog}
                      style={[styles.programOption, isSelected && styles.programOptionActive]}
                      onPress={() => handleChange('program', prog)}
                    >
                      <View style={[styles.radioCircle, isSelected && styles.radioCircleActive]}>
                        {isSelected && <View style={styles.radioInner} />}
                      </View>
                      <Text style={[styles.programText, isSelected && styles.programTextActive]}>
                        {prog}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.program && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.program}
                </Text>
              )}
            </View>

            {/* Academic Score */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Academic Score (%) <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.academicScore ? styles.inputError : null]}>
                <Ionicons name="trending-up-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 78"
                  placeholderTextColor="#94A3B8"
                  value={formData.academicScore}
                  onChangeText={(val) => handleChange('academicScore', val)}
                  keyboardType="numeric"
                  maxLength={5}
                />
              </View>
              {errors.academicScore && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.academicScore}
                </Text>
              )}
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitBtnText}>Submit Application</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.white} />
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
  challengeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningBg,
    borderWidth: 1,
    borderColor: colors.warningBorder,
    borderRadius: 10,
    padding: 12,
    marginBottom: 18,
    gap: 8,
  },
  challengeBoxText: {
    flex: 1,
    fontFamily: font.family,
    fontSize: 13,
    color: colors.warning,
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
  genderRow: {
    flexDirection: 'row',
    gap: 10,
  },
  genderChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
  },
  genderChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  genderChipText: {
    fontFamily: font.family,
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  genderChipTextActive: {
    color: colors.white,
  },
  programList: {
    gap: 8,
  },
  programOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: colors.inputBg,
  },
  programOptionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySurface,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioCircleActive: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  programText: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textSecondary,
  },
  programTextActive: {
    fontWeight: '700',
    color: colors.primary,
  },
  submitBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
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
  confirmationCard: {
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
  confirmBadge: {
    marginBottom: 8,
  },
  confirmTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  confirmSubtitle: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  challengePassBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySurface,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    width: '100%',
    gap: 8,
  },
  challengePassText: {
    fontFamily: font.family,
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  detailsTable: {
    width: '100%',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 20,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  detailKey: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '500',
  },
  detailValue: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
    maxWidth: '55%',
    textAlign: 'right',
  },
  newAppButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  newAppButtonText: {
    fontFamily: font.family,
    color: colors.white,
    fontWeight: '600',
    fontSize: 15,
  },
});

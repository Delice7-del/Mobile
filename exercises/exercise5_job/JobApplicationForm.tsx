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
  JobApplicationFormData,
  JobApplicationErrors,
  validateJobApplication,
} from './validation';
import { font, injectLexendWebFont } from '../../theme/typography';
import { colors } from '../../theme/colors';

const POSITIONS = [
  'Mobile App Developer',
  'Frontend Engineer',
  'Backend Developer',
  'Full Stack Developer',
  'UI/UX Designer',
];

const EDUCATION_LEVELS = [
  'High School Diploma',
  "Bachelor's Degree",
  "Master's Degree",
  'Doctorate / PhD',
];

const SAMPLE_CV_FILES = [
  'Resume_Candidate_2026.pdf',
  'Curriculum_Vitae_Portfolio.pdf',
  'Professional_Experience.docx',
];

export default function JobApplicationForm() {
  const [formData, setFormData] = useState<JobApplicationFormData>({
    fullName: '',
    email: '',
    phone: '',
    position: 'Mobile App Developer',
    educationLevel: "Bachelor's Degree",
    yearsOfExperience: '',
    coverLetter: '',
    cvFileName: '',
  });

  const [errors, setErrors] = useState<JobApplicationErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<JobApplicationFormData | null>(null);

  useEffect(() => {
    injectLexendWebFont();
  }, []);

  const handleChange = (field: keyof JobApplicationFormData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (isSubmitted) {
      setErrors(validateJobApplication(updated));
    }
  };

  const handleSimulateCvUpload = () => {
    const randomCv = SAMPLE_CV_FILES[Math.floor(Math.random() * SAMPLE_CV_FILES.length)];
    handleChange('cvFileName', randomCv);
  };

  const handleRemoveCv = () => {
    handleChange('cvFileName', '');
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const valErrors = validateJobApplication(formData);
    setErrors(valErrors);

    if (Object.keys(valErrors).length === 0) {
      setSubmittedData({ ...formData });
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      position: 'Mobile App Developer',
      educationLevel: "Bachelor's Degree",
      yearsOfExperience: '',
      coverLetter: '',
      cvFileName: '',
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
            <Ionicons name="briefcase" size={30} color={colors.white} />
          </View>
          <Text style={styles.headerTitle}>Job Application Form</Text>
          <Text style={styles.headerSubtitle}>
            Exercise #5: Recruitment Form with Experience & CV Verification
          </Text>
        </View>

        {/* Confirmation Screen / Challenge: "Application submitted successfully" */}
        {submittedData ? (
          <View style={styles.successCard}>
            <View style={styles.successBadge}>
              <Ionicons name="checkmark-done-circle" size={56} color={colors.primary} />
            </View>
            <Text style={styles.successTitle}>Application submitted successfully</Text>
            <Text style={styles.successSubtitle}>
              All recruitment validation rules and credentials have been verified.
            </Text>

            <View style={styles.challengeBoxPassed}>
              <Ionicons name="shield-checkmark" size={18} color={colors.primary} />
              <Text style={styles.challengeBoxText}>
                Slide 40 Challenge Passed: Submission enabled only on complete validation.
              </Text>
            </View>

            <View style={styles.summaryTable}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Applicant Name:</Text>
                <Text style={styles.summaryVal}>{submittedData.fullName}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Position Applied:</Text>
                <Text style={[styles.summaryVal, { color: colors.primary, fontWeight: '700' }]}>
                  {submittedData.position}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Email:</Text>
                <Text style={styles.summaryVal}>{submittedData.email}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Phone:</Text>
                <Text style={styles.summaryVal}>{submittedData.phone}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Education Level:</Text>
                <Text style={styles.summaryVal}>{submittedData.educationLevel}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Years Experience:</Text>
                <Text style={styles.summaryVal}>{submittedData.yearsOfExperience} Year(s)</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Attached CV:</Text>
                <Text style={[styles.summaryVal, { color: colors.primary, fontWeight: '700' }]}>
                  📎 {submittedData.cvFileName}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Cover Letter:</Text>
                <Text style={[styles.summaryVal, { fontStyle: 'italic' }]}>
                  {submittedData.coverLetter.length} characters provided
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <Ionicons name="person-add-outline" size={18} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.resetButtonText}>Submit Another Application</Text>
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
                  placeholder="e.g. Jean Paul"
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
                  placeholder="applicant@example.com"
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

            {/* Position Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Position Applied For <Text style={styles.required}>*</Text>
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 4 }}>
                {POSITIONS.map((pos) => {
                  const isSelected = formData.position === pos;
                  return (
                    <TouchableOpacity
                      key={pos}
                      style={[styles.chip, isSelected && styles.chipActive]}
                      onPress={() => handleChange('position', pos)}
                    >
                      <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                        {pos}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
              {errors.position && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.position}
                </Text>
              )}
            </View>

            {/* Education Level */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Education Level <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.eduGrid}>
                {EDUCATION_LEVELS.map((level) => {
                  const isSelected = formData.educationLevel === level;
                  return (
                    <TouchableOpacity
                      key={level}
                      style={[styles.eduOption, isSelected && styles.eduOptionActive]}
                      onPress={() => handleChange('educationLevel', level)}
                    >
                      <Ionicons
                        name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                        size={16}
                        color={isSelected ? colors.white : colors.primary}
                      />
                      <Text style={[styles.eduText, isSelected && styles.eduTextActive]}>
                        {level}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.educationLevel && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.educationLevel}
                </Text>
              )}
            </View>

            {/* Years of Experience (>= 0) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Years of Experience (&ge; 0) <Text style={styles.required}>*</Text>
              </Text>
              <View
                style={[
                  styles.inputWrapper,
                  errors.yearsOfExperience ? styles.inputError : null,
                ]}
              >
                <Ionicons name="time-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 3 (or 0 for fresher)"
                  placeholderTextColor="#94A3B8"
                  value={formData.yearsOfExperience}
                  onChangeText={(val) => handleChange('yearsOfExperience', val)}
                  keyboardType="numeric"
                />
              </View>
              {errors.yearsOfExperience && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.yearsOfExperience}
                </Text>
              )}
            </View>

            {/* CV Attachment Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Curriculum Vitae (CV) <Text style={styles.required}>*</Text>
              </Text>
              {formData.cvFileName ? (
                <View style={styles.attachedCvBox}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: 8 }}>
                    <Ionicons name="document-attach" size={24} color={colors.primary} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cvFileNameText} numberOfLines={1}>
                        {formData.cvFileName}
                      </Text>
                      <Text style={styles.cvFileSizeText}>PDF Document • Attached</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={handleRemoveCv}>
                    <Ionicons name="close-circle" size={20} color={colors.error} />
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={[styles.uploadButton, errors.cvFileName ? styles.uploadButtonError : null]}
                  onPress={handleSimulateCvUpload}
                  activeOpacity={0.7}
                >
                  <Ionicons name="cloud-upload-outline" size={22} color={colors.primary} />
                  <Text style={styles.uploadButtonText}>Select / Attach CV Document</Text>
                </TouchableOpacity>
              )}
              {errors.cvFileName && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.cvFileName}
                </Text>
              )}
            </View>

            {/* Cover Letter (min 50 chars) */}
            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>
                  Cover Letter (min 50 chars) <Text style={styles.required}>*</Text>
                </Text>
                <Text
                  style={[
                    styles.counterText,
                    formData.coverLetter.length >= 50 ? styles.counterValid : styles.counterInvalid,
                  ]}
                >
                  {formData.coverLetter.length}/50 chars
                </Text>
              </View>
              <View
                style={[
                  styles.inputWrapper,
                  errors.coverLetter ? styles.inputError : null,
                  { height: 90 },
                ]}
              >
                <TextInput
                  style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
                  placeholder="Explain why you are an ideal fit for this position (minimum 50 characters)..."
                  placeholderTextColor="#94A3B8"
                  value={formData.coverLetter}
                  onChangeText={(val) => handleChange('coverLetter', val)}
                  multiline
                />
              </View>
              {errors.coverLetter && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.coverLetter}
                </Text>
              )}
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitButtonText}>Submit Application</Text>
              <Ionicons name="paper-plane-outline" size={18} color={colors.white} style={{ marginLeft: 6 }} />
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
  counterText: {
    fontFamily: font.family,
    fontSize: 12,
    fontWeight: '700',
  },
  counterValid: {
    color: colors.primary,
  },
  counterInvalid: {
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
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  chipTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  eduGrid: {
    gap: 8,
  },
  eduOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
    gap: 10,
  },
  eduOptionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  eduText: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textSecondary,
  },
  eduTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    backgroundColor: colors.primarySurface,
    gap: 8,
  },
  uploadButtonError: {
    borderColor: colors.errorBorder,
    backgroundColor: colors.errorBg,
  },
  uploadButtonText: {
    fontFamily: font.family,
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  attachedCvBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySurface,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: 10,
    padding: 12,
  },
  cvFileNameText: {
    fontFamily: font.family,
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  cvFileSizeText: {
    fontFamily: font.family,
    fontSize: 11,
    color: colors.textMuted,
  },
  submitButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  submitButtonText: {
    fontFamily: font.family,
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  successCard: {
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
  successTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  successSubtitle: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  challengeBoxPassed: {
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
  challengeBoxText: {
    fontFamily: font.family,
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  summaryTable: {
    width: '100%',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 20,
    gap: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  summaryKey: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '500',
  },
  summaryVal: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
    maxWidth: '55%',
    textAlign: 'right',
  },
  resetButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButtonText: {
    fontFamily: font.family,
    color: colors.white,
    fontWeight: '600',
    fontSize: 15,
  },
});

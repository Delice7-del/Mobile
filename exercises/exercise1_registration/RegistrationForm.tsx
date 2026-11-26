import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  RegistrationFormData,
  RegistrationErrors,
  validateRegistrationForm,
} from './validation';
import { font, injectLexendWebFont } from '../../theme/typography';
import { colors } from '../../theme/colors';

export default function RegistrationForm() {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    acceptTerms: false,
  });

  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<RegistrationFormData | null>(null);

  useEffect(() => {
    injectLexendWebFont();
  }, []);

  const handleChange = (field: keyof RegistrationFormData, value: string | boolean) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (isSubmitted) {
      const liveErrors = validateRegistrationForm(updated);
      setErrors(liveErrors);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const validationErrors = validateRegistrationForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData({ ...formData });
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phoneNumber: '',
      acceptTerms: false,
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
            <Ionicons name="person-add" size={30} color={colors.white} />
          </View>
          <Text style={styles.headerTitle}>User Registration</Text>
          <Text style={styles.headerSubtitle}>
            Exercise #1: Create a new account with validated fields
          </Text>
        </View>

        {/* Success Card (Dark Blue & White) */}
        {submittedData ? (
          <View style={styles.successCard}>
            <View style={styles.successIconBadge}>
              <Ionicons name="checkmark-circle" size={48} color={colors.primary} />
            </View>
            <Text style={styles.successTitle}>Registration Successful!</Text>
            <Text style={styles.successDescription}>
              Your account has been created with all validation rules satisfied.
            </Text>

            <View style={styles.summaryBox}>
              <Text style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Full Name: </Text>
                {submittedData.fullName}
              </Text>
              <Text style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Email: </Text>
                {submittedData.email}
              </Text>
              <Text style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Phone: </Text>
                {submittedData.phoneNumber}
              </Text>
              <Text style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Terms Accepted: </Text>
                Yes
              </Text>
            </View>

            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <Ionicons name="refresh-outline" size={18} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.resetButtonText}>Register Another Account</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formContainer}>
            {/* Full Name Field */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Full Name <Text style={styles.required}>*</Text>
              </Text>
              <View
                style={[
                  styles.inputWrapper,
                  errors.fullName ? styles.inputErrorBorder : null,
                ]}
              >
                <Ionicons name="person-outline" size={18} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. John Doe"
                  placeholderTextColor="#94A3B8"
                  value={formData.fullName}
                  onChangeText={(val) => handleChange('fullName', val)}
                  autoCapitalize="words"
                />
              </View>
              {errors.fullName && (
                <View style={styles.errorRow}>
                  <Ionicons name="alert-circle" size={14} color={colors.error} />
                  <Text style={styles.errorText}>{errors.fullName}</Text>
                </View>
              )}
            </View>

            {/* Email Field */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Email Address <Text style={styles.required}>*</Text>
              </Text>
              <View
                style={[
                  styles.inputWrapper,
                  errors.email ? styles.inputErrorBorder : null,
                ]}
              >
                <Ionicons name="mail-outline" size={18} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. john@example.com"
                  placeholderTextColor="#94A3B8"
                  value={formData.email}
                  onChangeText={(val) => handleChange('email', val)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {errors.email && (
                <View style={styles.errorRow}>
                  <Ionicons name="alert-circle" size={14} color={colors.error} />
                  <Text style={styles.errorText}>{errors.email}</Text>
                </View>
              )}
            </View>

            {/* Password Field */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Password (min 8 chars) <Text style={styles.required}>*</Text>
              </Text>
              <View
                style={[
                  styles.inputWrapper,
                  errors.password ? styles.inputErrorBorder : null,
                ]}
              >
                <Ionicons name="lock-closed-outline" size={18} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter secure password"
                  placeholderTextColor="#94A3B8"
                  value={formData.password}
                  onChangeText={(val) => handleChange('password', val)}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color={colors.primary}
                  />
                </TouchableOpacity>
              </View>
              {errors.password && (
                <View style={styles.errorRow}>
                  <Ionicons name="alert-circle" size={14} color={colors.error} />
                  <Text style={styles.errorText}>{errors.password}</Text>
                </View>
              )}
            </View>

            {/* Confirm Password Field */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Confirm Password <Text style={styles.required}>*</Text>
              </Text>
              <View
                style={[
                  styles.inputWrapper,
                  errors.confirmPassword ? styles.inputErrorBorder : null,
                ]}
              >
                <Ionicons name="shield-checkmark-outline" size={18} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Re-enter password"
                  placeholderTextColor="#94A3B8"
                  value={formData.confirmPassword}
                  onChangeText={(val) => handleChange('confirmPassword', val)}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Ionicons
                    name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color={colors.primary}
                  />
                </TouchableOpacity>
              </View>
              {errors.confirmPassword && (
                <View style={styles.errorRow}>
                  <Ionicons name="alert-circle" size={14} color={colors.error} />
                  <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                </View>
              )}
            </View>

            {/* Phone Number Field */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Phone Number <Text style={styles.required}>*</Text>
              </Text>
              <View
                style={[
                  styles.inputWrapper,
                  errors.phoneNumber ? styles.inputErrorBorder : null,
                ]}
              >
                <Ionicons name="call-outline" size={18} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 0788123456"
                  placeholderTextColor="#94A3B8"
                  value={formData.phoneNumber}
                  onChangeText={(val) => handleChange('phoneNumber', val)}
                  keyboardType="phone-pad"
                />
              </View>
              {errors.phoneNumber && (
                <View style={styles.errorRow}>
                  <Ionicons name="alert-circle" size={14} color={colors.error} />
                  <Text style={styles.errorText}>{errors.phoneNumber}</Text>
                </View>
              )}
            </View>

            {/* Accept Terms (Switch) */}
            <View style={styles.termsContainer}>
              <View style={styles.termsRow}>
                <Switch
                  value={formData.acceptTerms}
                  onValueChange={(val) => handleChange('acceptTerms', val)}
                  trackColor={{ false: colors.border, true: colors.primaryBorder }}
                  thumbColor={formData.acceptTerms ? colors.primary : colors.white}
                />
                <Text style={styles.termsText}>
                  I accept the <Text style={styles.termsLink}>Terms and Conditions</Text>
                </Text>
              </View>
              {errors.acceptTerms && (
                <View style={styles.errorRow}>
                  <Ionicons name="alert-circle" size={14} color={colors.error} />
                  <Text style={styles.errorText}>{errors.acceptTerms}</Text>
                </View>
              )}
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitButtonText}>Create Account</Text>
              <Ionicons name="arrow-forward" size={18} color={colors.white} style={{ marginLeft: 6 }} />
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
  formContainer: {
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
  inputErrorBorder: {
    borderColor: colors.errorBorder,
    backgroundColor: colors.errorBg,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: font.family,
    fontSize: 14,
    color: colors.textPrimary,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 4,
  },
  errorText: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.error,
    fontWeight: '500',
  },
  termsContainer: {
    marginVertical: 10,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  termsText: {
    flex: 1,
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textSecondary,
  },
  termsLink: {
    color: colors.primary,
    fontWeight: '700',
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
  successIconBadge: {
    marginBottom: 8,
  },
  successTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 6,
  },
  successDescription: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: 18,
  },
  summaryBox: {
    width: '100%',
    backgroundColor: colors.primarySurface,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    gap: 8,
  },
  summaryRow: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.primaryDark,
  },
  summaryLabel: {
    fontWeight: '700',
    color: colors.primary,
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
    fontSize: 14,
  },
});

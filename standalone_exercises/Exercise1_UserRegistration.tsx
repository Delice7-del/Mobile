import React, { useState } from 'react';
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
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FONT_FAMILY = Platform.select({
  web: "'Lexend', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  default: 'Lexend',
});

interface FormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  acceptTerms: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  phoneNumber?: string;
  acceptTerms?: string;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    acceptTerms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};

    if (!data.fullName || data.fullName.trim() === '') {
      errs.fullName = 'Full name is required.';
    } else if (data.fullName.trim().length < 3) {
      errs.fullName = 'Full name must contain at least 3 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || data.email.trim() === '') {
      errs.email = 'Email address is required.';
    } else if (!emailRegex.test(data.email.trim())) {
      errs.email = 'Email address is invalid.';
    }

    if (!data.password) {
      errs.password = 'Password is required.';
    } else if (data.password.length < 8) {
      errs.password = 'Password must contain at least 8 characters.';
    }

    if (!data.confirmPassword) {
      errs.confirmPassword = 'Confirm password is required.';
    } else if (data.confirmPassword !== data.password) {
      errs.confirmPassword = 'Passwords do not match.';
    }

    const phoneDigits = data.phoneNumber.replace(/[^0-9]/g, '');
    if (!data.phoneNumber || data.phoneNumber.trim() === '') {
      errs.phoneNumber = 'Phone number is required.';
    } else if (phoneDigits.length < 10) {
      errs.phoneNumber = 'Phone number must contain at least 10 digits.';
    }

    if (!data.acceptTerms) {
      errs.acceptTerms = 'You must accept the terms and conditions.';
    }

    return errs;
  };

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (isSubmitted) {
      setErrors(validate(updated));
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const validationErrors = validate(formData);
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
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Ionicons name="person-add" size={30} color="#FFFFFF" />
            </View>
            <Text style={styles.headerTitle}>User Registration</Text>
            <Text style={styles.headerSubtitle}>
              Exercise #1 (Slide 36): Account Creation with Validation
            </Text>
          </View>

          {submittedData ? (
            <View style={styles.successCard}>
              <Ionicons name="checkmark-circle" size={48} color="#1E3A8A" />
              <Text style={styles.successTitle}>Registration Successful!</Text>
              <Text style={styles.successDescription}>
                All validation rules were passed successfully.
              </Text>
              <View style={styles.summaryBox}>
                <Text style={styles.summaryRow}>Name: {submittedData.fullName}</Text>
                <Text style={styles.summaryRow}>Email: {submittedData.email}</Text>
                <Text style={styles.summaryRow}>Phone: {submittedData.phoneNumber}</Text>
              </View>
              <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
                <Text style={styles.resetButtonText}>Register Another User</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.formContainer}>
              {/* Full Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name *</Text>
                <View style={[styles.inputWrapper, errors.fullName ? styles.inputError : null]}>
                  <TextInput
                    style={styles.input}
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChangeText={(val) => handleChange('fullName', val)}
                  />
                </View>
                {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}
              </View>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address *</Text>
                <View style={[styles.inputWrapper, errors.email ? styles.inputError : null]}>
                  <TextInput
                    style={styles.input}
                    placeholder="john@example.com"
                    value={formData.email}
                    onChangeText={(val) => handleChange('email', val)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
                {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password (min 8 chars) *</Text>
                <View style={[styles.inputWrapper, errors.password ? styles.inputError : null]}>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter password"
                    value={formData.password}
                    onChangeText={(val) => handleChange('password', val)}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color="#1E3A8A"
                    />
                  </TouchableOpacity>
                </View>
                {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
              </View>

              {/* Confirm Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Confirm Password *</Text>
                <View style={[styles.inputWrapper, errors.confirmPassword ? styles.inputError : null]}>
                  <TextInput
                    style={styles.input}
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChangeText={(val) => handleChange('confirmPassword', val)}
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                  />
                  <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                    <Ionicons
                      name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color="#1E3A8A"
                    />
                  </TouchableOpacity>
                </View>
                {errors.confirmPassword && (
                  <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                )}
              </View>

              {/* Phone Number */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Phone Number *</Text>
                <View style={[styles.inputWrapper, errors.phoneNumber ? styles.inputError : null]}>
                  <TextInput
                    style={styles.input}
                    placeholder="0788123456"
                    value={formData.phoneNumber}
                    onChangeText={(val) => handleChange('phoneNumber', val)}
                    keyboardType="phone-pad"
                  />
                </View>
                {errors.phoneNumber && <Text style={styles.errorText}>{errors.phoneNumber}</Text>}
              </View>

              {/* Terms Switch */}
              <View style={styles.termsRow}>
                <Switch
                  value={formData.acceptTerms}
                  onValueChange={(val) => handleChange('acceptTerms', val)}
                  trackColor={{ false: '#CBD5E1', true: '#BFDBFE' }}
                  thumbColor={formData.acceptTerms ? '#1E3A8A' : '#FFFFFF'}
                />
                <Text style={styles.termsText}>I accept the Terms and Conditions</Text>
              </View>
              {errors.acceptTerms && <Text style={styles.errorText}>{errors.acceptTerms}</Text>}

              {/* Submit Button */}
              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Create Account</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC' },
  keyboardContainer: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 20 },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1E3A8A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: { fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: '700', color: '#0F172A' },
  headerSubtitle: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 2 },
  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  inputGroup: { marginBottom: 14 },
  label: { fontFamily: FONT_FAMILY, fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 46,
  },
  inputError: { borderColor: '#DC2626', backgroundColor: '#FEF2F2' },
  input: { flex: 1, fontFamily: FONT_FAMILY, fontSize: 14, color: '#0F172A' },
  errorText: { fontFamily: FONT_FAMILY, fontSize: 12, color: '#DC2626', marginTop: 4, fontWeight: '500' },
  termsRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 10 },
  termsText: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#334155', flex: 1 },
  submitButton: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: { fontFamily: FONT_FAMILY, color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  successCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  successTitle: { fontFamily: FONT_FAMILY, fontSize: 20, fontWeight: '700', color: '#1E3A8A', marginTop: 8 },
  successDescription: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#64748B', textAlign: 'center', marginVertical: 8 },
  summaryBox: {
    width: '100%',
    backgroundColor: '#EFF6FF',
    padding: 12,
    borderRadius: 8,
    marginVertical: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  summaryRow: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#1E3A8A' },
  resetButton: { backgroundColor: '#1E3A8A', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 6 },
  resetButtonText: { fontFamily: FONT_FAMILY, color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
});

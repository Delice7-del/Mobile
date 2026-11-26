import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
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

const ATTENDANCE = ['Physical', 'Virtual'];
const DAYS = ['1', '2', '3'];

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  jobTitle: string;
  attendanceType: string;
  numberOfDays: string;
  dietaryRequirement: string;
}

interface FormErrors {
  [key: string]: string | undefined;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    jobTitle: '',
    attendanceType: 'Physical',
    numberOfDays: '2',
    dietaryRequirement: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confirmed, setConfirmed] = useState<FormData | null>(null);

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};

    if (!data.fullName || data.fullName.trim() === '') {
      errs.fullName = 'Full name is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email.trim())) {
      errs.email = 'Valid email is required.';
    }

    if (!data.phone || data.phone.trim() === '') {
      errs.phone = 'Phone number is required.';
    }

    if (!data.organization || data.organization.trim() === '') {
      errs.organization = 'Organization is required.';
    }

    if (!data.jobTitle || data.jobTitle.trim() === '') {
      errs.jobTitle = 'Job title is required.';
    }

    if (!data.attendanceType) {
      errs.attendanceType = 'Attendance type is required.';
    }

    if (!data.numberOfDays || data.numberOfDays.trim() === '') {
      errs.numberOfDays = 'Number of days is required.';
    } else {
      const d = parseInt(data.numberOfDays.trim(), 10);
      if (isNaN(d) || d < 1 || d > 3) {
        errs.numberOfDays = 'Number of days must be between 1 and 3.';
      }
    }

    return errs;
  };

  const handleChange = (field: keyof FormData, val: string) => {
    const updated = { ...formData, [field]: val };
    setFormData(updated);
    if (isSubmitted) setErrors(validate(updated));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const errs = validate(formData);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setConfirmed({ ...formData });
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
      dietaryRequirement: '',
    });
    setErrors({});
    setIsSubmitted(false);
    setConfirmed(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Ionicons name="calendar" size={30} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>Event Registration</Text>
            <Text style={styles.subtitle}>Exercise #7 (Slide 42) Tech Conference Form</Text>
          </View>

          {confirmed ? (
            <View style={styles.confirmBox}>
              <Ionicons name="checkmark-done-circle" size={50} color="#1E3A8A" />

              <Text style={styles.challengeHeading}>Registration Successful</Text>

              <View style={styles.summaryCardBox}>
                <Text style={styles.summaryLine}>
                  <Text style={styles.boldLabel}>Name:</Text> {confirmed.fullName}
                </Text>
                <Text style={styles.summaryLine}>
                  <Text style={styles.boldLabel}>Organization:</Text> {confirmed.organization}
                </Text>
                <Text style={styles.summaryLine}>
                  <Text style={styles.boldLabel}>Attendance:</Text> {confirmed.attendanceType}
                </Text>
                <Text style={styles.summaryLine}>
                  <Text style={styles.boldLabel}>Days:</Text> {confirmed.numberOfDays}
                </Text>
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={handleReset}>
                <Text style={styles.submitBtnText}>Register Another</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.card}>
              {/* Full Name */}
              <View style={styles.group}>
                <Text style={styles.label}>Full Name *</Text>
                <TextInput
                  style={[styles.input, errors.fullName && styles.inputErr]}
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChangeText={(val) => handleChange('fullName', val)}
                />
                {errors.fullName && <Text style={styles.errText}>{errors.fullName}</Text>}
              </View>

              {/* Email */}
              <View style={styles.group}>
                <Text style={styles.label}>Email Address *</Text>
                <TextInput
                  style={[styles.input, errors.email && styles.inputErr]}
                  placeholder="john@example.com"
                  value={formData.email}
                  onChangeText={(val) => handleChange('email', val)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                {errors.email && <Text style={styles.errText}>{errors.email}</Text>}
              </View>

              {/* Phone */}
              <View style={styles.group}>
                <Text style={styles.label}>Phone Number *</Text>
                <TextInput
                  style={[styles.input, errors.phone && styles.inputErr]}
                  placeholder="0788123456"
                  value={formData.phone}
                  onChangeText={(val) => handleChange('phone', val)}
                  keyboardType="phone-pad"
                />
                {errors.phone && <Text style={styles.errText}>{errors.phone}</Text>}
              </View>

              {/* Organization */}
              <View style={styles.group}>
                <Text style={styles.label}>Organization *</Text>
                <TextInput
                  style={[styles.input, errors.organization && styles.inputErr]}
                  placeholder="e.g. ABC Ltd"
                  value={formData.organization}
                  onChangeText={(val) => handleChange('organization', val)}
                />
                {errors.organization && (
                  <Text style={styles.errText}>{errors.organization}</Text>
                )}
              </View>

              {/* Job Title */}
              <View style={styles.group}>
                <Text style={styles.label}>Job Title *</Text>
                <TextInput
                  style={[styles.input, errors.jobTitle && styles.inputErr]}
                  placeholder="Software Engineer"
                  value={formData.jobTitle}
                  onChangeText={(val) => handleChange('jobTitle', val)}
                />
                {errors.jobTitle && <Text style={styles.errText}>{errors.jobTitle}</Text>}
              </View>

              {/* Attendance Type (Selection Control) */}
              <View style={styles.group}>
                <Text style={styles.label}>Attendance Type *</Text>
                <View style={styles.row}>
                  {ATTENDANCE.map((att) => (
                    <TouchableOpacity
                      key={att}
                      style={[styles.chip, formData.attendanceType === att && styles.chipActive]}
                      onPress={() => handleChange('attendanceType', att)}
                    >
                      <Text
                        style={[styles.chipText, formData.attendanceType === att && styles.chipTextActive]}
                      >
                        {att}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.attendanceType && (
                  <Text style={styles.errText}>{errors.attendanceType}</Text>
                )}
              </View>

              {/* Number of Days (1-3) */}
              <View style={styles.group}>
                <Text style={styles.label}>Number of Days (1 to 3) *</Text>
                <View style={styles.row}>
                  {DAYS.map((d) => (
                    <TouchableOpacity
                      key={d}
                      style={[styles.dayChip, formData.numberOfDays === d && styles.dayChipActive]}
                      onPress={() => handleChange('numberOfDays', d)}
                    >
                      <Text
                        style={[styles.dayText, formData.numberOfDays === d && styles.dayTextActive]}
                      >
                        {d} {d === '1' ? 'Day' : 'Days'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.numberOfDays && (
                  <Text style={styles.errText}>{errors.numberOfDays}</Text>
                )}
              </View>

              {/* Dietary Requirement */}
              <View style={styles.group}>
                <Text style={styles.label}>Dietary Requirement (Optional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="None, Vegetarian, Halal, etc."
                  value={formData.dietaryRequirement}
                  onChangeText={(val) => handleChange('dietaryRequirement', val)}
                />
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <Text style={styles.submitBtnText}>Register Now</Text>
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
  scroll: { padding: 20, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 16 },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1E3A8A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: { fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: '700', color: '#0F172A' },
  subtitle: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#64748B' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  group: { marginBottom: 12 },
  label: { fontFamily: FONT_FAMILY, fontSize: 13, fontWeight: '600', color: '#334155', marginBottom: 4 },
  input: {
    fontFamily: FONT_FAMILY,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 14,
  },
  inputErr: { borderColor: '#DC2626', backgroundColor: '#FEF2F2' },
  errText: { fontFamily: FONT_FAMILY, color: '#DC2626', fontSize: 11, marginTop: 3 },
  row: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
  },
  chipActive: { backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' },
  chipText: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#475569', fontWeight: '500' },
  chipTextActive: { color: '#FFFFFF', fontWeight: '700' },
  dayChip: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
  },
  dayChipActive: { backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' },
  dayText: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#475569', fontWeight: '500' },
  dayTextActive: { color: '#FFFFFF', fontWeight: '700' },
  submitBtn: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnText: { fontFamily: FONT_FAMILY, color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  confirmBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  challengeHeading: {
    fontFamily: FONT_FAMILY,
    fontSize: 20,
    fontWeight: '800',
    color: '#1E3A8A',
    marginTop: 8,
    marginBottom: 12,
  },
  summaryCardBox: {
    width: '100%',
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    padding: 14,
    marginVertical: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  summaryLine: { fontFamily: FONT_FAMILY, fontSize: 14, color: '#0F172A' },
  boldLabel: { fontWeight: '700', color: '#1E3A8A' },
});

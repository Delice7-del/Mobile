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

const GENDERS = ['Male', 'Female', 'Other'];
const PROGRAMS = [
  'Computer Science',
  'Software Engineering',
  'Information Technology',
  'Business Administration',
  'Data Science',
];

interface FormData {
  studentName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  email: string;
  phone: string;
  previousSchool: string;
  program: string;
  academicScore: string;
}

interface FormErrors {
  [key: string]: string | undefined;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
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

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confirmed, setConfirmed] = useState<FormData | null>(null);

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};

    if (!data.studentName || data.studentName.trim() === '') {
      errs.studentName = 'Student name is required.';
    }

    if (!data.dateOfBirth || data.dateOfBirth.trim() === '') {
      errs.dateOfBirth = 'Date of birth is required.';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(data.dateOfBirth.trim())) {
      errs.dateOfBirth = 'Format must be YYYY-MM-DD.';
    }

    if (!data.gender) {
      errs.gender = 'Gender selection is required.';
    }

    if (!data.nationality || data.nationality.trim() === '') {
      errs.nationality = 'Nationality is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email.trim())) {
      errs.email = 'Valid email is required.';
    }

    if (!data.phone || data.phone.trim() === '') {
      errs.phone = 'Phone number is required.';
    }

    if (!data.previousSchool || data.previousSchool.trim() === '') {
      errs.previousSchool = 'Previous school is required.';
    }

    if (!data.program) {
      errs.program = 'Program selection is required.';
    }

    if (!data.academicScore || data.academicScore.trim() === '') {
      errs.academicScore = 'Academic score is required.';
    } else {
      const score = parseFloat(data.academicScore);
      if (isNaN(score) || score < 0 || score > 100) {
        errs.academicScore = 'Score must be a number between 0 and 100.';
      } else if (score < 50) {
        errs.academicScore = 'Challenge Rule: Academic Score must be at least 50 for the application to proceed.';
      }
    }

    return errs;
  };

  const handleChange = (field: keyof FormData, val: string) => {
    const updated = { ...formData, [field]: val };
    setFormData(updated);
    if (isSubmitted) {
      setErrors(validate(updated));
    }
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
              <Ionicons name="school" size={30} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>Student Admission Form</Text>
            <Text style={styles.subtitle}>Exercise #2 (Slide 37) with Challenge</Text>
          </View>

          {confirmed ? (
            <View style={styles.confirmBox}>
              <Ionicons name="checkmark-done-circle" size={50} color="#1E3A8A" />
              <Text style={styles.confirmTitle}>Application Submitted!</Text>
              <Text style={styles.confirmSub}>Meets all requirements including score &ge; 50%.</Text>
              <View style={styles.table}>
                <Text style={styles.tableRow}>Name: {confirmed.studentName}</Text>
                <Text style={styles.tableRow}>Program: {confirmed.program}</Text>
                <Text style={styles.tableRow}>Gender: {confirmed.gender}</Text>
                <Text style={styles.tableRow}>Score: {confirmed.academicScore}%</Text>
              </View>
              <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
                <Text style={styles.resetBtnText}>New Application</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.card}>
              <View style={styles.challengeBox}>
                <Text style={styles.challengeText}>
                  Challenge Rule: Academic Score must be at least 50.
                </Text>
              </View>

              {/* Student Name */}
              <View style={styles.group}>
                <Text style={styles.label}>Student Name *</Text>
                <TextInput
                  style={[styles.input, errors.studentName && styles.inputErr]}
                  placeholder="Student name"
                  value={formData.studentName}
                  onChangeText={(val) => handleChange('studentName', val)}
                />
                {errors.studentName && <Text style={styles.errText}>{errors.studentName}</Text>}
              </View>

              {/* DOB */}
              <View style={styles.group}>
                <Text style={styles.label}>Date of Birth (YYYY-MM-DD) *</Text>
                <TextInput
                  style={[styles.input, errors.dateOfBirth && styles.inputErr]}
                  placeholder="2005-01-20"
                  value={formData.dateOfBirth}
                  onChangeText={(val) => handleChange('dateOfBirth', val)}
                />
                {errors.dateOfBirth && <Text style={styles.errText}>{errors.dateOfBirth}</Text>}
              </View>

              {/* Gender */}
              <View style={styles.group}>
                <Text style={styles.label}>Gender *</Text>
                <View style={styles.row}>
                  {GENDERS.map((g) => (
                    <TouchableOpacity
                      key={g}
                      style={[styles.chip, formData.gender === g && styles.chipActive]}
                      onPress={() => handleChange('gender', g)}
                    >
                      <Text
                        style={[styles.chipText, formData.gender === g && styles.chipTextActive]}
                      >
                        {g}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.gender && <Text style={styles.errText}>{errors.gender}</Text>}
              </View>

              {/* Nationality */}
              <View style={styles.group}>
                <Text style={styles.label}>Nationality *</Text>
                <TextInput
                  style={[styles.input, errors.nationality && styles.inputErr]}
                  placeholder="Nationality"
                  value={formData.nationality}
                  onChangeText={(val) => handleChange('nationality', val)}
                />
                {errors.nationality && <Text style={styles.errText}>{errors.nationality}</Text>}
              </View>

              {/* Email */}
              <View style={styles.group}>
                <Text style={styles.label}>Email Address *</Text>
                <TextInput
                  style={[styles.input, errors.email && styles.inputErr]}
                  placeholder="email@example.com"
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
                  placeholder="Phone number"
                  value={formData.phone}
                  onChangeText={(val) => handleChange('phone', val)}
                  keyboardType="phone-pad"
                />
                {errors.phone && <Text style={styles.errText}>{errors.phone}</Text>}
              </View>

              {/* Previous School */}
              <View style={styles.group}>
                <Text style={styles.label}>Previous School *</Text>
                <TextInput
                  style={[styles.input, errors.previousSchool && styles.inputErr]}
                  placeholder="Previous school"
                  value={formData.previousSchool}
                  onChangeText={(val) => handleChange('previousSchool', val)}
                />
                {errors.previousSchool && (
                  <Text style={styles.errText}>{errors.previousSchool}</Text>
                )}
              </View>

              {/* Program */}
              <View style={styles.group}>
                <Text style={styles.label}>Program *</Text>
                {PROGRAMS.map((prog) => (
                  <TouchableOpacity
                    key={prog}
                    style={[styles.progRow, formData.program === prog && styles.progRowActive]}
                    onPress={() => handleChange('program', prog)}
                  >
                    <Ionicons
                      name={
                        formData.program === prog
                          ? 'radio-button-on'
                          : 'radio-button-off'
                      }
                      size={18}
                      color={formData.program === prog ? '#1E3A8A' : '#94A3B8'}
                    />
                    <Text style={{ marginLeft: 8, fontSize: 13, fontFamily: FONT_FAMILY }}>{prog}</Text>
                  </TouchableOpacity>
                ))}
                {errors.program && <Text style={styles.errText}>{errors.program}</Text>}
              </View>

              {/* Academic Score */}
              <View style={styles.group}>
                <Text style={styles.label}>Academic Score (0-100) *</Text>
                <TextInput
                  style={[styles.input, errors.academicScore && styles.inputErr]}
                  placeholder="e.g. 75"
                  value={formData.academicScore}
                  onChangeText={(val) => handleChange('academicScore', val)}
                  keyboardType="numeric"
                />
                {errors.academicScore && (
                  <Text style={styles.errText}>{errors.academicScore}</Text>
                )}
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <Text style={styles.submitBtnText}>Submit Application</Text>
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  challengeBox: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FCD34D',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  challengeText: { fontFamily: FONT_FAMILY, color: '#B45309', fontSize: 12, fontWeight: '600' },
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
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
  },
  chipActive: { backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' },
  chipText: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#475569', fontWeight: '500' },
  chipTextActive: { color: '#FFFFFF' },
  progRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    marginBottom: 6,
  },
  progRowActive: { borderColor: '#1E3A8A', backgroundColor: '#EFF6FF' },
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
  confirmTitle: { fontFamily: FONT_FAMILY, fontSize: 20, fontWeight: '700', color: '#1E3A8A', marginTop: 8 },
  confirmSub: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#64748B', marginVertical: 6, textAlign: 'center' },
  table: {
    width: '100%',
    backgroundColor: '#EFF6FF',
    padding: 12,
    borderRadius: 8,
    marginVertical: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  tableRow: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#1E3A8A' },
  resetBtn: { backgroundColor: '#1E3A8A', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 6 },
  resetBtnText: { fontFamily: FONT_FAMILY, color: '#FFFFFF', fontWeight: '600' },
});

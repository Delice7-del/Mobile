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

const POSITIONS = ['Mobile App Developer', 'Frontend Engineer', 'Backend Developer', 'UI/UX Designer'];
const EDU_LEVELS = ['High School', "Bachelor's Degree", "Master's Degree", 'PhD'];

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  educationLevel: string;
  yearsOfExperience: string;
  coverLetter: string;
  cvAttached: boolean;
}

interface FormErrors {
  [key: string]: string | undefined;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    position: 'Mobile App Developer',
    educationLevel: "Bachelor's Degree",
    yearsOfExperience: '',
    coverLetter: '',
    cvAttached: false,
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

    if (!data.position) {
      errs.position = 'Position is required.';
    }

    if (!data.educationLevel) {
      errs.educationLevel = 'Education level is required.';
    }

    if (!data.yearsOfExperience || data.yearsOfExperience.trim() === '') {
      errs.yearsOfExperience = 'Years of experience is required.';
    } else {
      const exp = parseFloat(data.yearsOfExperience);
      if (isNaN(exp) || exp < 0) {
        errs.yearsOfExperience = 'Years of experience must be 0 or greater.';
      }
    }

    if (!data.coverLetter || data.coverLetter.trim().length < 50) {
      errs.coverLetter = `Cover letter must be at least 50 characters (currently ${data.coverLetter.length}).`;
    }

    if (!data.cvAttached) {
      errs.cvAttached = 'A CV file must be selected/attached.';
    }

    return errs;
  };

  const handleChange = (field: keyof FormData, val: string | boolean) => {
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
      position: 'Mobile App Developer',
      educationLevel: "Bachelor's Degree",
      yearsOfExperience: '',
      coverLetter: '',
      cvAttached: false,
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
              <Ionicons name="briefcase" size={30} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>Job Application Form</Text>
            <Text style={styles.subtitle}>Exercise #5 (Slide 40) Recruitment Application</Text>
          </View>

          {confirmed ? (
            <View style={styles.confirmBox}>
              <Ionicons name="checkmark-done-circle" size={50} color="#1E3A8A" />
              <Text style={styles.confirmTitle}>Application submitted successfully</Text>
              <Text style={styles.confirmSub}>
                All validation rules passed and CV is attached.
              </Text>
              <View style={styles.table}>
                <Text style={styles.tableRow}>Name: {confirmed.fullName}</Text>
                <Text style={styles.tableRow}>Position: {confirmed.position}</Text>
                <Text style={styles.tableRow}>Education: {confirmed.educationLevel}</Text>
                <Text style={styles.tableRow}>Experience: {confirmed.yearsOfExperience} years</Text>
                <Text style={styles.tableRow}>CV: Attached (Resume.pdf)</Text>
              </View>
              <TouchableOpacity style={styles.submitBtn} onPress={handleReset}>
                <Text style={styles.submitBtnText}>Apply for Another Role</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.card}>
              {/* Full Name */}
              <View style={styles.group}>
                <Text style={styles.label}>Full Name *</Text>
                <TextInput
                  style={[styles.input, errors.fullName && styles.inputErr]}
                  placeholder="Applicant name"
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
                  placeholder="applicant@email.com"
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

              {/* Position */}
              <View style={styles.group}>
                <Text style={styles.label}>Position *</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {POSITIONS.map((p) => (
                    <TouchableOpacity
                      key={p}
                      style={[styles.chip, formData.position === p && styles.chipActive]}
                      onPress={() => handleChange('position', p)}
                    >
                      <Text style={[styles.chipText, formData.position === p && styles.chipTextActive]}>
                        {p}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Education Level */}
              <View style={styles.group}>
                <Text style={styles.label}>Education Level *</Text>
                {EDU_LEVELS.map((edu) => (
                  <TouchableOpacity
                    key={edu}
                    style={[styles.eduRow, formData.educationLevel === edu && styles.eduRowActive]}
                    onPress={() => handleChange('educationLevel', edu)}
                  >
                    <Ionicons
                      name={formData.educationLevel === edu ? 'radio-button-on' : 'radio-button-off'}
                      size={18}
                      color={formData.educationLevel === edu ? '#1E3A8A' : '#94A3B8'}
                    />
                    <Text style={{ marginLeft: 8, fontSize: 13, fontFamily: FONT_FAMILY }}>{edu}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Years Experience */}
              <View style={styles.group}>
                <Text style={styles.label}>Years of Experience (&ge; 0) *</Text>
                <TextInput
                  style={[styles.input, errors.yearsOfExperience && styles.inputErr]}
                  placeholder="e.g. 2"
                  value={formData.yearsOfExperience}
                  onChangeText={(val) => handleChange('yearsOfExperience', val)}
                  keyboardType="numeric"
                />
                {errors.yearsOfExperience && (
                  <Text style={styles.errText}>{errors.yearsOfExperience}</Text>
                )}
              </View>

              {/* CV Attached */}
              <View style={styles.group}>
                <Text style={styles.label}>CV Attachment *</Text>
                <TouchableOpacity
                  style={[styles.cvBtn, formData.cvAttached && styles.cvBtnActive]}
                  onPress={() => handleChange('cvAttached', !formData.cvAttached)}
                >
                  <Ionicons
                    name={formData.cvAttached ? 'checkmark-circle' : 'cloud-upload-outline'}
                    size={20}
                    color={formData.cvAttached ? '#FFFFFF' : '#1E3A8A'}
                  />
                  <Text style={{ marginLeft: 8, fontSize: 13, color: formData.cvAttached ? '#FFFFFF' : '#1E3A8A', fontWeight: '700', fontFamily: FONT_FAMILY }}>
                    {formData.cvAttached ? 'Resume_Candidate.pdf Attached' : 'Tap to attach CV / Resume'}
                  </Text>
                </TouchableOpacity>
                {errors.cvAttached && <Text style={styles.errText}>{errors.cvAttached}</Text>}
              </View>

              {/* Cover Letter (min 50 chars) */}
              <View style={styles.group}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.label}>Cover Letter (min 50 chars) *</Text>
                  <Text style={{ fontSize: 11, color: formData.coverLetter.length >= 50 ? '#1E3A8A' : '#DC2626', fontWeight: '700', fontFamily: FONT_FAMILY }}>
                    {formData.coverLetter.length}/50
                  </Text>
                </View>
                <TextInput
                  style={[styles.input, { height: 70, textAlignVertical: 'top' }, errors.coverLetter && styles.inputErr]}
                  placeholder="Explain your motivation and qualifications (min 50 chars)..."
                  value={formData.coverLetter}
                  onChangeText={(val) => handleChange('coverLetter', val)}
                  multiline
                />
                {errors.coverLetter && <Text style={styles.errText}>{errors.coverLetter}</Text>}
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
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    marginRight: 6,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  chipActive: { backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' },
  chipText: { fontFamily: FONT_FAMILY, fontSize: 12, color: '#475569' },
  chipTextActive: { color: '#FFFFFF', fontWeight: '700' },
  eduRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    marginBottom: 4,
  },
  eduRowActive: { borderColor: '#1E3A8A', backgroundColor: '#EFF6FF' },
  cvBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#1E3A8A',
    borderRadius: 8,
    paddingVertical: 12,
    backgroundColor: '#EFF6FF',
  },
  cvBtnActive: { borderStyle: 'solid', backgroundColor: '#1E3A8A' },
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
  table: { width: '100%', backgroundColor: '#EFF6FF', padding: 12, borderRadius: 8, marginVertical: 12, gap: 6, borderWidth: 1, borderColor: '#BFDBFE' },
  tableRow: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#1E3A8A' },
});

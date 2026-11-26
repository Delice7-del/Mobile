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

const DEPARTMENTS: Record<string, string[]> = {
  Cardiology: ['Dr. Alice Mwiza', 'Dr. Robert King'],
  Pediatrics: ['Dr. Sarah Johnson', 'Dr. Eric Mugabo'],
  Dermatology: ['Dr. Linda Uwase', 'Dr. David Chen'],
  'General Medicine': ['Dr. Paul Ndahiro', 'Dr. Grace Kelly'],
  Orthopedics: ['Dr. Marcus Vance', 'Dr. Diane Mukamana'],
};

const TIMES = ['09:00 AM', '10:30 AM', '02:00 PM', '04:00 PM'];

interface FormData {
  patientName: string;
  phoneNumber: string;
  email: string;
  department: string;
  doctor: string;
  appointmentDate: string;
  appointmentTime: string;
  reasonForVisit: string;
}

interface FormErrors {
  [key: string]: string | undefined;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    patientName: '',
    phoneNumber: '',
    email: '',
    department: 'General Medicine',
    doctor: DEPARTMENTS['General Medicine'][0],
    appointmentDate: '',
    appointmentTime: '09:00 AM',
    reasonForVisit: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confirmed, setConfirmed] = useState<FormData | null>(null);

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};

    if (!data.patientName || data.patientName.trim() === '') {
      errs.patientName = 'Patient name is required.';
    }

    if (!data.phoneNumber || data.phoneNumber.trim() === '') {
      errs.phoneNumber = 'Phone number is required.';
    } else if (data.phoneNumber.replace(/[^0-9]/g, '').length < 8) {
      errs.phoneNumber = 'Valid phone number is required.';
    }

    if (data.email && data.email.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email.trim())) {
        errs.email = 'Valid email is required (or leave blank).';
      }
    }

    if (!data.department) {
      errs.department = 'Department is required.';
    }

    if (!data.doctor) {
      errs.doctor = 'Doctor is required.';
    }

    if (!data.appointmentDate || data.appointmentDate.trim() === '') {
      errs.appointmentDate = 'Appointment date is required.';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(data.appointmentDate.trim())) {
      errs.appointmentDate = 'Format must be YYYY-MM-DD (e.g. 2026-12-05).';
    } else {
      const parts = data.appointmentDate.trim().split('-');
      const chosen = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (chosen < today) {
        errs.appointmentDate = 'Challenge Rule: The appointment date cannot be in the past.';
      }
    }

    if (!data.appointmentTime) {
      errs.appointmentTime = 'Time slot is required.';
    }

    if (!data.reasonForVisit || data.reasonForVisit.trim() === '') {
      errs.reasonForVisit = 'Reason for visit is required.';
    } else if (data.reasonForVisit.trim().length < 10) {
      errs.reasonForVisit = 'Reason for visit must contain at least 10 characters.';
    }

    return errs;
  };

  const handleDeptChange = (dept: string) => {
    const docs = DEPARTMENTS[dept] || [];
    const updated = {
      ...formData,
      department: dept,
      doctor: docs.length > 0 ? docs[0] : '',
    };
    setFormData(updated);
    if (isSubmitted) setErrors(validate(updated));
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
      patientName: '',
      phoneNumber: '',
      email: '',
      department: 'General Medicine',
      doctor: DEPARTMENTS['General Medicine'][0],
      appointmentDate: '',
      appointmentTime: '09:00 AM',
      reasonForVisit: '',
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
              <Ionicons name="medical" size={30} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>Hospital Appointment</Text>
            <Text style={styles.subtitle}>
              Exercise #4 (Slide 39) with Challenge (No Past Dates)
            </Text>
          </View>

          {confirmed ? (
            <View style={styles.confirmBox}>
              <Ionicons name="checkmark-done-circle" size={50} color="#1E3A8A" />
              <Text style={styles.confirmTitle}>Appointment Confirmed!</Text>
              <Text style={styles.confirmSub}>Scheduled successfully with the doctor.</Text>
              <View style={styles.table}>
                <Text style={styles.tableRow}>Patient: {confirmed.patientName}</Text>
                <Text style={styles.tableRow}>Doctor: {confirmed.doctor}</Text>
                <Text style={styles.tableRow}>Department: {confirmed.department}</Text>
                <Text style={styles.tableRow}>
                  Date & Time: {confirmed.appointmentDate} at {confirmed.appointmentTime}
                </Text>
                <Text style={styles.tableRow}>Reason: {confirmed.reasonForVisit}</Text>
              </View>
              <TouchableOpacity style={styles.submitBtn} onPress={handleReset}>
                <Text style={styles.submitBtnText}>Book Another</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.card}>
              <View style={styles.challengeBox}>
                <Text style={styles.challengeText}>
                  Challenge Rule: The appointment date cannot be in the past.
                </Text>
              </View>

              {/* Patient Name */}
              <View style={styles.group}>
                <Text style={styles.label}>Patient Name *</Text>
                <TextInput
                  style={[styles.input, errors.patientName && styles.inputErr]}
                  placeholder="Patient name"
                  value={formData.patientName}
                  onChangeText={(val) => handleChange('patientName', val)}
                />
                {errors.patientName && <Text style={styles.errText}>{errors.patientName}</Text>}
              </View>

              {/* Phone */}
              <View style={styles.group}>
                <Text style={styles.label}>Phone Number *</Text>
                <TextInput
                  style={[styles.input, errors.phoneNumber && styles.inputErr]}
                  placeholder="Phone number"
                  value={formData.phoneNumber}
                  onChangeText={(val) => handleChange('phoneNumber', val)}
                  keyboardType="phone-pad"
                />
                {errors.phoneNumber && <Text style={styles.errText}>{errors.phoneNumber}</Text>}
              </View>

              {/* Email */}
              <View style={styles.group}>
                <Text style={styles.label}>Email Address (Optional)</Text>
                <TextInput
                  style={[styles.input, errors.email && styles.inputErr]}
                  placeholder="email@example.com (optional)"
                  value={formData.email}
                  onChangeText={(val) => handleChange('email', val)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                {errors.email && <Text style={styles.errText}>{errors.email}</Text>}
              </View>

              {/* Department */}
              <View style={styles.group}>
                <Text style={styles.label}>Department *</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 6 }}>
                  {Object.keys(DEPARTMENTS).map((d) => (
                    <TouchableOpacity
                      key={d}
                      style={[styles.chip, formData.department === d && styles.chipActive]}
                      onPress={() => handleDeptChange(d)}
                    >
                      <Text
                        style={[styles.chipText, formData.department === d && styles.chipTextActive]}
                      >
                        {d}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Doctor */}
              <View style={styles.group}>
                <Text style={styles.label}>Doctor *</Text>
                {(DEPARTMENTS[formData.department] || []).map((doc) => (
                  <TouchableOpacity
                    key={doc}
                    style={[styles.docRow, formData.doctor === doc && styles.docRowActive]}
                    onPress={() => handleChange('doctor', doc)}
                  >
                    <Ionicons
                      name={formData.doctor === doc ? 'checkmark-circle' : 'ellipse-outline'}
                      size={18}
                      color={formData.doctor === doc ? '#1E3A8A' : '#94A3B8'}
                    />
                    <Text style={{ marginLeft: 8, fontSize: 13, fontFamily: FONT_FAMILY }}>{doc}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Appointment Date */}
              <View style={styles.group}>
                <Text style={styles.label}>Appointment Date (YYYY-MM-DD) *</Text>
                <TextInput
                  style={[styles.input, errors.appointmentDate && styles.inputErr]}
                  placeholder="2026-12-10"
                  value={formData.appointmentDate}
                  onChangeText={(val) => handleChange('appointmentDate', val)}
                />
                {errors.appointmentDate && (
                  <Text style={styles.errText}>{errors.appointmentDate}</Text>
                )}
              </View>

              {/* Time Slots */}
              <View style={styles.group}>
                <Text style={styles.label}>Time Slot *</Text>
                <View style={styles.row}>
                  {TIMES.map((t) => (
                    <TouchableOpacity
                      key={t}
                      style={[styles.chip, formData.appointmentTime === t && styles.chipActive]}
                      onPress={() => handleChange('appointmentTime', t)}
                    >
                      <Text
                        style={[styles.chipText, formData.appointmentTime === t && styles.chipTextActive]}
                      >
                        {t}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Reason (min 10 chars) */}
              <View style={styles.group}>
                <Text style={styles.label}>Reason for Visit (min 10 chars) *</Text>
                <TextInput
                  style={[styles.input, { height: 60, textAlignVertical: 'top' }, errors.reasonForVisit && styles.inputErr]}
                  placeholder="Describe symptoms or checkup purpose..."
                  value={formData.reasonForVisit}
                  onChangeText={(val) => handleChange('reasonForVisit', val)}
                  multiline
                />
                {errors.reasonForVisit && (
                  <Text style={styles.errText}>{errors.reasonForVisit}</Text>
                )}
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <Text style={styles.submitBtnText}>Request Appointment</Text>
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
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    marginRight: 6,
  },
  chipActive: { backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' },
  chipText: { fontFamily: FONT_FAMILY, fontSize: 12, color: '#475569', fontWeight: '500' },
  chipTextActive: { color: '#FFFFFF' },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    marginBottom: 6,
  },
  docRowActive: { borderColor: '#1E3A8A', backgroundColor: '#EFF6FF' },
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
});

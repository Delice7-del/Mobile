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
  HospitalAppointmentFormData,
  HospitalAppointmentErrors,
  validateAppointmentForm,
} from './validation';
import { font, injectLexendWebFont } from '../../theme/typography';
import { colors } from '../../theme/colors';

const DEPARTMENTS_DATA: Record<string, string[]> = {
  Cardiology: ['Dr. Alice Mwiza (Senior Cardiologist)', 'Dr. Robert King (Heart Specialist)'],
  Pediatrics: ['Dr. Sarah Johnson (Child Specialist)', 'Dr. Eric Mugabo (Pediatrician)'],
  Dermatology: ['Dr. Linda Uwase (Skin Specialist)', 'Dr. David Chen (Dermatologist)'],
  'General Medicine': ['Dr. Paul Ndahiro (General Practitioner)', 'Dr. Grace Kelly (Family Doctor)'],
  Orthopedics: ['Dr. Marcus Vance (Bone Specialist)', 'Dr. Diane Mukamana (Orthopedic Surgeon)'],
};

const TIME_SLOTS = ['09:00 AM', '10:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'];

export default function HospitalAppointmentForm() {
  const [formData, setFormData] = useState<HospitalAppointmentFormData>({
    patientName: '',
    phoneNumber: '',
    email: '',
    department: 'General Medicine',
    doctor: DEPARTMENTS_DATA['General Medicine'][0],
    appointmentDate: '',
    appointmentTime: '09:00 AM',
    reasonForVisit: '',
  });

  const [errors, setErrors] = useState<HospitalAppointmentErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confirmedTicket, setConfirmedTicket] = useState<HospitalAppointmentFormData | null>(null);

  useEffect(() => {
    injectLexendWebFont();
  }, []);

  const handleDepartmentChange = (dept: string) => {
    const doctors = DEPARTMENTS_DATA[dept] || [];
    const updated = {
      ...formData,
      department: dept,
      doctor: doctors.length > 0 ? doctors[0] : '',
    };
    setFormData(updated);

    if (isSubmitted) {
      setErrors(validateAppointmentForm(updated));
    }
  };

  const handleChange = (field: keyof HospitalAppointmentFormData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (isSubmitted) {
      setErrors(validateAppointmentForm(updated));
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const validationErrors = validateAppointmentForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setConfirmedTicket({ ...formData });
    }
  };

  const handleReset = () => {
    setFormData({
      patientName: '',
      phoneNumber: '',
      email: '',
      department: 'General Medicine',
      doctor: DEPARTMENTS_DATA['General Medicine'][0],
      appointmentDate: '',
      appointmentTime: '09:00 AM',
      reasonForVisit: '',
    });
    setErrors({});
    setIsSubmitted(false);
    setConfirmedTicket(null);
  };

  const getSuggestedDate = (daysAhead: number = 1): string => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().split('T')[0];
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
            <Ionicons name="medical" size={30} color={colors.white} />
          </View>
          <Text style={styles.headerTitle}>Hospital Appointment</Text>
          <Text style={styles.headerSubtitle}>
            Exercise #4: Patient Scheduling & Past-Date Validation
          </Text>
        </View>

        {/* Confirmed Ticket Screen (Dark Blue & White) */}
        {confirmedTicket ? (
          <View style={styles.ticketCard}>
            <View style={styles.ticketBadge}>
              <Ionicons name="checkmark-circle" size={54} color={colors.primary} />
            </View>
            <Text style={styles.ticketTitle}>Appointment Confirmed!</Text>
            <Text style={styles.ticketSubtitle}>
              Your appointment request has been scheduled with the specialist.
            </Text>

            <View style={styles.challengeBoxPassed}>
              <Ionicons name="shield-checkmark" size={18} color={colors.primary} />
              <Text style={styles.challengeTextPassed}>
                Date Rule Verified: {confirmedTicket.appointmentDate} (Future / Current Date)
              </Text>
            </View>

            <View style={styles.ticketTable}>
              <View style={styles.ticketRow}>
                <Text style={styles.ticketKey}>Booking Reference:</Text>
                <Text style={[styles.ticketValue, { fontWeight: '700', color: colors.primary }]}>
                  HOSP-{Math.floor(100000 + Math.random() * 900000)}
                </Text>
              </View>
              <View style={styles.ticketRow}>
                <Text style={styles.ticketKey}>Patient Name:</Text>
                <Text style={styles.ticketValue}>{confirmedTicket.patientName}</Text>
              </View>
              <View style={styles.ticketRow}>
                <Text style={styles.ticketKey}>Phone Number:</Text>
                <Text style={styles.ticketValue}>{confirmedTicket.phoneNumber}</Text>
              </View>
              {confirmedTicket.email ? (
                <View style={styles.ticketRow}>
                  <Text style={styles.ticketKey}>Email:</Text>
                  <Text style={styles.ticketValue}>{confirmedTicket.email}</Text>
                </View>
              ) : null}
              <View style={styles.ticketRow}>
                <Text style={styles.ticketKey}>Department:</Text>
                <Text style={[styles.ticketValue, { color: colors.primary, fontWeight: '700' }]}>
                  {confirmedTicket.department}
                </Text>
              </View>
              <View style={styles.ticketRow}>
                <Text style={styles.ticketKey}>Doctor:</Text>
                <Text style={styles.ticketValue}>{confirmedTicket.doctor}</Text>
              </View>
              <View style={styles.ticketRow}>
                <Text style={styles.ticketKey}>Date & Time:</Text>
                <Text style={[styles.ticketValue, { fontWeight: '700' }]}>
                  {confirmedTicket.appointmentDate} at {confirmedTicket.appointmentTime}
                </Text>
              </View>
              <View style={styles.ticketRow}>
                <Text style={styles.ticketKey}>Reason:</Text>
                <Text style={styles.ticketValue}>{confirmedTicket.reasonForVisit}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.newApptButton} onPress={handleReset}>
              <Ionicons name="calendar-outline" size={18} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.newApptButtonText}>Book Another Appointment</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formCard}>
            {/* Challenge Notice (Amber for necessary warning) */}
            <View style={styles.challengeBoxNotice}>
              <Ionicons name="time-outline" size={18} color={colors.warning} />
              <Text style={styles.challengeNoticeText}>
                <Text style={{ fontWeight: '700' }}>Challenge Rule:</Text> Appointment date cannot be in the past.
              </Text>
            </View>

            {/* Patient Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Patient Name <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.patientName ? styles.inputError : null]}>
                <Ionicons name="person-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Sarah Smith"
                  placeholderTextColor="#94A3B8"
                  value={formData.patientName}
                  onChangeText={(val) => handleChange('patientName', val)}
                />
              </View>
              {errors.patientName && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.patientName}
                </Text>
              )}
            </View>

            {/* Phone Number */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Phone Number <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.phoneNumber ? styles.inputError : null]}>
                <Ionicons name="call-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="0788000000"
                  placeholderTextColor="#94A3B8"
                  value={formData.phoneNumber}
                  onChangeText={(val) => handleChange('phoneNumber', val)}
                  keyboardType="phone-pad"
                />
              </View>
              {errors.phoneNumber && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.phoneNumber}
                </Text>
              )}
            </View>

            {/* Email (Optional but must be valid if provided) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Email Address <Text style={styles.optional}>(Optional)</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.email ? styles.inputError : null]}>
                <Ionicons name="mail-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="patient@example.com (optional)"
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

            {/* Department Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Department <Text style={styles.required}>*</Text>
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.deptScroll}>
                {Object.keys(DEPARTMENTS_DATA).map((dept) => {
                  const isSelected = formData.department === dept;
                  return (
                    <TouchableOpacity
                      key={dept}
                      style={[styles.deptChip, isSelected && styles.deptChipActive]}
                      onPress={() => handleDepartmentChange(dept)}
                    >
                      <Text style={[styles.deptChipText, isSelected && styles.deptChipTextActive]}>
                        {dept}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
              {errors.department && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.department}
                </Text>
              )}
            </View>

            {/* Doctor Selection (dynamic based on department) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Doctor <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.doctorList}>
                {(DEPARTMENTS_DATA[formData.department] || []).map((doc) => {
                  const isSelected = formData.doctor === doc;
                  return (
                    <TouchableOpacity
                      key={doc}
                      style={[styles.doctorCard, isSelected && styles.doctorCardActive]}
                      onPress={() => handleChange('doctor', doc)}
                    >
                      <Ionicons
                        name="person-circle-outline"
                        size={22}
                        color={isSelected ? colors.white : colors.primary}
                      />
                      <Text style={[styles.doctorText, isSelected && styles.doctorTextActive]}>
                        {doc}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.doctor && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.doctor}
                </Text>
              )}
            </View>

            {/* Appointment Date */}
            <View style={styles.inputGroup}>
              <View style={styles.dateLabelRow}>
                <Text style={styles.label}>
                  Appointment Date (YYYY-MM-DD) <Text style={styles.required}>*</Text>
                </Text>
                <TouchableOpacity onPress={() => handleChange('appointmentDate', getSuggestedDate(1))}>
                  <Text style={styles.suggestDateText}>Set Tomorrow</Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.inputWrapper, errors.appointmentDate ? styles.inputError : null]}>
                <Ionicons name="calendar-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={`e.g. ${getSuggestedDate(2)}`}
                  placeholderTextColor="#94A3B8"
                  value={formData.appointmentDate}
                  onChangeText={(val) => handleChange('appointmentDate', val)}
                />
              </View>
              {errors.appointmentDate && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.appointmentDate}
                </Text>
              )}
            </View>

            {/* Appointment Time Slots */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Appointment Time <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.timeSlotRow}>
                {TIME_SLOTS.map((slot) => {
                  const isSelected = formData.appointmentTime === slot;
                  return (
                    <TouchableOpacity
                      key={slot}
                      style={[styles.timeSlotPill, isSelected && styles.timeSlotPillActive]}
                      onPress={() => handleChange('appointmentTime', slot)}
                    >
                      <Text style={[styles.timeSlotText, isSelected && styles.timeSlotTextActive]}>
                        {slot}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.appointmentTime && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.appointmentTime}
                </Text>
              )}
            </View>

            {/* Reason for Visit (min 10 characters) */}
            <View style={styles.inputGroup}>
              <View style={styles.dateLabelRow}>
                <Text style={styles.label}>
                  Reason for Visit (min 10 chars) <Text style={styles.required}>*</Text>
                </Text>
                <Text style={styles.charCountText}>{formData.reasonForVisit.length} chars</Text>
              </View>
              <View
                style={[
                  styles.inputWrapper,
                  errors.reasonForVisit ? styles.inputError : null,
                  { height: 80 },
                ]}
              >
                <TextInput
                  style={[styles.input, { height: 70, textAlignVertical: 'top' }]}
                  placeholder="Describe your symptoms or reason for visit (min 10 characters)..."
                  placeholderTextColor="#94A3B8"
                  value={formData.reasonForVisit}
                  onChangeText={(val) => handleChange('reasonForVisit', val)}
                  multiline
                />
              </View>
              {errors.reasonForVisit && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.reasonForVisit}
                </Text>
              )}
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitBtnText}>Request Appointment</Text>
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
  challengeBoxNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningBg,
    borderWidth: 1,
    borderColor: colors.warningBorder,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  challengeNoticeText: {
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
  dateLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    fontWeight: 'normal',
    fontSize: 12,
  },
  suggestDateText: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.primary,
    fontWeight: '700',
  },
  charCountText: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.textMuted,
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
  deptScroll: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  deptChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  deptChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  deptChipText: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  deptChipTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  doctorList: {
    gap: 8,
  },
  doctorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
    gap: 10,
  },
  doctorCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  doctorText: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textPrimary,
  },
  doctorTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  timeSlotRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlotPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
  },
  timeSlotPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeSlotText: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  timeSlotTextActive: {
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
  ticketCard: {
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
  ticketBadge: {
    marginBottom: 8,
  },
  ticketTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  ticketSubtitle: {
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
  challengeTextPassed: {
    fontFamily: font.family,
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  ticketTable: {
    width: '100%',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 20,
    gap: 8,
  },
  ticketRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  ticketKey: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '500',
  },
  ticketValue: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
    maxWidth: '55%',
    textAlign: 'right',
  },
  newApptButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  newApptButtonText: {
    fontFamily: font.family,
    color: colors.white,
    fontWeight: '600',
    fontSize: 15,
  },
});

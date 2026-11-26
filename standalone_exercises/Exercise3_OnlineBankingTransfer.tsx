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

const CURRENCIES = ['USD', 'EUR', 'GBP', 'RWF', 'KES'];

interface FormData {
  accountName: string;
  accountNumber: string;
  amount: string;
  currency: string;
  description: string;
  pin: string;
}

interface FormErrors {
  [key: string]: string | undefined;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    accountName: '',
    accountNumber: '',
    amount: '',
    currency: 'USD',
    description: '',
    pin: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState<'form' | 'confirmation' | 'receipt'>('form');
  const [showPin, setShowPin] = useState<boolean>(false);
  const [txRef, setTxRef] = useState<string>('');

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};

    if (!data.accountName || data.accountName.trim() === '') {
      errs.accountName = 'Account name is required.';
    }

    if (!data.accountNumber || data.accountNumber.trim() === '') {
      errs.accountNumber = 'Account number is required.';
    } else if (!/^\d+$/.test(data.accountNumber.trim())) {
      errs.accountNumber = 'Account number must contain numbers only.';
    }

    if (!data.amount || data.amount.trim() === '') {
      errs.amount = 'Amount is required.';
    } else {
      const amt = parseFloat(data.amount);
      if (isNaN(amt) || amt <= 0) {
        errs.amount = 'Amount must be greater than 0.';
      }
    }

    if (!data.currency) {
      errs.currency = 'Currency is required.';
    }

    if (data.description && data.description.length > 100) {
      errs.description = 'Description cannot exceed 100 characters.';
    }

    if (!data.pin || data.pin.trim() === '') {
      errs.pin = 'PIN is required.';
    } else if (!/^\d{4}$/.test(data.pin.trim())) {
      errs.pin = 'PIN must be exactly 4 digits.';
    }

    return errs;
  };

  const handleChange = (field: keyof FormData, val: string) => {
    const updated = { ...formData, [field]: val };
    setFormData(updated);
    if (Object.keys(errors).length > 0) {
      setErrors(validate(updated));
    }
  };

  const handleReview = () => {
    const errs = validate(formData);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setStep('confirmation');
    }
  };

  const handleConfirm = () => {
    setTxRef('TXN' + Math.floor(10000000 + Math.random() * 90000000));
    setStep('receipt');
  };

  const handleReset = () => {
    setFormData({
      accountName: '',
      accountNumber: '',
      amount: '',
      currency: 'USD',
      description: '',
      pin: '',
    });
    setErrors({});
    setStep('form');
  };

  const isIncomplete =
    !formData.accountName ||
    !formData.accountNumber ||
    !formData.amount ||
    !formData.pin ||
    formData.pin.length !== 4;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Ionicons name="card" size={30} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>Online Banking Transfer</Text>
            <Text style={styles.subtitle}>
              Exercise #3 (Slide 38): Multi-step Transfer Verification
            </Text>
          </View>

          {step === 'form' && (
            <View style={styles.card}>
              {/* Account Name */}
              <View style={styles.group}>
                <Text style={styles.label}>Account Name *</Text>
                <TextInput
                  style={[styles.input, errors.accountName && styles.inputErr]}
                  placeholder="Recipient name"
                  value={formData.accountName}
                  onChangeText={(val) => handleChange('accountName', val)}
                />
                {errors.accountName && <Text style={styles.errText}>{errors.accountName}</Text>}
              </View>

              {/* Account Number */}
              <View style={styles.group}>
                <Text style={styles.label}>Account Number (Numbers only) *</Text>
                <TextInput
                  style={[styles.input, errors.accountNumber && styles.inputErr]}
                  placeholder="1002345678"
                  value={formData.accountNumber}
                  onChangeText={(val) => handleChange('accountNumber', val)}
                  keyboardType="number-pad"
                />
                {errors.accountNumber && (
                  <Text style={styles.errText}>{errors.accountNumber}</Text>
                )}
              </View>

              {/* Currency */}
              <View style={styles.group}>
                <Text style={styles.label}>Currency *</Text>
                <View style={styles.row}>
                  {CURRENCIES.map((c) => (
                    <TouchableOpacity
                      key={c}
                      style={[styles.chip, formData.currency === c && styles.chipActive]}
                      onPress={() => handleChange('currency', c)}
                    >
                      <Text
                        style={[styles.chipText, formData.currency === c && styles.chipTextActive]}
                      >
                        {c}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Amount */}
              <View style={styles.group}>
                <Text style={styles.label}>Amount (&gt; 0) *</Text>
                <TextInput
                  style={[styles.input, errors.amount && styles.inputErr]}
                  placeholder="e.g. 500"
                  value={formData.amount}
                  onChangeText={(val) => handleChange('amount', val)}
                  keyboardType="numeric"
                />
                {errors.amount && <Text style={styles.errText}>{errors.amount}</Text>}
              </View>

              {/* Description */}
              <View style={styles.group}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.label}>Description (Optional, max 100)</Text>
                  <Text style={{ fontSize: 11, color: '#94A3B8' }}>
                    {formData.description.length}/100
                  </Text>
                </View>
                <TextInput
                  style={[styles.input, { height: 60, textAlignVertical: 'top' }]}
                  placeholder="Payment note"
                  value={formData.description}
                  onChangeText={(val) => handleChange('description', val)}
                  multiline
                  maxLength={100}
                />
                {errors.description && <Text style={styles.errText}>{errors.description}</Text>}
              </View>

              {/* PIN */}
              <View style={styles.group}>
                <Text style={styles.label}>Security PIN (Exactly 4 digits) *</Text>
                <View style={[styles.inputWrap, errors.pin && styles.inputErr]}>
                  <TextInput
                    style={{ flex: 1, fontSize: 14, fontFamily: FONT_FAMILY }}
                    placeholder="••••"
                    value={formData.pin}
                    onChangeText={(val) => handleChange('pin', val)}
                    secureTextEntry={!showPin}
                    keyboardType="number-pad"
                    maxLength={4}
                  />
                  <TouchableOpacity onPress={() => setShowPin(!showPin)}>
                    <Ionicons
                      name={showPin ? 'eye-off-outline' : 'eye-outline'}
                      size={18}
                      color="#1E3A8A"
                    />
                  </TouchableOpacity>
                </View>
                {errors.pin && <Text style={styles.errText}>{errors.pin}</Text>}
              </View>

              <TouchableOpacity
                style={[styles.submitBtn, isIncomplete && { opacity: 0.7 }]}
                onPress={handleReview}
              >
                <Text style={styles.submitBtnText}>Review Transfer</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 'confirmation' && (
            <View style={styles.card}>
              <Text style={styles.confirmTitle}>Confirmation Screen</Text>
              <Text style={styles.confirmSub}>Review transfer details before completing:</Text>
              <View style={styles.table}>
                <Text style={styles.tableRow}>To: {formData.accountName}</Text>
                <Text style={styles.tableRow}>Account: {formData.accountNumber}</Text>
                <Text style={[styles.tableRow, { fontWeight: '700', color: '#1E3A8A' }]}>
                  Amount: {formData.amount} {formData.currency}
                </Text>
                <Text style={styles.tableRow}>Description: {formData.description || 'N/A'}</Text>
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={handleConfirm}>
                <Text style={styles.submitBtnText}>Confirm & Complete Transfer</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ alignItems: 'center', marginTop: 10 }}
                onPress={() => setStep('form')}
              >
                <Text style={{ color: '#1E3A8A', fontWeight: '600', fontFamily: FONT_FAMILY }}>Edit Details</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 'receipt' && (
            <View style={styles.confirmBox}>
              <Ionicons name="checkmark-done-circle" size={50} color="#1E3A8A" />
              <Text style={[styles.confirmTitle, { color: '#1E3A8A' }]}>Transfer Sent!</Text>
              <Text style={styles.confirmSub}>Transaction Ref: {txRef}</Text>
              <View style={styles.table}>
                <Text style={styles.tableRow}>Amount: {formData.amount} {formData.currency}</Text>
                <Text style={styles.tableRow}>Recipient: {formData.accountName}</Text>
              </View>
              <TouchableOpacity
                style={[styles.submitBtn, { backgroundColor: '#1E3A8A' }]}
                onPress={handleReset}
              >
                <Text style={styles.submitBtnText}>New Transfer</Text>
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
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  inputErr: { borderColor: '#DC2626', backgroundColor: '#FEF2F2' },
  errText: { fontFamily: FONT_FAMILY, color: '#DC2626', fontSize: 11, marginTop: 3 },
  row: { flexDirection: 'row', gap: 6 },
  chip: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
  },
  chipActive: { backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' },
  chipText: { fontFamily: FONT_FAMILY, fontSize: 12, color: '#475569', fontWeight: '500' },
  chipTextActive: { color: '#FFFFFF' },
  submitBtn: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnText: { fontFamily: FONT_FAMILY, color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  confirmTitle: { fontFamily: FONT_FAMILY, fontSize: 20, fontWeight: '700', color: '#1E3A8A', textAlign: 'center' },
  confirmSub: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#64748B', marginVertical: 6, textAlign: 'center' },
  table: {
    backgroundColor: '#EFF6FF',
    padding: 12,
    borderRadius: 8,
    marginVertical: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  tableRow: { fontFamily: FONT_FAMILY, fontSize: 13, color: '#1E3A8A' },
  confirmBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
});

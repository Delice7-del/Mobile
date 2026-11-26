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
  BankingTransferFormData,
  BankingTransferErrors,
  validateBankingForm,
} from './validation';
import { font, injectLexendWebFont } from '../../theme/typography';
import { colors } from '../../theme/colors';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'RWF', 'KES'];

type ScreenStep = 'form' | 'confirmation' | 'receipt';

export default function BankingTransferForm() {
  const [formData, setFormData] = useState<BankingTransferFormData>({
    accountName: '',
    accountNumber: '',
    amount: '',
    currency: 'USD',
    description: '',
    pin: '',
  });

  const [step, setStep] = useState<ScreenStep>('form');
  const [errors, setErrors] = useState<BankingTransferErrors>({});
  const [showPin, setShowPin] = useState<boolean>(false);
  const [transactionRef, setTransactionRef] = useState<string>('');

  useEffect(() => {
    injectLexendWebFont();
  }, []);

  const handleChange = (field: keyof BankingTransferFormData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (Object.keys(errors).length > 0) {
      setErrors(validateBankingForm(updated));
    }
  };

  const handleReview = () => {
    const validationErrors = validateBankingForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setStep('confirmation');
    }
  };

  const handleConfirmTransfer = () => {
    const ref = 'TXN' + Math.floor(10000000 + Math.random() * 90000000);
    setTransactionRef(ref);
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
    setTransactionRef('');
  };

  const isFormIncomplete =
    !formData.accountName ||
    !formData.accountNumber ||
    !formData.amount ||
    !formData.pin ||
    formData.pin.length !== 4;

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
            <Ionicons name="card" size={30} color={colors.white} />
          </View>
          <Text style={styles.headerTitle}>Online Banking Transfer</Text>
          <Text style={styles.headerSubtitle}>
            Exercise #3: Mobile Money & Wire Transfer Verification
          </Text>
        </View>

        {/* STEP 1: FORM */}
        {step === 'form' && (
          <View style={styles.formCard}>
            {/* Account Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Account Name <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.accountName ? styles.inputError : null]}>
                <Ionicons name="person-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Recipient full name"
                  placeholderTextColor="#94A3B8"
                  value={formData.accountName}
                  onChangeText={(val) => handleChange('accountName', val)}
                />
              </View>
              {errors.accountName && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.accountName}
                </Text>
              )}
            </View>

            {/* Account Number */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Account Number (Numbers only) <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.accountNumber ? styles.inputError : null]}>
                <Ionicons name="keypad-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 1002345678"
                  placeholderTextColor="#94A3B8"
                  value={formData.accountNumber}
                  onChangeText={(val) => handleChange('accountNumber', val)}
                  keyboardType="number-pad"
                />
              </View>
              {errors.accountNumber && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.accountNumber}
                </Text>
              )}
            </View>

            {/* Currency Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Currency <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.currencyRow}>
                {CURRENCIES.map((curr) => {
                  const isSelected = formData.currency === curr;
                  return (
                    <TouchableOpacity
                      key={curr}
                      style={[styles.currencyPill, isSelected && styles.currencyPillActive]}
                      onPress={() => handleChange('currency', curr)}
                    >
                      <Text style={[styles.currencyText, isSelected && styles.currencyTextActive]}>
                        {curr}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.currency && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.currency}
                </Text>
              )}
            </View>

            {/* Amount */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Transfer Amount (&gt; 0) <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.amount ? styles.inputError : null]}>
                <Ionicons name="cash-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 250"
                  placeholderTextColor="#94A3B8"
                  value={formData.amount}
                  onChangeText={(val) => handleChange('amount', val)}
                  keyboardType="numeric"
                />
              </View>
              {errors.amount && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.amount}
                </Text>
              )}
            </View>

            {/* Transfer Description */}
            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Transfer Description (Optional)</Text>
                <Text style={[styles.charCounter, formData.description.length > 100 && styles.charCounterError]}>
                  {formData.description.length}/100
                </Text>
              </View>
              <View style={[styles.inputWrapper, errors.description ? styles.inputError : null, { height: 70 }]}>
                <TextInput
                  style={[styles.input, { height: 60, textAlignVertical: 'top' }]}
                  placeholder="Reason or invoice note"
                  placeholderTextColor="#94A3B8"
                  value={formData.description}
                  onChangeText={(val) => handleChange('description', val)}
                  multiline
                  maxLength={100}
                />
              </View>
              {errors.description && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.description}
                </Text>
              )}
            </View>

            {/* PIN (4 digits) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Security PIN (Exactly 4 digits) <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.pin ? styles.inputError : null]}>
                <Ionicons name="lock-closed-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="••••"
                  placeholderTextColor="#94A3B8"
                  value={formData.pin}
                  onChangeText={(val) => handleChange('pin', val)}
                  secureTextEntry={!showPin}
                  keyboardType="number-pad"
                  maxLength={4}
                />
                <TouchableOpacity onPress={() => setShowPin(!showPin)}>
                  <Ionicons
                    name={showPin ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={colors.primary}
                  />
                </TouchableOpacity>
              </View>
              {errors.pin && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.pin}
                </Text>
              )}
            </View>

            {/* Submit / Review Button */}
            <TouchableOpacity
              style={[styles.submitButton, isFormIncomplete && styles.submitButtonDisabled]}
              onPress={handleReview}
              activeOpacity={0.8}
            >
              <Text style={styles.submitButtonText}>Review Transfer</Text>
              <Ionicons name="arrow-forward" size={18} color={colors.white} />
            </TouchableOpacity>
          </View>
        )}

        {/* STEP 2: CONFIRMATION SCREEN (Dark Blue & White) */}
        {step === 'confirmation' && (
          <View style={styles.confirmCard}>
            <View style={styles.confirmShield}>
              <Ionicons name="shield-checkmark" size={48} color={colors.primary} />
            </View>
            <Text style={styles.confirmCardTitle}>Confirmation Screen</Text>
            <Text style={styles.confirmCardSubtitle}>
              Please review the transfer details carefully before completing.
            </Text>

            <View style={styles.breakdownBox}>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Recipient Account:</Text>
                <Text style={styles.breakdownValue}>{formData.accountName}</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Account Number:</Text>
                <Text style={styles.breakdownValue}>{formData.accountNumber}</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Amount:</Text>
                <Text style={[styles.breakdownValue, styles.amountHighlight]}>
                  {formData.amount} {formData.currency}
                </Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Transfer Fee:</Text>
                <Text style={[styles.breakdownValue, { color: colors.primary, fontWeight: '700' }]}>
                  Free (0.00)
                </Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Description:</Text>
                <Text style={styles.breakdownValue}>
                  {formData.description || 'No description provided'}
                </Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>PIN Status:</Text>
                <Text style={[styles.breakdownValue, { color: colors.primary, fontWeight: '700' }]}>
                  Verified (••••)
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.confirmActionButton}
              onPress={handleConfirmTransfer}
              activeOpacity={0.8}
            >
              <Ionicons name="checkmark-circle-outline" size={20} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.confirmActionButtonText}>Confirm & Complete Transfer</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setStep('form')}
              activeOpacity={0.7}
            >
              <Ionicons name="pencil-outline" size={16} color={colors.primary} style={{ marginRight: 4 }} />
              <Text style={styles.editButtonText}>Edit Details</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* STEP 3: RECEIPT / SUCCESS SCREEN (Dark Blue & White) */}
        {step === 'receipt' && (
          <View style={styles.receiptCard}>
            <View style={styles.receiptCheck}>
              <Ionicons name="checkmark-done-circle" size={56} color={colors.primary} />
            </View>
            <Text style={styles.receiptTitle}>Transfer Completed!</Text>
            <Text style={styles.receiptSubtitle}>
              Funds have been transferred successfully.
            </Text>

            <View style={styles.receiptTable}>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Transaction Ref:</Text>
                <Text style={[styles.receiptVal, { fontWeight: '700', color: colors.primary }]}>{transactionRef}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Amount Sent:</Text>
                <Text style={[styles.receiptVal, { color: colors.primary, fontWeight: '800' }]}>
                  {formData.amount} {formData.currency}
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Recipient:</Text>
                <Text style={styles.receiptVal}>{formData.accountName}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Account Number:</Text>
                <Text style={styles.receiptVal}>{formData.accountNumber}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Date & Time:</Text>
                <Text style={styles.receiptVal}>{new Date().toLocaleDateString()} {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.newTransferButton} onPress={handleReset}>
              <Ionicons name="paper-plane-outline" size={18} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.newTransferButtonText}>Make Another Transfer</Text>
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
  },
  label: {
    fontFamily: font.family,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  charCounter: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.textMuted,
  },
  charCounterError: {
    color: colors.error,
    fontWeight: '700',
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
  currencyRow: {
    flexDirection: 'row',
    gap: 8,
  },
  currencyPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
  },
  currencyPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  currencyText: {
    fontFamily: font.family,
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  currencyTextActive: {
    color: colors.white,
  },
  submitButton: {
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
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    fontFamily: font.family,
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  confirmCard: {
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
  confirmShield: {
    marginBottom: 8,
  },
  confirmCardTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
  },
  confirmCardSubtitle: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 18,
  },
  breakdownBox: {
    width: '100%',
    backgroundColor: colors.primarySurface,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    gap: 10,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#DBEAFE',
  },
  breakdownLabel: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
  },
  breakdownValue: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
    maxWidth: '55%',
    textAlign: 'right',
  },
  amountHighlight: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '800',
  },
  confirmActionButton: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  confirmActionButtonText: {
    fontFamily: font.family,
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  editButton: {
    flexDirection: 'row',
    paddingVertical: 8,
    alignItems: 'center',
  },
  editButtonText: {
    fontFamily: font.family,
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  receiptCard: {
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
  receiptCheck: {
    marginBottom: 8,
  },
  receiptTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
  },
  receiptSubtitle: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
    marginBottom: 18,
  },
  receiptTable: {
    width: '100%',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 20,
    gap: 8,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  receiptKey: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '500',
  },
  receiptVal: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  newTransferButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  newTransferButtonText: {
    fontFamily: font.family,
    color: colors.white,
    fontWeight: '600',
    fontSize: 15,
  },
});

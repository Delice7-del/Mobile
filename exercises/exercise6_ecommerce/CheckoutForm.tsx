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
  CheckoutFormData,
  CheckoutErrors,
  validateCheckoutForm,
} from './validation';
import { font, injectLexendWebFont } from '../../theme/typography';
import { colors } from '../../theme/colors';

const PAYMENT_METHODS = [
  { id: 'Card', label: 'Credit / Debit Card', icon: 'card-outline' as const },
  { id: 'MobileMoney', label: 'Mobile Money', icon: 'phone-portrait-outline' as const },
  { id: 'COD', label: 'Cash on Delivery', icon: 'cash-outline' as const },
];

const DELIVERY_OPTIONS = [
  { id: 'Standard', label: 'Standard Delivery (3-5 days)', cost: 5 },
  { id: 'Express', label: 'Express Delivery (Next Day)', cost: 12 },
  { id: 'Pickup', label: 'Store Pick-up (Free)', cost: 0 },
];

const UNIT_PRICE = 45;

export default function CheckoutForm() {
  const [formData, setFormData] = useState<CheckoutFormData>({
    customerName: '',
    phone: '',
    email: '',
    deliveryAddress: '',
    city: '',
    productQuantity: '1',
    paymentMethod: 'MobileMoney',
    deliveryOption: 'Standard',
  });

  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [orderSummary, setOrderSummary] = useState<CheckoutFormData | null>(null);

  useEffect(() => {
    injectLexendWebFont();
  }, []);

  const handleChange = (field: keyof CheckoutFormData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (isSubmitted) {
      setErrors(validateCheckoutForm(updated));
    }
  };

  const handleQuantityAdjust = (delta: number) => {
    const current = parseInt(formData.productQuantity, 10) || 0;
    const nextVal = Math.max(0, current + delta).toString();
    handleChange('productQuantity', nextVal);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const valErrors = validateCheckoutForm(formData);
    setErrors(valErrors);

    if (Object.keys(valErrors).length === 0) {
      setOrderSummary({ ...formData });
    }
  };

  const handleReset = () => {
    setFormData({
      customerName: '',
      phone: '',
      email: '',
      deliveryAddress: '',
      city: '',
      productQuantity: '1',
      paymentMethod: 'MobileMoney',
      deliveryOption: 'Standard',
    });
    setErrors({});
    setIsSubmitted(false);
    setOrderSummary(null);
  };

  const selectedDelivery = DELIVERY_OPTIONS.find((d) => d.id === formData.deliveryOption) || DELIVERY_OPTIONS[0];
  const quantityNum = parseInt(formData.productQuantity, 10) || 0;
  const subtotal = quantityNum * UNIT_PRICE;
  const total = subtotal + selectedDelivery.cost;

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
            <Ionicons name="cart" size={30} color={colors.white} />
          </View>
          <Text style={styles.headerTitle}>E-Commerce Checkout</Text>
          <Text style={styles.headerSubtitle}>
            Exercise #6: Order Validation & Delivery / Payment Selection
          </Text>
        </View>

        {/* Order Summary / Success Display (Dark Blue & White) */}
        {orderSummary ? (
          <View style={styles.summaryCard}>
            <View style={styles.successBadge}>
              <Ionicons name="checkmark-circle" size={54} color={colors.primary} />
            </View>
            <Text style={styles.summaryTitle}>Order Confirmed!</Text>
            <Text style={styles.summarySubtitle}>
              Thank you for your purchase. Here is your complete order receipt.
            </Text>

            <View style={styles.orderIdBadge}>
              <Text style={styles.orderIdText}>
                ORDER #{Math.floor(100000 + Math.random() * 900000)}
              </Text>
            </View>

            <View style={styles.receiptBox}>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Customer:</Text>
                <Text style={styles.receiptVal}>{orderSummary.customerName}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Contact Phone:</Text>
                <Text style={styles.receiptVal}>{orderSummary.phone}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Email:</Text>
                <Text style={styles.receiptVal}>{orderSummary.email}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Ship To:</Text>
                <Text style={styles.receiptVal}>
                  {orderSummary.deliveryAddress}, {orderSummary.city}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Items Quantity:</Text>
                <Text style={styles.receiptVal}>{orderSummary.productQuantity} unit(s)</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Items Subtotal:</Text>
                <Text style={styles.receiptVal}>${subtotal.toFixed(2)}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Delivery Method:</Text>
                <Text style={styles.receiptVal}>{selectedDelivery.label}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Delivery Fee:</Text>
                <Text style={styles.receiptVal}>
                  {selectedDelivery.cost === 0 ? 'FREE' : `$${selectedDelivery.cost.toFixed(2)}`}
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptKey}>Payment Method:</Text>
                <Text style={[styles.receiptVal, { color: colors.primary, fontWeight: '700' }]}>
                  {formData.paymentMethod}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.receiptRow}>
                <Text style={[styles.receiptKey, { fontSize: 15, fontWeight: '700', color: colors.primaryDark }]}>
                  Total Paid:
                </Text>
                <Text style={[styles.receiptVal, { fontSize: 18, fontWeight: '800', color: colors.primary }]}>
                  ${total.toFixed(2)}
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.newOrderButton} onPress={handleReset}>
              <Ionicons name="cart-outline" size={18} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.newOrderButtonText}>Place Another Order</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formCard}>
            {/* Challenge Notice */}
            <View style={styles.challengeBox}>
              <Ionicons name="alert-circle-outline" size={18} color={colors.warning} />
              <Text style={styles.challengeText}>
                <Text style={{ fontWeight: '700' }}>Challenge Rule:</Text> Quantity must be strictly greater than 0.
              </Text>
            </View>

            {/* Customer Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Customer Name <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.customerName ? styles.inputError : null]}>
                <Ionicons name="person-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Alice Uwimana"
                  placeholderTextColor="#94A3B8"
                  value={formData.customerName}
                  onChangeText={(val) => handleChange('customerName', val)}
                />
              </View>
              {errors.customerName && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.customerName}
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

            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Email Address <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.email ? styles.inputError : null]}>
                <Ionicons name="mail-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="customer@email.com"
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

            {/* Delivery Address */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Delivery Address <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.deliveryAddress ? styles.inputError : null]}>
                <Ionicons name="location-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Street / Avenue address"
                  placeholderTextColor="#94A3B8"
                  value={formData.deliveryAddress}
                  onChangeText={(val) => handleChange('deliveryAddress', val)}
                />
              </View>
              {errors.deliveryAddress && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.deliveryAddress}
                </Text>
              )}
            </View>

            {/* City */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                City <Text style={styles.required}>*</Text>
              </Text>
              <View style={[styles.inputWrapper, errors.city ? styles.inputError : null]}>
                <Ionicons name="business-outline" size={18} color={colors.primary} style={styles.fieldIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Kigali"
                  placeholderTextColor="#94A3B8"
                  value={formData.city}
                  onChangeText={(val) => handleChange('city', val)}
                />
              </View>
              {errors.city && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.city}
                </Text>
              )}
            </View>

            {/* Product Quantity (Challenge: Quantity must be greater than 0) */}
            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>
                  Product Quantity (Integer &gt; 0) <Text style={styles.required}>*</Text>
                </Text>
                <Text style={styles.unitPriceText}>Unit Price: ${UNIT_PRICE}</Text>
              </View>
              <View style={styles.qtyControlRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => handleQuantityAdjust(-1)}
                >
                  <Ionicons name="remove" size={18} color={colors.primary} />
                </TouchableOpacity>

                <View
                  style={[
                    styles.inputWrapper,
                    styles.qtyInputWrap,
                    errors.productQuantity ? styles.inputError : null,
                  ]}
                >
                  <TextInput
                    style={[styles.input, { textAlign: 'center' }]}
                    placeholder="1"
                    value={formData.productQuantity}
                    onChangeText={(val) => handleChange('productQuantity', val)}
                    keyboardType="numeric"
                  />
                </View>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => handleQuantityAdjust(1)}
                >
                  <Ionicons name="add" size={18} color={colors.primary} />
                </TouchableOpacity>
              </View>
              {errors.productQuantity && (
                <Text style={styles.errorText}>
                  <Ionicons name="alert-circle" size={12} color={colors.error} /> {errors.productQuantity}
                </Text>
              )}
            </View>

            {/* Delivery Option */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Delivery Option <Text style={styles.required}>*</Text>
              </Text>
              <View style={{ gap: 8 }}>
                {DELIVERY_OPTIONS.map((opt) => {
                  const isSelected = formData.deliveryOption === opt.id;
                  return (
                    <TouchableOpacity
                      key={opt.id}
                      style={[styles.optionCard, isSelected && styles.optionCardActive]}
                      onPress={() => handleChange('deliveryOption', opt.id)}
                    >
                      <Ionicons
                        name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                        size={18}
                        color={isSelected ? colors.white : colors.primary}
                      />
                      <View style={{ flex: 1, marginLeft: 8 }}>
                        <Text style={[styles.optionText, isSelected && styles.optionTextActive]}>
                          {opt.label}
                        </Text>
                      </View>
                      <Text style={[styles.optionCost, isSelected && styles.optionCostActive]}>
                        {opt.cost === 0 ? 'FREE' : `+$${opt.cost}`}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Payment Method */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Payment Method <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.payGrid}>
                {PAYMENT_METHODS.map((pm) => {
                  const isSelected = formData.paymentMethod === pm.id;
                  return (
                    <TouchableOpacity
                      key={pm.id}
                      style={[styles.payCard, isSelected && styles.payCardActive]}
                      onPress={() => handleChange('paymentMethod', pm.id)}
                    >
                      <Ionicons
                        name={pm.icon}
                        size={20}
                        color={isSelected ? colors.white : colors.primary}
                      />
                      <Text style={[styles.payText, isSelected && styles.payTextActive]}>
                        {pm.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Live Pricing Bar */}
            <View style={styles.priceBar}>
              <Text style={styles.priceBarLabel}>Estimated Total:</Text>
              <Text style={styles.priceBarTotal}>${total.toFixed(2)}</Text>
            </View>

            {/* Submit / Checkout Button */}
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitBtnText}>Complete Checkout</Text>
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
  challengeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningBg,
    borderWidth: 1,
    borderColor: colors.warningBorder,
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    gap: 8,
  },
  challengeText: {
    flex: 1,
    fontFamily: font.family,
    fontSize: 12,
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
  unitPriceText: {
    fontFamily: font.family,
    fontSize: 12,
    color: colors.primary,
    fontWeight: '700',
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
  qtyControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qtyBtn: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: colors.primarySurface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  qtyInputWrap: {
    flex: 1,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: colors.inputBg,
  },
  optionCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  optionText: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textSecondary,
  },
  optionTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  optionCost: {
    fontFamily: font.family,
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  optionCostActive: {
    color: colors.white,
  },
  payGrid: {
    gap: 8,
  },
  payCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: colors.inputBg,
    gap: 10,
  },
  payCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  payText: {
    fontFamily: font.family,
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  payTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  priceBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primarySurface,
    padding: 14,
    borderRadius: 10,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  priceBarLabel: {
    fontFamily: font.family,
    fontSize: 14,
    fontWeight: '600',
    color: colors.primaryDark,
  },
  priceBarTotal: {
    fontFamily: font.family,
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
  },
  submitBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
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
  summaryCard: {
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
  summaryTitle: {
    fontFamily: font.family,
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
  },
  summarySubtitle: {
    fontFamily: font.family,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 14,
  },
  orderIdBadge: {
    backgroundColor: colors.primarySurface,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  orderIdText: {
    fontFamily: font.family,
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 0.5,
  },
  receiptBox: {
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
    paddingVertical: 3,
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
    maxWidth: '55%',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 4,
  },
  newOrderButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  newOrderButtonText: {
    fontFamily: font.family,
    color: colors.white,
    fontWeight: '600',
    fontSize: 15,
  },
});

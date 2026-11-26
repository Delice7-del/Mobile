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

const PAYMENT_METHODS = ['Card', 'Mobile Money', 'Cash on Delivery'];
const DELIVERY_OPTIONS = [
  { id: 'Standard', label: 'Standard Delivery (+$5)', fee: 5 },
  { id: 'Express', label: 'Express Delivery (+$12)', fee: 12 },
  { id: 'Pickup', label: 'Store Pick-up (FREE)', fee: 0 },
];

interface FormData {
  customerName: string;
  phone: string;
  email: string;
  deliveryAddress: string;
  city: string;
  productQuantity: string;
  paymentMethod: string;
  deliveryOption: string;
}

interface FormErrors {
  [key: string]: string | undefined;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    customerName: '',
    phone: '',
    email: '',
    deliveryAddress: '',
    city: '',
    productQuantity: '1',
    paymentMethod: 'Mobile Money',
    deliveryOption: 'Standard',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confirmed, setConfirmed] = useState<FormData | null>(null);

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};

    if (!data.customerName || data.customerName.trim() === '') {
      errs.customerName = 'Customer name is required.';
    }

    if (!data.phone || data.phone.trim() === '') {
      errs.phone = 'Phone number is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email.trim())) {
      errs.email = 'Valid email is required.';
    }

    if (!data.deliveryAddress || data.deliveryAddress.trim() === '') {
      errs.deliveryAddress = 'Delivery address is required.';
    }

    if (!data.city || data.city.trim() === '') {
      errs.city = 'City is required.';
    }

    if (!data.productQuantity || data.productQuantity.trim() === '') {
      errs.productQuantity = 'Quantity is required.';
    } else {
      const q = parseInt(data.productQuantity.trim(), 10);
      if (isNaN(q)) {
        errs.productQuantity = 'Quantity must be an integer.';
      } else if (q <= 0) {
        errs.productQuantity = 'Quantity must be greater than 0';
      }
    }

    if (!data.paymentMethod) {
      errs.paymentMethod = 'Payment method is required.';
    }

    if (!data.deliveryOption) {
      errs.deliveryOption = 'Delivery option is required.';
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
      customerName: '',
      phone: '',
      email: '',
      deliveryAddress: '',
      city: '',
      productQuantity: '1',
      paymentMethod: 'Mobile Money',
      deliveryOption: 'Standard',
    });
    setErrors({});
    setIsSubmitted(false);
    setConfirmed(null);
  };

  const selectedDelivery = DELIVERY_OPTIONS.find((d) => d.id === formData.deliveryOption) || DELIVERY_OPTIONS[0];
  const qty = parseInt(formData.productQuantity, 10) || 0;
  const total = qty * 45 + selectedDelivery.fee;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Ionicons name="cart" size={30} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>E-Commerce Checkout</Text>
            <Text style={styles.subtitle}>Exercise #6 (Slide 41) Order Validation</Text>
          </View>

          {confirmed ? (
            <View style={styles.confirmBox}>
              <Ionicons name="checkmark-done-circle" size={50} color="#1E3A8A" />
              <Text style={styles.confirmTitle}>Order Summary</Text>
              <Text style={styles.confirmSub}>Validation successful! Order placed.</Text>
              <View style={styles.table}>
                <Text style={styles.tableRow}>Customer: {confirmed.customerName}</Text>
                <Text style={styles.tableRow}>Address: {confirmed.deliveryAddress}, {confirmed.city}</Text>
                <Text style={styles.tableRow}>Quantity: {confirmed.productQuantity}</Text>
                <Text style={styles.tableRow}>Delivery: {selectedDelivery.label}</Text>
                <Text style={styles.tableRow}>Payment: {confirmed.paymentMethod}</Text>
                <Text style={[styles.tableRow, { fontWeight: '700', color: '#1E3A8A', marginTop: 4 }]}>
                  Total: ${total.toFixed(2)}
                </Text>
              </View>
              <TouchableOpacity style={styles.submitBtn} onPress={handleReset}>
                <Text style={styles.submitBtnText}>Place Another Order</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.card}>
              <View style={styles.challengeBox}>
                <Text style={styles.challengeText}>
                  Challenge Rule: Quantity must be greater than 0
                </Text>
              </View>

              {/* Customer Name */}
              <View style={styles.group}>
                <Text style={styles.label}>Customer Name *</Text>
                <TextInput
                  style={[styles.input, errors.customerName && styles.inputErr]}
                  placeholder="Customer name"
                  value={formData.customerName}
                  onChangeText={(val) => handleChange('customerName', val)}
                />
                {errors.customerName && <Text style={styles.errText}>{errors.customerName}</Text>}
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

              {/* Email */}
              <View style={styles.group}>
                <Text style={styles.label}>Email Address *</Text>
                <TextInput
                  style={[styles.input, errors.email && styles.inputErr]}
                  placeholder="customer@email.com"
                  value={formData.email}
                  onChangeText={(val) => handleChange('email', val)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                {errors.email && <Text style={styles.errText}>{errors.email}</Text>}
              </View>

              {/* Delivery Address */}
              <View style={styles.group}>
                <Text style={styles.label}>Delivery Address *</Text>
                <TextInput
                  style={[styles.input, errors.deliveryAddress && styles.inputErr]}
                  placeholder="Delivery address"
                  value={formData.deliveryAddress}
                  onChangeText={(val) => handleChange('deliveryAddress', val)}
                />
                {errors.deliveryAddress && (
                  <Text style={styles.errText}>{errors.deliveryAddress}</Text>
                )}
              </View>

              {/* City */}
              <View style={styles.group}>
                <Text style={styles.label}>City *</Text>
                <TextInput
                  style={[styles.input, errors.city && styles.inputErr]}
                  placeholder="City"
                  value={formData.city}
                  onChangeText={(val) => handleChange('city', val)}
                />
                {errors.city && <Text style={styles.errText}>{errors.city}</Text>}
              </View>

              {/* Product Quantity */}
              <View style={styles.group}>
                <Text style={styles.label}>Product Quantity (Integer &gt; 0) *</Text>
                <TextInput
                  style={[styles.input, errors.productQuantity && styles.inputErr]}
                  placeholder="1"
                  value={formData.productQuantity}
                  onChangeText={(val) => handleChange('productQuantity', val)}
                  keyboardType="numeric"
                />
                {errors.productQuantity && (
                  <Text style={styles.errText}>{errors.productQuantity}</Text>
                )}
              </View>

              {/* Delivery Option */}
              <View style={styles.group}>
                <Text style={styles.label}>Delivery Option *</Text>
                {DELIVERY_OPTIONS.map((d) => (
                  <TouchableOpacity
                    key={d.id}
                    style={[styles.optRow, formData.deliveryOption === d.id && styles.optRowActive]}
                    onPress={() => handleChange('deliveryOption', d.id)}
                  >
                    <Ionicons
                      name={formData.deliveryOption === d.id ? 'radio-button-on' : 'radio-button-off'}
                      size={18}
                      color={formData.deliveryOption === d.id ? '#FFFFFF' : '#1E3A8A'}
                    />
                    <Text style={{ marginLeft: 8, fontSize: 13, flex: 1, fontFamily: FONT_FAMILY, color: formData.deliveryOption === d.id ? '#FFFFFF' : '#0F172A' }}>
                      {d.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Payment Method */}
              <View style={styles.group}>
                <Text style={styles.label}>Payment Method *</Text>
                <View style={styles.row}>
                  {PAYMENT_METHODS.map((pm) => (
                    <TouchableOpacity
                      key={pm}
                      style={[styles.chip, formData.paymentMethod === pm && styles.chipActive]}
                      onPress={() => handleChange('paymentMethod', pm)}
                    >
                      <Text
                        style={[styles.chipText, formData.paymentMethod === pm && styles.chipTextActive]}
                      >
                        {pm}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <Text style={styles.submitBtnText}>Complete Checkout (${total.toFixed(2)})</Text>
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
  challengeBox: { backgroundColor: '#FFFBEB', borderWidth: 1, borderColor: '#FCD34D', padding: 10, borderRadius: 8, marginBottom: 12 },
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
  row: { flexDirection: 'row', gap: 6 },
  chip: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    backgroundColor: '#F8FAFC',
  },
  chipActive: { backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' },
  chipText: { fontFamily: FONT_FAMILY, fontSize: 11, color: '#475569', fontWeight: '500' },
  chipTextActive: { color: '#FFFFFF', fontWeight: '700' },
  optRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    marginBottom: 6,
    backgroundColor: '#F8FAFC',
  },
  optRowActive: { borderColor: '#1E3A8A', backgroundColor: '#1E3A8A' },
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

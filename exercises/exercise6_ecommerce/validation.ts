export interface CheckoutFormData {
  customerName: string;
  phone: string;
  email: string;
  deliveryAddress: string;
  city: string;
  productQuantity: string;
  paymentMethod: string;
  deliveryOption: string;
}

export interface CheckoutErrors {
  customerName?: string;
  phone?: string;
  email?: string;
  deliveryAddress?: string;
  city?: string;
  productQuantity?: string;
  paymentMethod?: string;
  deliveryOption?: string;
}

export const validateCheckoutForm = (data: CheckoutFormData): CheckoutErrors => {
  const errors: CheckoutErrors = {};

  // Customer Name: Required
  if (!data.customerName || data.customerName.trim() === '') {
    errors.customerName = 'Customer name is required.';
  }

  // Phone Number: Required
  if (!data.phone || data.phone.trim() === '') {
    errors.phone = 'Phone number is required.';
  } else if (data.phone.replace(/[^0-9]/g, '').length < 8) {
    errors.phone = 'Please enter a valid phone number (at least 8 digits).';
  }

  // Email: Valid email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || data.email.trim() === '') {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Please provide a valid email format.';
  }

  // Delivery Address: Required
  if (!data.deliveryAddress || data.deliveryAddress.trim() === '') {
    errors.deliveryAddress = 'Delivery address is required.';
  }

  // City: Required
  if (!data.city || data.city.trim() === '') {
    errors.city = 'City is required.';
  }

  // Product Quantity: Integer greater than 0
  // Challenge Rule: Display "Quantity must be greater than 0" when provided quantity is <= 0
  if (!data.productQuantity || data.productQuantity.trim() === '') {
    errors.productQuantity = 'Product quantity is required.';
  } else {
    const qty = parseInt(data.productQuantity.trim(), 10);
    if (isNaN(qty)) {
      errors.productQuantity = 'Quantity must be a valid integer.';
    } else if (qty <= 0) {
      // Challenge requirement
      errors.productQuantity = 'Quantity must be greater than 0';
    }
  }

  // Payment Method: Required
  if (!data.paymentMethod || data.paymentMethod.trim() === '') {
    errors.paymentMethod = 'Please select a payment method.';
  }

  // Delivery Option: Required
  if (!data.deliveryOption || data.deliveryOption.trim() === '') {
    errors.deliveryOption = 'Please select a delivery option.';
  }

  return errors;
};

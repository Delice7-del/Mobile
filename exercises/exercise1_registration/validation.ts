export interface RegistrationFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  acceptTerms: boolean;
}

export interface RegistrationErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  phoneNumber?: string;
  acceptTerms?: string;
}

export const validateRegistrationForm = (data: RegistrationFormData): RegistrationErrors => {
  const errors: RegistrationErrors = {};

  // Full Name: Required; minimum 3 characters
  if (!data.fullName || data.fullName.trim() === '') {
    errors.fullName = 'Full name is required.';
  } else if (data.fullName.trim().length < 3) {
    errors.fullName = 'Full name must contain at least 3 characters.';
  }

  // Email: Required; valid email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || data.email.trim() === '') {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Email address is invalid.';
  }

  // Password: Required; minimum 8 characters
  if (!data.password) {
    errors.password = 'Password is required.';
  } else if (data.password.length < 8) {
    errors.password = 'Password must contain at least 8 characters.';
  }

  // Confirm Password: Must match password
  if (!data.confirmPassword) {
    errors.confirmPassword = 'Confirm password is required.';
  } else if (data.confirmPassword !== data.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  // Phone Number: Required; valid phone number format
  const phoneDigits = data.phoneNumber.replace(/[^0-9]/g, '');
  if (!data.phoneNumber || data.phoneNumber.trim() === '') {
    errors.phoneNumber = 'Phone number is required.';
  } else if (phoneDigits.length < 10) {
    errors.phoneNumber = 'Phone number must contain at least 10 digits.';
  }

  // Accept Terms: Must be checked
  if (!data.acceptTerms) {
    errors.acceptTerms = 'You must accept the terms and conditions.';
  }

  return errors;
};

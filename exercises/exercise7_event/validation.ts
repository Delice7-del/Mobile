export interface EventRegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  jobTitle: string;
  attendanceType: string;
  numberOfDays: string;
  dietaryRequirement: string;
}

export interface EventRegistrationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  organization?: string;
  jobTitle?: string;
  attendanceType?: string;
  numberOfDays?: string;
  dietaryRequirement?: string;
}

export const validateEventRegistration = (
  data: EventRegistrationFormData
): EventRegistrationErrors => {
  const errors: EventRegistrationErrors = {};

  // Full Name: Required
  if (!data.fullName || data.fullName.trim() === '') {
    errors.fullName = 'Full name is required.';
  }

  // Email: Required and valid
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || data.email.trim() === '') {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  // Phone: Required
  if (!data.phone || data.phone.trim() === '') {
    errors.phone = 'Phone number is required.';
  } else if (data.phone.replace(/[^0-9]/g, '').length < 8) {
    errors.phone = 'Phone number must contain at least 8 digits.';
  }

  // Organization: Required
  if (!data.organization || data.organization.trim() === '') {
    errors.organization = 'Organization is required.';
  }

  // Job Title: Required
  if (!data.jobTitle || data.jobTitle.trim() === '') {
    errors.jobTitle = 'Job title is required.';
  }

  // Attendance Type: Required
  if (!data.attendanceType || data.attendanceType.trim() === '') {
    errors.attendanceType = 'Please select an attendance type.';
  }

  // Number of Days: Number between 1 and 3
  if (!data.numberOfDays || data.numberOfDays.trim() === '') {
    errors.numberOfDays = 'Number of days is required.';
  } else {
    const days = parseInt(data.numberOfDays.trim(), 10);
    if (isNaN(days)) {
      errors.numberOfDays = 'Number of days must be a number.';
    } else if (days < 1 || days > 3) {
      errors.numberOfDays = 'Number of days must be between 1 and 3.';
    }
  }

  // Dietary Requirement: Optional (no mandatory error)

  return errors;
};

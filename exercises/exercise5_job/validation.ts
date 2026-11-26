export interface JobApplicationFormData {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  educationLevel: string;
  yearsOfExperience: string;
  coverLetter: string;
  cvFileName: string;
}

export interface JobApplicationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  position?: string;
  educationLevel?: string;
  yearsOfExperience?: string;
  coverLetter?: string;
  cvFileName?: string;
}

export const validateJobApplication = (
  data: JobApplicationFormData
): JobApplicationErrors => {
  const errors: JobApplicationErrors = {};

  // Full Name: Required
  if (!data.fullName || data.fullName.trim() === '') {
    errors.fullName = 'Full name is required.';
  }

  // Email: Required and valid
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || data.email.trim() === '') {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Please provide a valid email format.';
  }

  // Phone: Required
  if (!data.phone || data.phone.trim() === '') {
    errors.phone = 'Phone number is required.';
  } else if (data.phone.replace(/[^0-9]/g, '').length < 8) {
    errors.phone = 'Phone number must contain at least 8 digits.';
  }

  // Position: Required
  if (!data.position || data.position.trim() === '') {
    errors.position = 'Please select a job position.';
  }

  // Education: Level Required
  if (!data.educationLevel || data.educationLevel.trim() === '') {
    errors.educationLevel = 'Please select your education level.';
  }

  // Years of Experience: Number >= 0
  if (!data.yearsOfExperience || data.yearsOfExperience.trim() === '') {
    errors.yearsOfExperience = 'Years of experience is required.';
  } else {
    const expNum = parseFloat(data.yearsOfExperience);
    if (isNaN(expNum)) {
      errors.yearsOfExperience = 'Years of experience must be a valid number.';
    } else if (expNum < 0) {
      errors.yearsOfExperience = 'Years of experience must be 0 or greater.';
    }
  }

  // Cover Letter: Required; minimum 50 characters
  if (!data.coverLetter || data.coverLetter.trim() === '') {
    errors.coverLetter = 'Cover letter is required.';
  } else if (data.coverLetter.trim().length < 50) {
    errors.coverLetter = `Cover letter must be at least 50 characters (currently ${data.coverLetter.trim().length}).`;
  }

  // CV: Required
  if (!data.cvFileName || data.cvFileName.trim() === '') {
    errors.cvFileName = 'A CV file must be selected/attached.';
  }

  return errors;
};

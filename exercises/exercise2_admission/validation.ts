export interface StudentAdmissionFormData {
  studentName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  email: string;
  phone: string;
  previousSchool: string;
  program: string;
  academicScore: string;
}

export interface StudentAdmissionErrors {
  studentName?: string;
  dateOfBirth?: string;
  gender?: string;
  nationality?: string;
  email?: string;
  phone?: string;
  previousSchool?: string;
  program?: string;
  academicScore?: string;
}

export const validateAdmissionForm = (data: StudentAdmissionFormData): StudentAdmissionErrors => {
  const errors: StudentAdmissionErrors = {};

  // Student Name: Required (not empty)
  if (!data.studentName || data.studentName.trim() === '') {
    errors.studentName = 'Student name is required.';
  }

  // Date of Birth: Required (simple format check YYYY-MM-DD or standard date)
  if (!data.dateOfBirth || data.dateOfBirth.trim() === '') {
    errors.dateOfBirth = 'Date of birth is required.';
  } else {
    const dobRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dobRegex.test(data.dateOfBirth.trim())) {
      errors.dateOfBirth = 'Date of birth format must be YYYY-MM-DD (e.g. 2005-08-14).';
    }
  }

  // Gender: Required
  if (!data.gender || data.gender.trim() === '') {
    errors.gender = 'Please select a gender.';
  }

  // Nationality: Required
  if (!data.nationality || data.nationality.trim() === '') {
    errors.nationality = 'Nationality is required.';
  }

  // Email: Valid email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || data.email.trim() === '') {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Invalid email format.';
  }

  // Phone: Required
  if (!data.phone || data.phone.trim() === '') {
    errors.phone = 'Phone number is required.';
  } else if (data.phone.replace(/[^0-9]/g, '').length < 8) {
    errors.phone = 'Please enter a valid phone number with at least 8 digits.';
  }

  // Previous School: Required
  if (!data.previousSchool || data.previousSchool.trim() === '') {
    errors.previousSchool = 'Previous school is required.';
  }

  // Program: Required
  if (!data.program || data.program.trim() === '') {
    errors.program = 'Please select an academic program.';
  }

  // Academic Score: Number between 0 and 100
  // Challenge Rule: Academic score must be at least 50 for the application to proceed!
  if (!data.academicScore || data.academicScore.trim() === '') {
    errors.academicScore = 'Academic score is required.';
  } else {
    const scoreNum = parseFloat(data.academicScore);
    if (isNaN(scoreNum)) {
      errors.academicScore = 'Academic score must be a valid number.';
    } else if (scoreNum < 0 || scoreNum > 100) {
      errors.academicScore = 'Score must be a number between 0 and 100.';
    } else if (scoreNum < 50) {
      // Challenge requirement
      errors.academicScore = 'Challenge Rule: Academic score must be at least 50 for the application to proceed.';
    }
  }

  return errors;
};

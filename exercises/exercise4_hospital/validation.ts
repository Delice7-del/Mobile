export interface HospitalAppointmentFormData {
  patientName: string;
  phoneNumber: string;
  email: string;
  department: string;
  doctor: string;
  appointmentDate: string;
  appointmentTime: string;
  reasonForVisit: string;
}

export interface HospitalAppointmentErrors {
  patientName?: string;
  phoneNumber?: string;
  email?: string;
  department?: string;
  doctor?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  reasonForVisit?: string;
}

export const validateAppointmentForm = (
  data: HospitalAppointmentFormData
): HospitalAppointmentErrors => {
  const errors: HospitalAppointmentErrors = {};

  // Patient Name: Required
  if (!data.patientName || data.patientName.trim() === '') {
    errors.patientName = 'Patient name is required.';
  }

  // Phone Number: Required
  if (!data.phoneNumber || data.phoneNumber.trim() === '') {
    errors.phoneNumber = 'Phone number is required.';
  } else if (data.phoneNumber.replace(/[^0-9]/g, '').length < 8) {
    errors.phoneNumber = 'Please enter a valid phone number (at least 8 digits).';
  }

  // Email: Optional but must be valid if provided
  if (data.email && data.email.trim() !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      errors.email = 'Please provide a valid email format or leave blank.';
    }
  }

  // Department: Required
  if (!data.department || data.department.trim() === '') {
    errors.department = 'Department selection is required.';
  }

  // Doctor: Required
  if (!data.doctor || data.doctor.trim() === '') {
    errors.doctor = 'Please select a consulting doctor.';
  }

  // Appointment Date: Required
  // Challenge Rule: The appointment date cannot be in the past.
  if (!data.appointmentDate || data.appointmentDate.trim() === '') {
    errors.appointmentDate = 'Appointment date is required.';
  } else {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(data.appointmentDate.trim())) {
      errors.appointmentDate = 'Date format must be YYYY-MM-DD (e.g. 2026-12-05).';
    } else {
      const parts = data.appointmentDate.trim().split('-');
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const chosenDate = new Date(year, month, day);

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (isNaN(chosenDate.getTime())) {
        errors.appointmentDate = 'Invalid date provided.';
      } else if (chosenDate < today) {
        // Challenge validation
        errors.appointmentDate = 'Challenge Rule: The appointment date cannot be in the past.';
      }
    }
  }

  // Appointment Time: Required
  if (!data.appointmentTime || data.appointmentTime.trim() === '') {
    errors.appointmentTime = 'Appointment time slot is required.';
  }

  // Reason for Visit: Required; minimum 10 characters
  if (!data.reasonForVisit || data.reasonForVisit.trim() === '') {
    errors.reasonForVisit = 'Reason for visit is required.';
  } else if (data.reasonForVisit.trim().length < 10) {
    errors.reasonForVisit = 'Reason for visit must contain at least 10 characters.';
  }

  return errors;
};

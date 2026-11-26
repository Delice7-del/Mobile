export interface BankingTransferFormData {
  accountName: string;
  accountNumber: string;
  amount: string;
  currency: string;
  description: string;
  pin: string;
}

export interface BankingTransferErrors {
  accountName?: string;
  accountNumber?: string;
  amount?: string;
  currency?: string;
  description?: string;
  pin?: string;
}

export const validateBankingForm = (data: BankingTransferFormData): BankingTransferErrors => {
  const errors: BankingTransferErrors = {};

  // Account Name: Required
  if (!data.accountName || data.accountName.trim() === '') {
    errors.accountName = 'Account name is required.';
  }

  // Account Number: Required; numbers only
  if (!data.accountNumber || data.accountNumber.trim() === '') {
    errors.accountNumber = 'Account number is required.';
  } else if (!/^\d+$/.test(data.accountNumber.trim())) {
    errors.accountNumber = 'Account number must contain numbers only.';
  } else if (data.accountNumber.trim().length < 6) {
    errors.accountNumber = 'Account number must be at least 6 digits.';
  }

  // Amount: Required; greater than 0
  if (!data.amount || data.amount.trim() === '') {
    errors.amount = 'Transfer amount is required.';
  } else {
    const parsedAmount = parseFloat(data.amount);
    if (isNaN(parsedAmount)) {
      errors.amount = 'Amount must be a valid number.';
    } else if (parsedAmount <= 0) {
      errors.amount = 'Amount must be greater than 0.';
    }
  }

  // Currency: Required
  if (!data.currency || data.currency.trim() === '') {
    errors.currency = 'Currency selection is required.';
  }

  // Transfer Description: Optional; maximum 100 characters
  if (data.description && data.description.length > 100) {
    errors.description = 'Description cannot exceed 100 characters.';
  }

  // PIN: Required; exactly 4 digits
  if (!data.pin || data.pin.trim() === '') {
    errors.pin = 'PIN is required.';
  } else if (!/^\d{4}$/.test(data.pin.trim())) {
    errors.pin = 'PIN must be exactly 4 digits.';
  }

  return errors;
};

# React Native Practical Work: Form Validation & Assets

This project implements the complete practical laboratory assignments based on the course slides:
- **Slide 35**: What is a Mobile App Asset (Definition, Structure & Types Table)
- **Slide 36**: **Exercise #1** - User Registration Form
- **Slide 37**: **Exercise #2** - Student Admission Form (+ Challenge: Academic Score $\ge 50$)
- **Slide 38**: **Exercise #3** - Online Banking Transfer Form (+ Confirmation Screen)
- **Slide 39**: **Exercise #4** - Hospital Appointment Form (+ Challenge: No Past Dates)
- **Slide 40**: **Exercise #5** - Job Application Form (+ Challenge: Submission only on valid data + CV)
- **Slide 41**: **Exercise #6** - E-Commerce Checkout Form (+ Challenge: Quantity must be $> 0$)
- **Slide 42**: **Exercise #7** - Event Registration Form (+ Challenge: Summary format with restricted days 1-3)

---

## 📁 Directory Structure

```text
d:\mobile\PracticalWork/
├── app/                               # Expo Router pages
│   ├── _layout.tsx                    # Navigation stack header styling
│   ├── index.tsx                      # Practical Hub / Exercise Selector Dashboard (#1 - #7)
│   ├── exercise1.tsx                  # Exercise 1 Screen
│   ├── exercise2.tsx                  # Exercise 2 Screen
│   ├── exercise3.tsx                  # Exercise 3 Screen
│   ├── exercise4.tsx                  # Exercise 4 Screen
│   ├── exercise5.tsx                  # Exercise 5 Screen
│   ├── exercise6.tsx                  # Exercise 6 Screen
│   ├── exercise7.tsx                  # Exercise 7 Screen
│   └── assets-guide.tsx               # Slide 35 Asset architecture & demo screen
│
├── exercises/                         # Modular exercise components & logic
│   ├── exercise1_registration/        # User Registration Form & validation rules
│   │   ├── RegistrationForm.tsx
│   │   └── validation.ts
│   ├── exercise2_admission/           # Student Admission Form & validation rules
│   │   ├── StudentAdmissionForm.tsx
│   │   └── validation.ts
│   ├── exercise3_banking/             # Online Banking Transfer & confirmation logic
│   │   ├── BankingTransferForm.tsx
│   │   └── validation.ts
│   ├── exercise4_hospital/            # Hospital Appointment Form & date logic
│   │   ├── HospitalAppointmentForm.tsx
│   │   └── validation.ts
│   ├── exercise5_job/                 # Job Application Form & CV logic
│   │   ├── JobApplicationForm.tsx
│   │   └── validation.ts
│   ├── exercise6_ecommerce/           # Checkout Form & Quantity logic
│   │   ├── CheckoutForm.tsx
│   │   └── validation.ts
│   └── exercise7_event/               # Event Registration Form & Days restriction
│       ├── EventRegistrationForm.tsx
│       └── validation.ts
│
├── standalone_exercises/              # Self-contained single-file versions
│   ├── Exercise1_UserRegistration.tsx # Can be run directly as App.tsx
│   ├── Exercise2_StudentAdmission.tsx
│   ├── Exercise3_OnlineBankingTransfer.tsx
│   ├── Exercise4_HospitalAppointment.tsx
│   ├── Exercise5_JobApplication.tsx
│   ├── Exercise6_EcommerceCheckout.tsx
│   └── Exercise7_EventRegistration.tsx
│
├── assets/
│   └── data/
│       └── app_info.json              # Slide 35 JSON asset demo
├── package.json
├── app.json
└── tsconfig.json
```

---

## 🚀 How to Run the App

Open a terminal in `d:\mobile\PracticalWork`:

```bash
# Start the Expo development server
npx expo start
```

Press:
- `w` to run in the **web browser**
- `a` to run on an connected **Android emulator / device**
- Scan the QR code using the **Expo Go** mobile app on your physical phone!

---

## 📋 Detailed Exercise Matrix

| Exercise | Slide | Key Requirements | Challenges & Edge Cases |
| :--- | :--- | :--- | :--- |
| **#1 User Registration** | Slide 36 | Full Name, Email, Password (min 8), Confirm Password, Phone, Accept Terms | • Password match validation<br>• Show/Hide password toggle<br>• Switch control for terms |
| **#2 Student Admission** | Slide 37 | Student Name, DOB, Gender, Nationality, Email, Phone, School, Program, Score (0-100) | • **Challenge**: Score must be $\ge 50$<br>• Gender selection chips<br>• Program radio selectors |
| **#3 Banking Transfer** | Slide 38 | Account Name, Account No (numbers only), Amount ($> 0$), Currency, Description, 4-digit PIN | • Multi-step flow: Form $\to$ Confirmation Screen $\to$ Receipt<br>• Negative amount validation ($-500 \to$ error)<br>• PIN secure masking |
| **#4 Hospital Appointment** | Slide 39 | Patient Name, Phone, Email (optional), Dept, Doctor, Date, Time, Reason ($\ge 10$ chars) | • **Challenge**: Date cannot be in the past<br>• Dynamic doctors matching selected dept<br>• Character counter for reason |
| **#5 Job Application** | Slide 40 | Full Name, Email, Phone, Position, Education Level, Experience ($\ge 0$), Cover Letter ($\ge 50$ chars), CV | • **Challenge**: "Application submitted successfully" only when every validation rule passes<br>• Simulated CV document attachment/upload |
| **#6 E-Commerce Checkout** | Slide 41 | Customer Name, Phone, Email, Delivery Address, City, Product Quantity, Payment Method, Delivery Option | • **Challenge**: Display "Quantity must be greater than 0" when quantity $\le 0$<br>• Delivery cost & payment calculation |
| **#7 Event Registration** | Slide 42 | Full Name, Email, Phone, Organization, Job Title, Attendance Type, Days (1-3), Dietary (optional) | • **Challenge**: Summary output format matching exact specification<br>• Days restricted strictly to 1, 2, or 3 |
| **Assets Reference** | Slide 35 | Definition of assets, folder layout, 10 asset types table | • Static JSON asset consumption<br>• Interactive reference guide |

---

## 💡 Standalone Single-File Usage

If an instructor or evaluation portal requires individual files for each exercise (e.g., test one exercise at a time without router setup):
Navigate to `standalone_exercises/`:
- `Exercise1_UserRegistration.tsx`
- `Exercise2_StudentAdmission.tsx`
- `Exercise3_OnlineBankingTransfer.tsx`
- `Exercise4_HospitalAppointment.tsx`
- `Exercise5_JobApplication.tsx`
- `Exercise6_EcommerceCheckout.tsx`
- `Exercise7_EventRegistration.tsx`

Each file contains complete state, validation, styling, and icons inside a single standalone component exportable directly as `App.tsx`!

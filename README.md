# Medical App - React Native

A comprehensive medical application built with React Native and Expo, designed for patients, doctors, and veterinarians to manage health records, appointments, and medical reports.

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [App Flow](#app-flow)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)

## ✨ Features

### For Users (Patients)
- Health overview dashboard with vital statistics
- View medical records (X-rays, blood tests, etc.)
- Share medical reports with doctors
- Track health metrics (Blood Sugar, Blood Pressure, Heart Rate, SpO2)

### For Doctors/Veterinarians
- Professional registration with verification process
- Doctor home dashboard with patient statistics
- Upload and manage medical reports
- View patient lists and scan QR codes
- Track recent activities

### Common Features
- User registration and login
- Secure authentication
- Responsive UI with gradient designs
- Bottom navigation
- Search functionality

## 🔧 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Expo CLI** - Install globally:
  ```bash
  npm install -g expo-cli
  ```
- **Expo Go** app on your mobile device:
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 📦 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd "d:\Programming\React native\medicalapp"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   Or if you prefer yarn:
   ```bash
   yarn install
   ```

3. **Install additional required packages** (if not already installed):
   ```bash
   npx expo install expo-linear-gradient @expo/vector-icons
   npm install @react-navigation/native @react-navigation/native-stack
   npx expo install react-native-screens react-native-safe-area-context
   ```

## 🚀 Running the Project

### Start the Development Server

```bash
npm start
```

Or:

```bash
npx expo start
```

### Clear Cache (if needed)

If you encounter module resolution errors:

```bash
npx expo start -c
```

### Run on Different Platforms

After starting the server, you can:

- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Physical Device**: Scan the QR code with Expo Go app

## 📱 App Flow

### User Registration and Login Flow

```
Welcome Screen
    ├─► Register as User ──► Registration ──► Health Overview Dashboard
    ├─► Register as Doctor ──► Registration ──► Professional Registration ──► Pending Verification ──► Doctor Home
    ├─► Register as Veterinarian ──► Registration ──► Professional Registration ──► Pending Verification ──► Doctor Home
    └─► Sign In ──► Login ──► Health Overview Dashboard / Doctor Home
```

### Patient User Flow

```
Health Overview Dashboard
    ├─► View My Reports ──► View Reports Screen
    │                          └─► View medical records with download/share options
    │
    └─► Share Reports With Doctor ──► Share Reports Form
                                          └─► Select doctor, upload files, emergency info
                                              └─► Submit ──► Success Confirmation
```

### Doctor/Veterinarian Flow

```
Doctor Home Dashboard
    ├─► Upload Medical Report
    ├─► View Patient List
    ├─► Scan Patient QR Code
    ├─► View All Reports
    └─► Recent Activities
```

## 📂 Project Structure

```
medicalapp/
├── App.tsx                              # Main navigation container
├── screens/
│   ├── WelcomeScreen.tsx               # Landing page with registration options
│   ├── RegisterScreen.tsx              # User registration form
│   ├── LoginScreen.tsx                 # Login form
│   ├── ProfessionalRegistrationScreen.tsx  # Doctor/Vet registration
│   ├── PendingVerificationScreen.tsx   # Verification status screen
│   ├── HealthOverviewScreen.tsx        # Patient dashboard
│   ├── ViewReportsScreen.tsx           # Medical records viewer
│   ├── ShareReportsScreen.tsx          # Share reports form
│   ├── ShareSuccessScreen.tsx          # Success confirmation
│   └── DoctorHomeScreen.tsx            # Doctor dashboard
├── assets/
│   ├── stethoscope.png                 # Medical icons
│   ├── medical-cross.png
│   ├── pets.png
│   ├── registration-icon.png
│   ├── pending-icon.png
│   ├── success-check.png
│   ├── medical-reports.png
│   ├── xray-chest.png
│   └── blood-report.png
├── package.json
└── README.md
```

## 🛠️ Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Navigation library
  - Native Stack Navigator
- **Expo Linear Gradient** - Gradient backgrounds
- **@expo/vector-icons** - Icon library (Ionicons)
- **React Native Safe Area Context** - Safe area handling

## 📋 Screen Details

### Welcome Screen
- Three registration options (User, Doctor, Veterinarian)
- Sign-in link
- Gradient background with medical icons

### Registration Screen
- User type toggle (User/Doctor/Veterinarian)
- Form fields: Full Name, Username, Email, Password, Confirm Password
- Password visibility toggle
- Navigation to appropriate screens based on user type

### Login Screen
- Email and password fields
- Password visibility toggle
- Sign-up link for new users

### Health Overview (Patient Dashboard)
- Profile section with avatar
- Health metrics cards (Blood Sugar, Blood Pressure, Heart Rate, SpO2)
- Action buttons (View Reports, Share with Doctor)
- Bottom navigation

### Doctor Home Dashboard
- Greeting with doctor profile
- Doctor information (Name, Specialization, Hospital)
- Statistics cards:
  - New Report Requests (Yellow)
  - Patients Assigned Today (Red)
  - Reports Uploaded This Week (Green)
- Action buttons:
  - Upload Medical Report
  - View Patient List
  - Scan Patient QR Code
  - View All Reports
- Recent Activities section

### View Reports Screen
- Patient profile
- Search functionality
- Medical record details
- Document cards with:
  - Medical images (X-rays, blood tests)
  - Status indicators
  - Download PDF option
  - Share functionality
  - Favorite option

### Share Reports Screen
- Doctor selection form
- Upload options (Select File, Take Picture)
- Emergency information checkboxes
- Submit/Cancel actions

## 🎨 Design Features

- **Gradient Backgrounds**: Blue gradient theme (#4A90E2, #7CB9E8, #A8D8EA)
- **Color-coded Cards**: Yellow, Red/Pink, Green for statistics
- **Consistent Styling**: Rounded buttons, shadows, and modern UI
- **Responsive Design**: Adapts to different screen sizes
- **Password Security**: Password visibility toggles
- **Professional Icons**: Medical-themed icons and illustrations

## 🔐 Navigation Structure

The app uses React Navigation with a Native Stack Navigator. All screens have `headerShown: false` for a seamless, custom-designed experience.

## 📝 Notes

- Medical images and icons are placeholder assets for demonstration
- Form validation can be added for production use
- API integration points are marked with `console.log` statements
- File upload and camera functionality are placeholders (show alerts)

## 🚧 Future Enhancements

- Backend API integration
- Real-time notifications
- Appointment scheduling
- Chat with doctors
- Health analytics and reports
- Multi-language support
- Dark mode theme

## 📄 License

This project is created for educational and demonstration purposes.

---

**Need Help?** If you encounter any issues, make sure to:
1. Clear the Metro bundler cache: `npx expo start -c`
2. Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
3. Ensure all dependencies are correctly installed

import React, { useState, useEffect } from "react";
import {
  Activity,
  Calendar,
  Clock,
  Users,
  User,
  Stethoscope,
  ChevronRight,
  TrendingUp,
  Search,
  Bell,
  Sparkles,
  Award,
  Video,
  Hospital,
  Sliders,
  Send,
  UserPlus,
  Plus,
  Moon,
  Sun,
  AlertTriangle,
  Layers,
  Heart,
  BriefcaseMedical,
  Phone,
  Mail,
  LogOut,
  MapPin,
  CheckCircle,
  FileText,
  BadgeAlert,
  ArrowUpRight,
  Database,
  Trash2,
  Download
} from "lucide-react";
import {
  mockDoctors,
  mockPatients,
  mockAppointments,
  mockQueuePredictions,
  initialSystemMetrics,
  sampleTelemetryData,
  sampleDepartmentBreakdown
} from "./data/mockData";
import { Doctor, Patient, Appointment, QueuePrediction, SystemMetrics, HospitalDetails } from "./types";
import { AIHelper } from "./components/AIHelper";
import { LoginPage } from "./components/LoginPage";
import { DoctorCheckIn } from "./components/DoctorCheckIn";
import ClinicSetupManager from "./components/ClinicSetupManager";
import PatientVitalsTrendChart from "./components/PatientVitalsTrendChart";
import { DigitalIdCard } from "./components/DigitalIdCard";

// Translations dictionary for English, Hindi, and Marathi
const translations = {
  en: {
    dashboardCore: "Dashboard Core",
    smartBooking: "Smart Booking",
    queueForecast: "AI Queue Forecast",
    telemetryAnalytics: "Telemetry Analytics",
    cliniciansList: "Clinicians List",
    patientsDirectory: "Patients Directory",
    adminControl: "Admin Control Panel",
    mainPortals: "Main Portals",
    hospitalRoster: "Hospital Roster",
    directorConsole: "Director Console",
    simulateActor: "Simulate Actor Role",
    logout: "Log out / Role Reset",
    welcomeTitle: "Namaste",
    welcomeBannerDesc: "Welcome to Apex Swastha Virtual Hospital dashboard. Digital operations are loaded for Delhi NCR, Mumbai, and Bengaluru telemetry lines.",
    bookApptBtn: "Book Appointment (₹)",
    triggerSmsBtn: "Trigger Triage SMS",
    totalPatients: "Total Indian Patients",
    todayAppts: "Today's Appts",
    doctorsAvailable: "Doctors Available",
    triageQueue: "Triage Queue",
    avgWaitTime: "Avg Wait Time",
    dailyPharmacyRev: "Daily Pharmacy Rev",
    myLoggedInAppts: "My Logged In Appointments",
    todaysClinicalLineup: "Today's Clinical Lineup",
    centralTriageStatus: "Central Triage Appointments Status",
    pending: "Pending",
    confirmed: "Confirmed",
    cancelled: "Cancelled",
    approve: "Approve",
    decline: "Decline",
    joinVideo: "Join Video",
    scheduleSlot: "Schedule Indian Clinical Slot",
    bookCertifiedExperts: "Book certified Ayurveda experts, Cardiologists, and Brain surgeons instantly.",
    patientNameLab: "Patient Full Name",
    deptSpecLab: "Department Specialty",
    selectPhysicianLab: "Select Certified Physician",
    preferredDateLab: "Preferred Date",
    preferredTimeLab: "Preferred Time",
    triagePriorityLab: "Triage Priority",
    consultChannelLab: "Consultation Channel",
    reasonLab: "Reason for Consultation / Medical Symptoms",
    verifyConfirmBtn: "Verify Identity & Confirm Reservation with SMS Notice",
    searchPlaceholder: "Ask patients / departments / doctors...",
    allDepartments: "All Departments",
    sysDate: "System Date: 2026-06-08 (Today)",
    cliniciansHeader: "Certified Swastha Doctors & Integrative Experts",
    patientsHeader: "Hospital Patients Directory",
    adminHeader: "Admin System Command Center",
    cliniciansSub: "Select active doctors to update their hospital duty status or view consultation hours.",
    patientsSub: "Registered Patients",
    adminSub: "Direct access to clinic statistics, emergency alert relays, and simulation parameters.",
    emergencyBroadcastCenter: "Emergency Broadcast Center",
    relayCardiacAdvisory: "Relay Cardiac Advisory",
    relayPediatricCall: "Relay Pediatric Call",
    emergencyPrompt: "instantly relay red-line emergency notifications to all logged in doctor screen panels and patient SMS endpoints.",
    reportsGenerator: "Swastha Reports Generator",
    reportsDesc: "Download compiled HIPAA-certified clinical statistics and Indian telemetry wait times reports.",
    triageFeeTable: "Triage Fee Table (INR)",
    generalOpdTriage: "General OPD Triage",
    ayushWellnessConsult: "Ayush & Wellness Consultation",
    specialistCardiology: "Specialist Cardiology Desk",
    telemedicineTriage: "Telemedicine Digital Triage",
    aiQueuePrediction: "AI Queue Prediction",
    swasthaAiEngine: "SWASTHA AI ENGINE",
    recalculateAi: "Recalculate AI Prediction",
    targetDept: "Target Department:",
    liveQueueCount: "Live Queue Count",
    estimatedWaiting: "Estimated waiting",
    congestionState: "Congestion State",
    bottleneckTitle: "Bottleneck Analytics",
    ayushAd: "Ayush Integrative Care",
    holisticWellness: "Holistic Wellness with Dr. Venkat Raman",
    holisticDesc: "Experience digital pulse-triage, dynamic diet optimization, and traditional Ayurvedic restorative therapeutics in direct synergy with state-of-the-art modern clinical cardiology.",
    availableToday: "Available Today: 09:00 AM - 05:00 PM (Delhi Wing)",
    activeCliniciansRoster: "Active Clinicians Duty roster",
    clinicalMedicineReminder: "Clinical Medicine reminder (Swastha AI)",
    smsHub: "SMS Hub",
    simulateSmsText: "Simulate SMS Alert Dispatch",
    medReminderAshwagandha: "Ashwagandha Restorative decoction",
    medReminderAmlodipine: "Amlodipine (Metoprolol)"
  },
  hi: {
    dashboardCore: "डैशबोर्ड मुख्यालय",
    smartBooking: "स्मार्ट बुकिंग",
    queueForecast: "एआई कतार पूर्वानुमान",
    telemetryAnalytics: "टेलीमेट्री विश्लेषण",
    cliniciansList: "चिकित्सक सूची",
    patientsDirectory: "मरीजों की निर्देशिका",
    adminControl: "प्रशासक नियंत्रण कक्ष",
    mainPortals: "मुख्य पोर्टल",
    hospitalRoster: "अस्पताल रोस्टर",
    directorConsole: "निदेशक कंसोल",
    simulateActor: "भूमिका सिम्युलेट करें",
    logout: "लॉग आउट / रीसेट",
    welcomeTitle: "नमस्ते",
    welcomeBannerDesc: "एपेक्स स्वास्थ वर्चुअल अस्पताल डैशबोर्ड में आपका स्वागत है। दिल्ली एनसीआर, मुंबई और बेंगलुरु टेलीमेट्री लाइनों के लिए डिजिटल संचालन सक्रिय हैं।",
    bookApptBtn: "दिखाने का समय बुक करें (₹)",
    triggerSmsBtn: "ट्राइएज एसएमएस भेजें",
    totalPatients: "कुल भारतीय मरीज",
    todayAppts: "आज के अपॉइंटमेंट",
    doctorsAvailable: "उपलब्ध डॉक्टर",
    triageQueue: "ट्राइएज कतार",
    avgWaitTime: "औसत प्रतीक्षा समय",
    dailyPharmacyRev: "दैनिक फार्मेसी आय",
    myLoggedInAppts: "मेरे बुक किए गए अपॉइंटमेंट",
    todaysClinicalLineup: "आज के डॉक्टरों की सूची",
    centralTriageStatus: "केंद्रीय ट्राइएज नियुक्तियों की स्थिति",
    pending: "लंबित",
    confirmed: "पुष्टि की गई",
    cancelled: "रद्द किया गया",
    approve: "स्वीकृत करें",
    decline: "अस्वीकार करें",
    joinVideo: "वीडियो से जुड़ें",
    scheduleSlot: "भारतीय क्लिनिक समय स्लॉट बुक करें",
    bookCertifiedExperts: "प्रमाणित आयुर्वेद विशेषज्ञों, हृदय रोग विशेषज्ञों और मस्तिष्क सर्जनों को तुरंत बुक करें।",
    patientNameLab: "मरीज का पूरा नाम",
    deptSpecLab: "विभाग विशेषता",
    selectPhysicianLab: "प्रमाणित चिकित्सक चुनें",
    preferredDateLab: "पसंदीदा तिथि",
    preferredTimeLab: "पसंदीदा समय",
    triagePriorityLab: "ट्राइएज प्राथमिकता",
    consultChannelLab: "परामर्श माध्यम",
    reasonLab: "परामर्श का कारण / चिकित्सा लक्षण",
    verifyConfirmBtn: "पहचान सत्यापित करें और एसएमएस सूचना के साथ बुकिंग की पुष्टि करें",
    searchPlaceholder: "मरीजों / विभागों / डॉक्टरों से पूछें...",
    allDepartments: "सभी विभाग",
    sysDate: "सिस्टम दिनांक: 2026-06-08 (आज)",
    cliniciansHeader: "प्रमाणित स्वास्थ डॉक्टर और एकीकृत विशेषज्ञ",
    patientsHeader: "अस्पताल मरीज निर्देशिका",
    adminHeader: "प्रशासक प्रणाली कमान केंद्र",
    cliniciansSub: "सक्रिय डॉक्टरों के अस्पताल कर्तव्य की स्थिति अपडेट करने या परामर्श के घंटे देखने के लिए चयन करें।",
    patientsSub: "पंजीकृत मरीज",
    adminSub: "क्लिनिक आंकड़ों, आपातकालीन चेतावनी रिले और सिमुलेशन मापदंडों तक सीधी पहुंच।",
    emergencyBroadcastCenter: "आपातकालीन प्रसारण केंद्र",
    relayCardiacAdvisory: "कार्डियक एडवाइजरी रिले करें",
    relayPediatricCall: "बाल रोग कॉल रिले करें",
    emergencyPrompt: "सभी डॉक्टर स्क्रीन और मरीज एसएमएस नंबरों पर तुरंत आपातकालीन सूचनाएं भेजें।",
    reportsGenerator: "स्वास्थ रिपोर्ट जनरेटर",
    reportsDesc: "संकलित हिप्पा (HIPAA)-प्रमाणित नैदानिक आंकड़े और प्रतीक्षा समय रिपोर्ट डाउनलोड करें।",
    triageFeeTable: "ट्राइएज शुल्क तालिका (INR)",
    generalOpdTriage: "सामान्य ओपीडी ट्राइएज",
    ayushWellnessConsult: "आयुष और कल्याण परामर्श",
    specialistCardiology: "विशेषज्ञ कार्डियोलॉजी डेस्क",
    telemedicineTriage: "टेलीमेडिसिन डिजिटल ट्राइएज",
    aiQueuePrediction: "एआई कतार पूर्वानुमान",
    swasthaAiEngine: "स्वास्थ एआई इंजन",
    recalculateAi: "एआई पूर्वानुमान की पुनर्गणना करें",
    targetDept: "लक्षित विभाग:",
    liveQueueCount: "लाइव कतार संख्या",
    estimatedWaiting: "अनुमानित प्रतीक्षा समय",
    congestionState: "भीड़ की स्थिति",
    bottleneckTitle: "भीड़-भाड़ का विश्लेषण",
    ayushAd: "आयुष एकीकृत देखभाल",
    holisticWellness: "डॉ. वेंकट रमन के साथ समग्र कल्याण",
    holisticDesc: "अत्याधुनिक आधुनिक नैदानिक कार्डियोलॉजी के साथ सीधे तालमेल में डिजिटल नाड़ी-ट्राइएज, आहार अनुकूलन और पारंपरिक आयुर्वेदिक चिकित्सा का अनुभव करें।",
    availableToday: "आज उपलब्ध देखें: 09:00 AM - 05:00 PM (दिल्ली विंग)",
    activeCliniciansRoster: "सक्रिय चिकित्सक ड्यूटी सूची",
    clinicalMedicineReminder: "दवा अनुस्मारक (स्वास्थ एआई)",
    smsHub: "एसएमएस हब",
    simulateSmsText: "एसएमएस चेतावनी प्रेषण सिम्युलेट करें",
    medReminderAshwagandha: "अश्वगंधा काढ़ा (स्वास्थ्यवर्धक)",
    medReminderAmlodipine: "एम्लोडिपिन (मेटोप्रोलोल)"
  },
  mr: {
    dashboardCore: "डॅशबोर्ड मुख्य",
    smartBooking: "स्मार्ट बुकिंग",
    queueForecast: "एआय रांग अंदाज",
    telemetryAnalytics: "टेलीमेट्री विश्लेषण",
    cliniciansList: "तज्ञ डॉक्टरांची यादी",
    patientsDirectory: "रुग्णांची निर्देशिका",
    adminControl: "प्रशासक नियंत्रण कक्ष",
    mainPortals: "मुख्य पोर्टल",
    hospitalRoster: "रुग्णालय रोस्टर",
    directorConsole: "संचालक कन्सोल",
    simulateActor: "भूमिका सिम्युलेट करा",
    logout: "लॉग आउट / रीसेट",
    welcomeTitle: "नमस्ते",
    welcomeBannerDesc: "अ‍ॅपेक्स स्वास्थ व्हर्च्युअल रुग्णालय डॅशबोर्डमध्ये आपले स्वागत आहे. दिल्ली एनसीआर, मुंबई आणि बेंगळुरू टेलीमेट्री लाईन्ससाठी डिजिटल कामकाज सुरू आहे.",
    bookApptBtn: "भेटीची वेळ बुक करा (₹)",
    triggerSmsBtn: "ट्राइएज एसएमएस पाठवा",
    totalPatients: "एकूण भारतीय रुग्ण",
    todayAppts: "आजच्या भेटी",
    doctorsAvailable: "उपलब्ध डॉक्टर",
    triageQueue: "ट्राइएज रांग",
    avgWaitTime: "सरासरी प्रतीक्षा वेळ",
    dailyPharmacyRev: "दैनिक फार्मसी महसूल",
    myLoggedInAppts: "माझ्या बुक केलेल्या भेटी",
    todaysClinicalLineup: "आजच्या डॉक्टरांची यादी",
    centralTriageStatus: "केंद्रीय ट्राइएज भेटींची स्थिती",
    pending: "प्रलंबित",
    confirmed: "निश्चित केले",
    cancelled: "रद्द केले",
    approve: "मंजूर करा",
    decline: "नाकारा",
    joinVideo: "व्हिडिओमध्ये सामील व्हा",
    scheduleSlot: "भारतीय क्लीनिक वेळ स्लॉट बुक करा",
    bookCertifiedExperts: "प्रमाणित आयुर्वेद तज्ञ, हृदयरोग तज्ञ आणि न्यूरोसर्जन त्वरित बुक करा.",
    patientNameLab: "रुग्णाचे पूर्ण नाव",
    deptSpecLab: "विभाग वैशिष्ठ्य",
    selectPhysicianLab: "प्रमाणित डॉक्टर निवडा",
    preferredDateLab: "प्रसंगी तारीख",
    preferredTimeLab: "प्रसंगी वेळ",
    triagePriorityLab: "ट्राइएज प्राधान्य",
    consultChannelLab: "सल्लामसलत चॅनेल",
    reasonLab: "परामर्शाचे कारण / वैद्यकीय लक्षणे",
    verifyConfirmBtn: "ओळख सत्यापित करा आणि एसएमएस नोटीससह बुकिंग कन्फर्म करा",
    searchPlaceholder: "रुग्ण / विभाग / डॉक्टरांना शोधा...",
    allDepartments: "सर्व विभाग",
    sysDate: "सिस्टम तारीख: 2026-06-08 (आज)",
    cliniciansHeader: "प्रमाणित स्वास्थ डॉक्टर आणि एकीकृत तज्ञ",
    patientsHeader: "रुग्णालय रुग्ण निर्देशिका",
    adminHeader: "प्रशासक नियंत्रण केंद्र",
    cliniciansSub: "सक्रिय डॉक्टरांची हजेरी स्थिती अपडेट करण्यासाठी किंवा सल्लामसलत तास पाहण्यासाठी निवडा.",
    patientsSub: "नोंदणीकृत रुग्ण",
    adminSub: "क्लीनिक आकडेवारी, आणीबाणी इशारा रिले आणि सिम्युलेशन पॅरामीटर्समध्ये थेट प्रवेश.",
    emergencyBroadcastCenter: "आणीबाणी प्रसारण केंद्र",
    relayCardiacAdvisory: "हृदयरोग सल्ला रिले करा",
    relayPediatricCall: "बालरोग वैद्यकीय कॉल रिले करा",
    emergencyPrompt: "सर्व डॉक्टर स्क्रीन आणि रुग्ण एसएमएस नंबरवर त्वरित आणीबाणी सूचना पाठवा.",
    reportsGenerator: "स्वास्थ अहवाल जनरेटर",
    reportsDesc: "संकलित हिप्पा (HIPAA)-प्रमाणित आकडेवारी आणि प्रतीक्षा वेळ अहवाल डाउनलोड करा.",
    triageFeeTable: "ट्राइएज शुल्क तक्ता (INR)",
    generalOpdTriage: "सामान्य ओपीडी ट्राइएज",
    ayushWellnessConsult: "आयुष आणि कल्याण सल्ला",
    specialistCardiology: "तज्ञ हृदयरोग विभाग",
    telemedicineTriage: "टेलीमेडिसिन डिजिटल ट्राइएज",
    aiQueuePrediction: "एआय रांग अंदाज",
    swasthaAiEngine: "स्वास्थ एआय इंजिन",
    recalculateAi: "एआय रांग अंदाज पुन्हा मोजा",
    targetDept: "लक्ष्य विभाग:",
    liveQueueCount: "लाइव्ह रांग संख्या",
    estimatedWaiting: "अंदाजे प्रतीक्षा वेळ",
    congestionState: "गर्दीची स्थिती",
    bottleneckTitle: "अडथळ्यांचे विश्लेषण",
    ayushAd: "आयुष एकीकृत काळजी",
    holisticWellness: "डॉ. वेंकट रमण यांच्यासोबत समग्र कल्याण",
    holisticDesc: "अत्याधुनिक आधुनिक हृदयरोग उपचारांच्या थेट समन्वयाने डिजिटल नाडी-ट्राइएज, आहार नियंत्रण आणि पारंपरिक आयुर्वेदिक उपचारांचा अनुभव घ्या.",
    availableToday: "आज उपलब्ध पहा: 09:00 AM - 05:00 PM (दिल्ली विभाग)",
    activeCliniciansRoster: "सक्रिय डॉक्टर ड्युटी यादी",
    clinicalMedicineReminder: "औषध स्मरणपत्र (औषध डोस)",
    smsHub: "एसएमएस हब",
    simulateSmsText: "एसएमएस इशारा पाठवणे सिम्युलेट करा",
    medReminderAshwagandha: "अश्वगंधा काढा (आरोग्यवर्धक)",
    medReminderAmlodipine: "अअ‍ॅम्लोडिपिन (मेटोप्रोलॉल)"
  }
};

const defaultHospitals: HospitalDetails[] = [
  {
    id: "hosp-1",
    name: "AIIMS (All India Institute of Medical Sciences)",
    city: "New Delhi",
    state: "Delhi",
    tier: "Government Apex National Institute",
    bedsCount: 2200,
    telemedicineActive: true,
    assignedDepartmentNames: ["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Ayush & Wellness", "Orthopedics"]
  },
  {
    id: "hosp-2",
    name: "KEM Hospital (King Edward VII Memorial)",
    city: "Mumbai",
    state: "Maharashtra",
    tier: "Government Metro General",
    bedsCount: 1800,
    telemedicineActive: true,
    assignedDepartmentNames: ["Cardiology", "Pediatrics", "Dermatology", "Orthopedics"]
  },
  {
    id: "hosp-3",
    name: "NIMHANS Neuro-Care Centre",
    city: "Bengaluru",
    state: "Karnataka",
    tier: "Autonomous Specialized Medical Academy",
    bedsCount: 850,
    telemedicineActive: true,
    assignedDepartmentNames: ["Neurology", "General Medicine"]
  },
  {
    id: "hosp-4",
    name: "Apollo Hospital Greams Road",
    city: "Chennai",
    state: "Tamil Nadu",
    tier: "Private Quad-Specialty Apex Trust",
    bedsCount: 1100,
    telemedicineActive: true,
    assignedDepartmentNames: ["Cardiology", "Neurology", "Pediatrics", "Dermatology"]
  },
  {
    id: "hosp-5",
    name: "IPGMER & SSKM Research Hospital",
    city: "Kolkata",
    state: "West Bengal",
    tier: "Government Eastern India Apex Medical School",
    bedsCount: 1950,
    telemedicineActive: false,
    assignedDepartmentNames: ["Cardiology", "Neurology", "Orthopedics"]
  }
];

export default function App() {
  // Authentication states
  const [role, setRole] = useState<"guest" | "patient" | "doctor" | "admin">("guest");
  const [currentUserId, setCurrentUserId] = useState<string>("");
  const [language, setLanguage] = useState<"en" | "hi" | "mr">("en");
  const [activeTab, setActiveTab] = useState<string>("overview"); // overview, booking, queue, analytics, doctors, patients, admin

  // Multi-hospital deployment states
  const [hospitals, setHospitals] = useState<HospitalDetails[]>(defaultHospitals);
  const [activeHospitalId, setActiveHospitalId] = useState<string>("hosp-1");
  const activeHospital = hospitals.find(h => h.id === activeHospitalId) || hospitals[0];

  // Translation helper function
  const t = (key: keyof typeof translations["en"]): string => {
    return translations[language][key] || translations["en"][key] || key;
  };

  // Check tab permissions based on role
  const isTabAllowed = (tab: string, userRole: typeof role): boolean => {
    if (userRole === "admin") return true;
    if (userRole === "doctor") {
      return ["overview", "queue", "doctors", "patients"].includes(tab);
    }
    if (userRole === "patient") {
      return ["overview", "booking", "queue"].includes(tab);
    }
    return false;
  };

  // Redirect if current activeTab is not allowed for the selected role
  useEffect(() => {
    if (role !== "guest" && !isTabAllowed(activeTab, role)) {
      setActiveTab("overview");
    }
  }, [role, activeTab]);

  // Core stateful database (allows interactive booking and system edits)
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    // Distribute pre-seeded doctors across default Indian hospitals
    return mockDoctors.map((doc, idx) => {
      let hospId = "hosp-1";
      if (idx === 1) hospId = "hosp-3"; // NIMHANS (Neurology Specialist)
      else if (idx === 2 || idx === 3) hospId = "hosp-2"; // KEM Mumbai (Pediatrics/Orthopedics)
      else if (idx === 4) hospId = "hosp-4"; // Apollo Chennai (Dermatology Specialist)
      else if (idx === 5) hospId = "hosp-5"; // IPGMER Kolkata (Ayush Wellness Specialist)
      return { ...doc, hospitalId: hospId };
    });
  });

  const [patients, setPatients] = useState<Patient[]>(mockPatients);

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    return mockAppointments.map((apt, idx) => {
      // align the appointment hospital ID with its designated doctor
      let hospId = "hosp-1";
      if (apt.doctorId === "DOC202") hospId = "hosp-3";
      else if (apt.doctorId === "DOC303" || apt.doctorId === "DOC404") hospId = "hosp-2";
      else if (apt.doctorId === "DOC505") hospId = "hosp-4";
      else if (apt.doctorId === "DOC606") hospId = "hosp-5";

      return {
        ...apt,
        queuePosition: idx + 1,
        triageStep: idx === 0 ? "Check-In" : idx === 1 ? "Nurse Triage" : idx === 2 ? "Clinical Review" : "Prescription Link",
        lastNotifiedPosition: idx + 1,
        lastNotifiedStep: idx === 0 ? "Check-In" : idx === 1 ? "Nurse Triage" : idx === 2 ? "Clinical Review" : "Prescription Link",
        hospitalId: hospId
      };
    });
  });

  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>(initialSystemMetrics);

  // App UI & Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterDepartment, setFilterDepartment] = useState<string>("All");
  const [showAllHospitalsData, setShowAllHospitalsData] = useState<boolean>(false);

  // Booking form states
  const [bookingPatientName, setBookingPatientName] = useState("");
  const [bookingDocId, setBookingDocId] = useState("");
  const [bookingDate, setBookingDate] = useState("2026-06-08");
  const [bookingTime, setBookingTime] = useState("12:00");
  const [bookingDept, setBookingDept] = useState("Cardiology");
  const [bookingReason, setBookingReason] = useState("");
  const [bookingPriority, setBookingPriority] = useState<"Routine" | "Urgent" | "Emergency">("Routine");
  const [bookingType, setBookingType] = useState<"In-Person" | "Telemedicine">("In-Person");
  const [bookingSuccessMessage, setBookingSuccessMessage] = useState("");

  // AI Queue Predictor console state
  const [predictDept, setPredictDept] = useState("Cardiology");
  const [predictQueueLen, setPredictQueueLen] = useState(8);
  const [predictAvgWait, setPredictAvgWait] = useState(15);
  const [predictActiveDocs, setPredictActiveDocs] = useState(3);
  const [predictLoading, setPredictLoading] = useState(false);
  const [livePrediction, setLivePrediction] = useState<any>({
    estimatedWaitTimeMinutes: 40,
    congestionLevel: "Moderate",
    bottleneckFactor: "Routine pre-op checkups and digital diagnostics reporting lag.",
    optimizationAction: "Siphon low-priority patient charts to telemedicine digital queues.",
    predictiveTrafficCurve: [5, 8, 10, 6]
  });

  // Notification center alerts log
  const [notifications, setNotifications] = useState<string[]>([
    "💡 Tip: Yoga wellness counters are open in Block C with Dr. Venkat Raman.",
    "📢 System: Severe rain advisory in Delhi. Patients are advised to use high-fidelity Telemedicine portals.",
    "🛡️ security: HIPAA framework verification status - 100% compliant."
  ]);
  const [newNotificationText, setNewNotificationText] = useState("");

  // Patient detail preview state
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(mockPatients[0]);

  // Digital ID Card Toggles
  const [showMyDigitalIdBadge, setShowMyDigitalIdBadge] = useState<boolean>(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState<boolean>(false);
  const [activeDoctorBadgeId, setActiveDoctorBadgeId] = useState<string | null>(null);
  const [showPatientBadgeMode, setShowPatientBadgeMode] = useState<boolean>(false);

  // Real-time Queue & Triage Simulator States
  const [isQueueSimulating, setIsQueueSimulating] = useState<boolean>(true);
  const [simSpeedSeconds, setSimSpeedSeconds] = useState<number>(30);
  const [toasts, setToasts] = useState<{ id: string; title: string; message: string; type: string }[]>([]);

  const addToast = (title: string, message: string, type: string = "info") => {
    const id = "toast-" + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 6000);
  };

  const advancePositionManual = (aptId: string) => {
    setAppointments(prevAppts => {
      let changed = false;
      const updated = prevAppts.map(apt => {
        if (apt.id !== aptId) return apt;
        if (!apt.queuePosition || apt.queuePosition <= 1) {
          addToast("⚠️ Queue Limit reached", `${apt.patientName} is already #1 in the queue or has completed their triage sequence.`, "info");
          return apt;
        }
        
        const nextPos = apt.queuePosition - 1;
        // Fetch matching Gemini AI prediction mins or fallback logically
        const minutesLeft = livePrediction && livePrediction.department === apt.department
          ? Math.max(3, Math.round(livePrediction.estimatedWaitTimeMinutes * (nextPos / (livePrediction.queueLength || 5))))
          : Math.max(3, nextPos * 6);
          
        const title = "🎫 Queue Position Advanced";
        const message = `Patient ${apt.patientName} advanced in queue line! Now at Position #${nextPos}. AI Prediction: ${minutesLeft} mins wait remaining.`;
        
        const isInvolved = apt.patientId === currentUserId;
        const label = isInvolved ? "⭐ My Active Slot" : "📱 SMS Sent";
        
        setNotifications(prev => [
          `📱 Alert [${label}]: ${message}`, 
          ...prev
        ]);
        
        addToast(title, message, "progress");
        changed = true;
        
        return {
          ...apt,
          queuePosition: nextPos
        };
      });
      return changed ? updated : prevAppts;
    });
  };

  const advanceStepManual = (aptId: string) => {
    setAppointments(prevAppts => {
      let changed = false;
      const updated = prevAppts.map(apt => {
        if (apt.id !== aptId) return apt;
        
        const steps: ("Check-In" | "Nurse Triage" | "Clinical Review" | "Prescription Link" | "Completed")[] = 
          ["Check-In", "Nurse Triage", "Clinical Review", "Prescription Link", "Completed"];
          
        const nextStep = apt.triageStep ?? "Check-In";
        const currentStepIdx = steps.indexOf(nextStep);
        
        if (currentStepIdx >= steps.length - 1) {
          addToast("ℹ️ Fully Completed", `${apt.patientName} is already dispatched.`, "info");
          return apt;
        }
        
        const newStep = steps[currentStepIdx + 1];
        // Fetch matching Gemini AI prediction mins or fallback logically
        const minutesLeft = newStep === "Completed" ? 0 : (livePrediction && livePrediction.department === apt.department 
          ? Math.max(2, Math.round(livePrediction.estimatedWaitTimeMinutes / (currentStepIdx + 2)))
          : Math.max(3, (apt.queuePosition ?? 1) * 5));
          
        const title = "🔄 Clinical Triage Advanced";
        const message = newStep === "Completed"
          ? `Patient ${apt.patientName} has successfully completed their medical review. Prescription link dispatched via SMS.`
          : `Patient ${apt.patientName} transitioned to stage [${newStep}]. AI estimated wait setup: ${minutesLeft} mins.`;
          
        const isInvolved = apt.patientId === currentUserId;
        const label = isInvolved ? "⭐ My Active Slot" : "📱 SMS Sent";
        
        setNotifications(prev => [
          `📱 Alert [${label}]: ${message}`, 
          ...prev
        ]);
        
        addToast(title, message, "progress");
        changed = true;
        
        return {
          ...apt,
          triageStep: newStep,
          queuePosition: newStep === "Completed" ? undefined : apt.queuePosition,
          status: newStep === "Completed" ? "Completed" as const : apt.status
        };
      });
      return changed ? updated : prevAppts;
    });
  };

  // Automated simulation background ticker
  useEffect(() => {
    if (!isQueueSimulating) return;
    
    const interval = setInterval(() => {
      setAppointments(prevAppts => {
        const activeAppts = prevAppts.filter(a => (a.status === "Confirmed" || a.status === "Pending") && a.queuePosition !== undefined);
        if (activeAppts.length === 0) return prevAppts;
        
        // Pick ONE random patient slot to progress to simulate real clinic pacing
        const randomTarget = activeAppts[Math.floor(Math.random() * activeAppts.length)];
        
        let changed = false;
        const updated = prevAppts.map(apt => {
          if (apt.id !== randomTarget.id) return apt;
          
          const steps: ("Check-In" | "Nurse Triage" | "Clinical Review" | "Prescription Link" | "Completed")[] = 
            ["Check-In", "Nurse Triage", "Clinical Review", "Prescription Link", "Completed"];
            
          const currentStepIdx = steps.indexOf(apt.triageStep ?? "Check-In");
          
          const roll = Math.random();
          let updatedApt = { ...apt };
          
          let stepChanged = false;
          let posChanged = false;
          
          if (roll < 0.45 && currentStepIdx < steps.length - 1) {
            const nextStep = steps[currentStepIdx + 1];
            updatedApt.triageStep = nextStep;
            if (nextStep === "Completed") {
              updatedApt.status = "Completed";
              updatedApt.queuePosition = undefined;
            }
            stepChanged = true;
          } else if (apt.queuePosition && apt.queuePosition > 1) {
            updatedApt.queuePosition = apt.queuePosition - 1;
            posChanged = true;
          } else {
            // Fallback
            if (currentStepIdx < steps.length - 1) {
              const nextStep = steps[currentStepIdx + 1];
              updatedApt.triageStep = nextStep;
              if (nextStep === "Completed") {
                updatedApt.status = "Completed";
                updatedApt.queuePosition = undefined;
              }
              stepChanged = true;
            }
          }
          
          if (stepChanged || posChanged) {
            const minutesLeft = updatedApt.triageStep === "Completed" ? 0 : (livePrediction && livePrediction.department === updatedApt.department
              ? Math.max(3, Math.round(livePrediction.estimatedWaitTimeMinutes * ((updatedApt.queuePosition ?? 1) / (livePrediction.queueLength || 5))))
              : Math.max(3, (updatedApt.queuePosition ?? 1) * 7));
              
            let title = "🤖 AI Triage Automated Update";
            let message = "";
            
            if (stepChanged) {
              title = "🔄 Triage Stage Advanced";
              message = `Patient ${updatedApt.patientName} shifted to ${updatedApt.triageStep}. AI estimated remaining wait: ${minutesLeft} mins.`;
            } else {
              title = "🎫 Queue Position Shuffled";
              message = `Patient ${updatedApt.patientName} moved from spot #${apt.queuePosition} to #${updatedApt.queuePosition}. AI estimated wait: ${minutesLeft} mins.`;
            }
            
            const isInvolved = updatedApt.patientId === currentUserId;
            const label = isInvolved ? "⭐ My Active Slot" : "📱 SMS Sent";
            
            setNotifications(prev => [
              `📱 Alert [${label}]: ${message}`, 
              ...prev
            ]);
            
            addToast(title, message, "progress");
            changed = true;
          }
          
          return updatedApt;
        });
        
        return changed ? updated : prevAppts;
      });
    }, simSpeedSeconds * 1000);
    
    return () => clearInterval(interval);
  }, [isQueueSimulating, simSpeedSeconds, livePrediction, currentUserId]);

  // Handle logging in
  const handleLogin = (selectedRole: "patient" | "doctor" | "admin", userId: string) => {
    setRole(selectedRole);
    setCurrentUserId(userId);
    setBookingSuccessMessage("");
    
    // Auto-fill booking patient name if patient logs in
    if (selectedRole === "patient") {
      const patObj = patients.find(p => p.id === userId);
      if (patObj) {
        setBookingPatientName(patObj.name);
      }
    }
    
    // Redirect to proper main viewing deck
    setActiveTab("overview");
  };

  // Log out reset
  const handleLogout = () => {
    setRole("guest");
    setCurrentUserId("");
  };

  // Doctor Onboarding / Hiring Form states
  const [hireName, setHireName] = useState("");
  const [hireDept, setHireDept] = useState("Cardiology");
  const [hireSpecialty, setHireSpecialty] = useState("Cardiologist");
  const [hireExp, setHireExp] = useState("5");
  const [hireTelemedicine, setHireTelemedicine] = useState(true);
  const [hireAvailability, setHireAvailability] = useState("Mon-Fri 09:00 - 17:00");
  const [hireAvatar, setHireAvatar] = useState("");

  // Restore original seed databases
  const handleRestoreDatabase = () => {
    setDoctors(mockDoctors);
    setPatients(mockPatients);
    setAppointments(mockAppointments);
    setSystemMetrics(initialSystemMetrics);
    setSelectedPatient(mockPatients[0]);
    setNotifications(prev => [
      `🔄 DATABASE RESTORED: Seeded original 6 specialists, 5 patient files, and pending consultation queues successfully.`,
      ...prev
    ]);
  };

  // Deep Permanent Reset - Clear all history, state, registries and localstorage
  const handleFullDeepClearHistory = () => {
    if (confirm("⚠️ CRITICAL ALERT: You are about to PERMANENTLY clear all clinical records, patient profiles, diagnostic charts, SMS notifications, and active sessions! All local browser memory will be destroyed. This action is recursive and irreversible.\n\nDo you want to proceed?")) {
      // 1. Wipe React States
      setDoctors([]);
      setPatients([]);
      setAppointments([]);
      setNotifications([]);
      setSystemMetrics({
        totalPatients: 0,
        todayAppointmentsCount: 0,
        doctorsAvailableCount: 0,
        currentQueueCount: 0,
        averageWaitingTimeMinutes: 0,
        departments: [
          { name: "Cardiology", patients: 0, occupancyRate: 0, revenue: 0 },
          { name: "Neurology", patients: 0, occupancyRate: 0, revenue: 0 },
          { name: "Ayush & Wellness", patients: 0, occupancyRate: 0, revenue: 0 },
          { name: "Dermatology", patients: 0, occupancyRate: 0, revenue: 0 },
          { name: "Pediatrics", patients: 0, occupancyRate: 0, revenue: 0 }
        ]
      });
      setSelectedPatient(null);
      setToasts([]);

      // 2. Wipe LocalStorage completely
      localStorage.clear();

      // 3. Add alert to notification logs stating reset was actioned
      setNotifications([
        `🚨 SYSTEM WIPE ACTION: All patient histories, clinician rosters, local cache vitals, SMS alert logs, and system telemetry was cleared permanently at ${new Date().toISOString()}`
      ]);

      // 4. Highlight with a nice toast
      addToast("🔥 Permanent Wipe Completed", "Completed clean state restore. All local files and cache have been cleared.", "alert");
      alert("💥 System successfully wiped! All clinical indices and browser database registers are permanently empty.");
    }
  };

  // Export appointments database to CSV format (HIPAA Compliant)
  const handleExportAppointmentsCSV = () => {
    const headers = [
      "Appointment ID",
      "Patient ID",
      "Patient Name",
      "Doctor ID",
      "Doctor Name",
      "Specialty Department",
      "Reason for Appointment",
      "Priority",
      "Visit Type",
      "Status",
      "Queue Seat",
      "Triage Step Status"
    ];

    const rows = appointments.map(apt => [
      apt.id || "N/A",
      apt.patientId || "N/A",
      apt.patientName || "N/A",
      apt.doctorId || "N/A",
      apt.doctorName || "N/A",
      apt.department || "N/A",
      apt.reason || "N/A",
      apt.priority || "N/A",
      apt.type || "N/A",
      apt.status || "N/A",
      apt.queuePosition !== undefined ? `#${apt.queuePosition}` : "N/A",
      apt.triageStep || "N/A"
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => 
        row.map(val => {
          const text = String(val ?? "").replace(/"/g, '""');
          return text.includes(",") || text.includes("\n") || text.includes('"') ? `"${text}"` : text;
        }).join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Swastha_Patient_Appointments_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setNotifications(prev => [
      `📥 EXPORT: Downloaded patient appointment registry CSV (${appointments.length} entries).`,
      ...prev
    ]);
    addToast("📥 CSV Export Completed", `Patient appointments database successfully exported to local CSV folder.`, "success");
  };

  // Export department performance telemetry to CSV format
  const handleExportDepartmentPerformanceCSV = () => {
    const headers = [
      "Department Name",
      "Registered Patients Profile Count",
      "Occupancy Rate %",
      "Aggregated Revenue INR",
      "Dedicated Scheduled Appointments",
      "Awaiting in Triage Queue"
    ];

    const depts = systemMetrics?.departments || [
      { name: "Cardiology", patients: 1120, occupancyRate: 78, revenue: 842000 },
      { name: "Neurology", patients: 680, occupancyRate: 92, revenue: 624000 },
      { name: "Ayush & Wellness", patients: 1450, occupancyRate: 85, revenue: 512000 },
      { name: "Dermatology", patients: 540, occupancyRate: 48, revenue: 238000 },
      { name: "Pediatrics", patients: 1130, occupancyRate: 72, revenue: 243000 }
    ];

    const rows = depts.map(dept => {
      const apts = appointments.filter(a => a.department.toLowerCase() === dept.name.toLowerCase() || a.department === dept.name);
      const queueCount = appointments.filter(a => (a.department.toLowerCase() === dept.name.toLowerCase() || a.department === dept.name) && (a.status === "Confirmed" || a.status === "Pending") && a.queuePosition !== undefined).length;
      return [
        dept.name,
        dept.patients,
        `${dept.occupancyRate}%`,
        `₹${dept.revenue.toLocaleString()}`,
        apts.length,
        queueCount
      ];
    });

    const csvContent = [
      headers.join(","),
      ...rows.map(row => 
        row.map(val => {
          const text = String(val ?? "").replace(/"/g, '""');
          return text.includes(",") || text.includes("\n") || text.includes('"') ? `"${text}"` : text;
        }).join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Swastha_Department_Performance_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setNotifications(prev => [
      `📥 EXPORT: Downloaded department clinical performance telemetry CSV (${depts.length} departments tracked).`,
      ...prev
    ]);
    addToast("📥 Metrics Export Completed", `Department performance metrics successfully compiled into CSV.`, "success");
  };

  // Onboard / Hire Doctor in real clinical registry
  const handleHireDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hireName.trim()) {
      alert("Please specify a valid physician name.");
      return;
    }

    const nextId = "DOC" + (100 + doctors.length + 1);
    const expNum = parseInt(hireExp, 10) || 5;
    const specialtyText = hireSpecialty.trim() || `${hireDept} Consultant`;

    const newDoc: Doctor = {
      id: nextId,
      name: hireName.trim(),
      specialty: specialtyText,
      avatar: hireAvatar.trim() || `https://images.unsplash.com/photo-${[
        "1537368910025-700350fe46c7",
        "1559839734-2b71ea197ec2",
        "1622253692010-333f2da6031d",
        "1594824813573-246434de83fb"
      ][Math.floor(Math.random() * 4)]}?auto=format&fit=crop&q=80&w=150`,
      availability: [hireAvailability.trim() || "Mon-Fri 09:00 - 17:00"],
      rating: 5.0,
      experienceYears: expNum,
      patientsCount: 0,
      telemedicineActive: hireTelemedicine,
      department: hireDept,
      status: "Available"
    };

    setDoctors(prev => [newDoc, ...prev]);
    setNotifications(prev => [
      `👨‍⚕️ Clinic Onboarding: Dr. ${newDoc.name} hired under ${newDoc.department} department as ${newDoc.specialty}.`,
      ...prev
    ]);

    // Reset fields
    setHireName("");
    setHireSpecialty("");
    setHireExp("5");
    setHireAvailability("Mon-Fri 09:00 - 17:00");
    setHireAvatar("");

    alert(`Onboarding completed! Dr. ${newDoc.name} successfully certified under department: ${newDoc.department}. ID: ${newDoc.id}`);
  };

  // Run initial AI prediction request on mount to warm server
  useEffect(() => {
    fetchAIPrediction();
  }, [predictDept]);

  // Direct fetch from backend Gemini predictive router
  const fetchAIPrediction = async () => {
    setPredictLoading(true);
    try {
      const response = await fetch("/api/predict-queue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          department: predictDept,
          queueLength: predictQueueLen,
          averageWait: predictAvgWait,
          activeDoctors: predictActiveDocs,
          timeOfDay: "11:30 AM"
        })
      });
      const data = await response.json();
      setLivePrediction(data);
    } catch (err) {
      console.error("AI Queue analytics predictive fetch error:", err);
    } finally {
      setPredictLoading(false);
    }
  };

  // Book an appointment logic
  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingPatientName || !bookingDocId) {
      alert("Please fill in the Patient Name and select an Expert Physician.");
      return;
    }

    const selectedDoc = doctors.find(d => d.id === bookingDocId);
    
    const nextQueuePos = appointments.filter(a => (a.status === "Confirmed" || a.status === "Pending") && a.queuePosition !== undefined).length + 1;

    const newApt: Appointment = {
      id: "APT" + (appointments.length + 1) + "X",
      patientId: role === "patient" ? currentUserId : "GUEST" + Math.floor(100 + Math.random() * 900),
      patientName: bookingPatientName,
      patientAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
      doctorId: bookingDocId,
      doctorName: selectedDoc ? selectedDoc.name : "Dr. On-Duty Specialist",
      date: bookingDate,
      time: bookingTime,
      durationMinutes: 30,
      department: bookingDept,
      reason: bookingReason || "Routine checkup and physical evaluation",
      status: "Confirmed",
      priority: bookingPriority,
      type: bookingType,
      queuePosition: nextQueuePos,
      triageStep: "Check-In",
      lastNotifiedPosition: nextQueuePos,
      lastNotifiedStep: "Check-In",
      hospitalId: activeHospitalId
    };

    // Add to appointments array
    setAppointments([newApt, ...appointments]);

    // Update real-time system metrics indicators
    setSystemMetrics(prev => ({
      ...prev,
      todayAppointmentsCount: prev.todayAppointmentsCount + (bookingDate === "2026-06-08" ? 1 : 0),
      currentQueueCount: prev.currentQueueCount + 1
    }));

    // Trigger elegant dynamic text reminders
    const smsLog = `📱 SMS sent and delivered to ${bookingPatientName}: "Your appointment with ${newApt.doctorName} at ${activeHospital.name} is confirmed for ${bookingDate} at ${bookingTime}. Please present this digital token at the local Swastha desk."`;
    const emailLog = `📧 Automated Diagnostic email triggered and piped to ${activeHospital.city} database server.`;
    
    setNotifications(prev => [smsLog, emailLog, ...prev]);

    setBookingSuccessMessage(`🎉 Appointment successfully verified and booked with ${newApt.doctorName}!`);
    
    // Clear inputs
    setBookingReason("");
    // Navigate automatically to lists
    setTimeout(() => {
      setActiveTab("overview");
    }, 1800);
  };

  // Quick Action: Update Doctor clinical status
  const toggleDoctorStatus = (docId: string, newStatus: Doctor["status"]) => {
    setDoctors(prev => prev.map(d => d.id === docId ? { ...d, status: newStatus } : d));
    setNotifications(prev => [`🩺 Status alert: ${doctors.find(d => d.id === docId)?.name} is now ${newStatus}.`, ...prev]);
  };

  // Filter logic for dashboard records overview
  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          apt.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          apt.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = filterDepartment === "All" || apt.department === filterDepartment;
    const matchesHospital = showAllHospitalsData || !apt.hospitalId || apt.hospitalId === activeHospitalId;
    return matchesSearch && matchesDept && matchesHospital;
  });

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = filterDepartment === "All" || doc.department === filterDepartment;
    const matchesHospital = showAllHospitalsData || !doc.hospitalId || doc.hospitalId === activeHospitalId;
    return matchesSearch && matchesDept && matchesHospital;
  });

  // Calculate high-fidelity details depending on Role Swapping
  const myAppointments = role === "patient" 
    ? appointments.filter(apt => apt.patientId === currentUserId)
    : role === "doctor"
    ? appointments.filter(apt => apt.doctorId === currentUserId)
    : appointments.filter(apt => showAllHospitalsData || !apt.hospitalId || apt.hospitalId === activeHospitalId); // Admin / Guest sees the local filter or all All-India records

  // Dynamic Multi-hospital deployment statistics
  const localAppointments = appointments.filter(apt => showAllHospitalsData || !apt.hospitalId || apt.hospitalId === activeHospitalId);
  const localDoctors = doctors.filter(doc => showAllHospitalsData || !doc.hospitalId || doc.hospitalId === activeHospitalId);

  const dynamicTotalPatientsCount = showAllHospitalsData
    ? patients.length * 15
    : (activeHospital?.bedsCount ? Math.floor(activeHospital.bedsCount * 0.78) : patients.length * 2);

  const dynamicTodayAppointmentsCount = localAppointments.filter(a => a.status === "Confirmed" || a.status === "Pending").length;
  const dynamicDoctorsOnDuty = localDoctors.filter(d => d.status !== "Off Duty").length;
  const dynamicDoctorsAvailable = localDoctors.filter(d => d.status === "Available" || d.status === "On Call").length;
  const dynamicQueueCount = localAppointments.filter(a => a.status === "Pending" || a.status === "Confirmed").length;
  const dynamicAvgWaitMinutes = Math.max(12, Math.min(90, dynamicQueueCount * 7 + (activeHospitalId === "hosp-1" ? 14 : 4)));

  // Render Guest Login frame if not authenticated
  if (role === "guest") {
    return (
      <LoginPage 
        onLogin={handleLogin} 
        onRegisterPatient={(newPatient) => {
          setPatients(prev => [newPatient, ...prev]);
          setNotifications(prev => [
            `🎉 New Patient Registered: ${newPatient.name} [ID: ${newPatient.id.toUpperCase()}]`,
            ...prev
          ]);
        }}
        language={language} 
        setLanguage={setLanguage} 
        doctors={doctors}
        patients={patients}
      />
    );
  }

  // Get current session actor details with robust safeguards for empty/custom setups
  const currentPatientActor = patients.find(p => p.id === currentUserId) || patients.find(p => p.id === "PAT202") || patients[0];
  const currentDoctorActor = doctors.find(d => d.id === currentUserId) || doctors.find(d => d.id === "DOC101") || doctors[0];

  const getActiveUserCardDetails = () => {
    if (role === "admin") {
      return {
        id: "ADM001",
        name: "Director Dr. K. Nair",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
        role: "admin" as const,
        subtitle: "Director General of Medicine",
        email: "director.general@apexcare.in",
        phone: "+91 99990 01100"
      };
    } else if (role === "doctor") {
      return {
        id: currentDoctorActor.id,
        name: currentDoctorActor.name,
        avatar: currentDoctorActor.avatar,
        role: "doctor" as const,
        subtitle: currentDoctorActor.specialty,
        email: `${currentDoctorActor.name.toLowerCase().replace(/\s+/g, "").replace(".", "")}@swastha.in`,
        phone: "+91 98800 88220"
      };
    } else {
      return {
        id: currentPatientActor.id,
        name: currentPatientActor.name,
        avatar: currentPatientActor.avatar,
        role: "patient" as const,
        subtitle: "Primary Care Patient",
        bloodGroup: currentPatientActor.bloodGroup,
        phone: currentPatientActor.phone,
        email: currentPatientActor.email
      };
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? "bg-[#020617] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* Editorial Decorative Abstract Glow Shapes (Hidden in Light theme for clean high-contrast medical look) */}
      {isDarkMode && (
        <>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[130px] pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
        </>
      )}

      {/* Main Structural Frame Layout */}
      <div className="flex flex-col lg:flex-row min-h-screen relative z-10">
        
        {/* SIDE NAV PORTAL BAR */}
        <nav className={`w-full lg:w-64 border-b lg:border-b-0 lg:border-r transition-colors flex flex-col p-5 select-none ${
          isDarkMode ? "bg-slate-950/80 border-slate-800/80 backdrop-blur-md" : "bg-white border-slate-200"
        }`}>
          {/* Indian Hospital Logo with Badge */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-400 via-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
              <Hospital className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight">Swastha Bharat</h1>
              <p className="text-[10px] font-mono tracking-wider text-teal-400 font-semibold uppercase">INTEGRATIVE HOSPITALS</p>
            </div>
          </div>

          {/* Multi-hospital Deployment Switcher */}
          <div className={`p-3 rounded-2xl border mb-6 ${
            isDarkMode ? "bg-slate-950 border-slate-800/80" : "bg-slate-100 border-slate-200"
          }`}>
            <label className="text-[9px] font-bold tracking-widest text-teal-400 uppercase block mb-1.5 opacity-80 font-mono">
              🏥 Active Indian Site
            </label>
            <div className="relative">
              <select
                value={activeHospitalId}
                onChange={(e) => {
                  const selectedId = e.target.value;
                  setActiveHospitalId(selectedId);
                  const hosp = hospitals.find(h => h.id === selectedId);
                  if (hosp) {
                    addToast("🏥 Site Switched", `Connected to ${hosp.name} (${hosp.city}, ${hosp.state})`, "success");
                  }
                }}
                className={`w-full py-1.5 pl-2.5 pr-7 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 focus:ring-teal-500/40 appearance-none border cursor-pointer ${
                  isDarkMode ? "bg-slate-900 border-white/5 text-white" : "bg-white border-slate-200 text-slate-800"
                }`}
              >
                {hospitals.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.city} • {h.name.split(" ")[0]}
                  </option>
                ))}
              </select>
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[8px]">
                ▼
              </div>
            </div>
            <div className="mt-2 pt-2 border-t border-white/5 flex flex-col gap-1 text-[9px] text-slate-400 font-mono">
              <div className="flex justify-between">
                <span>Tier:</span>
                <span className="text-teal-400 font-bold">{activeHospital?.tier.split(" ").slice(0, 2).join(" ")}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Beds:</span>
                <span className="text-teal-400 font-bold">{activeHospital?.bedsCount}</span>
              </div>
            </div>
            {/* Nationwide Toggle */}
            <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                id="showAllHospitalsData"
                checked={showAllHospitalsData}
                onChange={(e) => {
                  setShowAllHospitalsData(e.target.checked);
                  addToast(
                    e.target.checked ? "🇮🇳 All Hospitals View" : "🏥 Local Hospital View",
                    e.target.checked 
                      ? "Now showing consolidated statistics and doctor rosters from all registered hospitals across India." 
                      : `Filtering view to show only clinical metrics and specialists matching ${activeHospital?.name}.`,
                    "info"
                  );
                }}
                className="w-3 h-3 text-teal-500 rounded border-slate-700 bg-slate-900 focus:ring-opacity-40 focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="showAllHospitalsData" className="text-[9px] font-bold font-mono text-slate-400 select-none cursor-pointer hover:text-white transition-all uppercase tracking-wider">
                Consolidated (All India)
              </label>
            </div>
          </div>

          {/* Quick Active Bio Role Bar */}
          <div className={`p-3 rounded-2xl border mb-6 flex items-center gap-2.5 ${
            isDarkMode ? "bg-white/5 border-white/5" : "bg-slate-100 border-slate-200"
          }`}>
            <div className="relative">
              <img
                src={role === "patient" ? currentPatientActor?.avatar : role === "doctor" ? currentDoctorActor?.avatar : "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"}
                alt="Active Actor Avatar"
                className="w-10 h-10 rounded-xl object-cover border border-slate-700/50"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900"></span>
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-ellipsis overflow-hidden whitespace-nowrap">
                {role === "patient" ? currentPatientActor?.name : role === "doctor" ? currentDoctorActor?.name : "Director Deck"}
              </p>
              <span className="text-[9px] font-semibold text-teal-400 capitalize bg-teal-400/10 px-1.5 py-0.5 rounded border border-teal-500/20 uppercase tracking-wide">
                {role} Console
              </span>
            </div>
          </div>

          {/* Menu Sections */}
          <div className="space-y-1 flex-1">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 px-3 mb-2">{t("mainPortals")}</p>
            
            {isTabAllowed("overview", role) && (
              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-3 transition-all hover:cursor-pointer ${
                  activeTab === "overview"
                    ? "bg-gradient-to-r from-teal-500/15 to-blue-500/15 text-teal-300 border-l-4 border-teal-400 font-semibold shadow-inner"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Activity className="w-4 h-4 text-teal-400" />
                <span>{t("dashboardCore")}</span>
                {appointments.filter(a => a.status === "Pending").length > 0 && (
                  <span className="ml-auto bg-amber-500/20 text-amber-300 px-1.5 py-0.5 text-[9px] rounded font-bold border border-amber-500/25 animate-pulse">
                    {appointments.filter(a => a.status === "Pending").length}
                  </span>
                )}
              </button>
            )}

            {isTabAllowed("booking", role) && (
              <button
                onClick={() => setActiveTab("booking")}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-3 transition-all hover:cursor-pointer ${
                  activeTab === "booking"
                    ? "bg-gradient-to-r from-teal-500/15 to-blue-500/15 text-teal-300 border-l-4 border-teal-400 font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Calendar className="w-4 h-4 text-blue-400" />
                <span>{t("smartBooking")}</span>
              </button>
            )}

            {isTabAllowed("queue", role) && (
              <button
                onClick={() => setActiveTab("queue")}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-3 transition-all hover:cursor-pointer ${
                  activeTab === "queue"
                    ? "bg-gradient-to-r from-teal-500/15 to-blue-500/15 text-teal-300 border-l-4 border-teal-400 font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Clock className="w-4 h-4 text-purple-400" />
                <span>{t("queueForecast")}</span>
                <span className="ml-auto bg-teal-500/15 text-teal-300 px-1.5 py-0.5 text-[9px] font-mono rounded">LIVE</span>
              </button>
            )}

            {isTabAllowed("analytics", role) && (
              <button
                onClick={() => setActiveTab("analytics")}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-3 transition-all hover:cursor-pointer ${
                  activeTab === "analytics"
                    ? "bg-gradient-to-r from-teal-500/15 to-blue-500/15 text-teal-300 border-l-4 border-teal-400 font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <TrendingUp className="w-4 h-4 text-pink-400" />
                <span>{t("telemetryAnalytics")}</span>
              </button>
            )}

            {(isTabAllowed("doctors", role) || isTabAllowed("patients", role)) && (
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 px-3 pt-6 mb-2">{t("hospitalRoster")}</p>
            )}

            {isTabAllowed("doctors", role) && (
              <button
                onClick={() => setActiveTab("doctors")}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-3 transition-all hover:cursor-pointer ${
                  activeTab === "doctors"
                    ? "bg-gradient-to-r from-teal-500/15 to-blue-500/15 text-teal-300 border-l-4 border-teal-400 font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Stethoscope className="w-4 h-4 text-teal-300" />
                <span>{t("cliniciansList")}</span>
              </button>
            )}

            {isTabAllowed("patients", role) && (
              <button
                onClick={() => setActiveTab("patients")}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-3 transition-all hover:cursor-pointer ${
                  activeTab === "patients"
                    ? "bg-gradient-to-r from-teal-500/15 to-blue-500/15 text-teal-300 border-l-4 border-teal-400 font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Users className="w-4 h-4 text-amber-300" />
                <span>{t("patientsDirectory")}</span>
              </button>
            )}

            {role === "admin" && isTabAllowed("admin", role) && (
              <>
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 px-3 pt-6 mb-2">{t("directorConsole")}</p>
                <button
                  onClick={() => setActiveTab("builder")}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all hover:cursor-pointer mb-1 ${
                    activeTab === "builder"
                      ? "bg-gradient-to-r from-teal-500/15 to-blue-500/15 text-teal-300 border-l-4 border-teal-400 font-semibold"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Database className="w-4 h-4 text-emerald-400" />
                  <span>Clinic Setup Builder</span>
                </button>
                <button
                  onClick={() => setActiveTab("admin")}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-3 transition-all hover:cursor-pointer ${
                    activeTab === "admin"
                      ? "bg-gradient-to-r from-teal-500/15 to-blue-500/15 text-teal-300 border-l-4 border-teal-400 font-semibold"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Sliders className="w-4 h-4 text-purple-400 animate-spin" />
                  <span>{t("adminControl")}</span>
                </button>
              </>
            )}
          </div>

          {/* My Swastha Digital Card Modal toggle */}
          <div className="pt-4 mt-auto border-t border-white/5">
            <button
              onClick={() => setShowMyDigitalIdBadge(true)}
              className="w-full text-left px-3.5 py-2.5 bg-gradient-to-r from-teal-500/10 to-blue-500/10 hover:from-teal-500/20 hover:to-blue-500/20 border border-teal-500/20 rounded-xl text-xs font-semibold text-teal-300 flex items-center gap-3 transition-all hover:cursor-pointer mb-2"
            >
              <Award className="w-4 h-4 text-teal-400" />
              <span>💳 Show Digital ID Card</span>
            </button>

            {/* Sign Out Trigger */}
            <button
              onClick={handleLogout}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-500/5 flex items-center gap-3 transition-colors hover:cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t("logout")}</span>
            </button>
          </div>
        </nav>

        {/* WORKSPACE CONTENT LOBBY */}
        <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
          
          {/* TOP GLOBAL UTILITY HEADER */}
          <header className={`p-4 lg:px-8 border-b transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            isDarkMode ? "bg-slate-950/40 border-slate-800/80 backdrop-blur-md" : "bg-white border-slate-200"
          }`}>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-teal-500/10 text-teal-400 rounded-xl border border-teal-500/20 flex items-center justify-center">
                <Heart className="w-5 h-5 text-teal-400 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Apex Swastha Integrative Health</span>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold uppercase">ISO:9001 AI SECURE</span>
                </div>
                <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 leading-tight">
                  {role === "patient" ? (language === "hi" ? "मरीज कल्याण विंग" : language === "mr" ? "रुग्ण कल्याण विभाग" : "Patient Wellness Suite") : 
                   role === "doctor" ? (language === "hi" ? "नैदानिक देखभाल डेस्क" : language === "mr" ? "वैद्यकीय काळजी केंद्र" : "Clinical Care Desk") : 
                   (language === "hi" ? "एकीकृत ट्राइएज डैशबोर्ड" : language === "mr" ? "एकीकृत ट्राइएज डॅशबोर्ड" : "Integrative Core Triage Dashboard")}
                </h2>
              </div>
            </div>

            {/* Live Search and controls */}
            <div className="flex items-center flex-wrap gap-3">
              
              {/* Intelligent Global Finder */}
              <div className={`relative flex items-center border rounded-xl overflow-hidden ${
                isDarkMode ? "bg-[#0b0f19] border-white/10 focus-within:border-teal-500" : "bg-slate-100 border-slate-200 focus-within:border-blue-500"
              }`}>
                <Search className="w-4 h-4 text-slate-500 ml-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  className={`bg-transparent border-none focus:ring-0 text-xs py-2 px-3 w-48 focus:outline-none ${
                    isDarkMode ? "text-slate-100 placeholder:text-slate-500" : "text-slate-900 placeholder:text-slate-400"
                  }`}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="text-xs text-slate-500 hover:text-white pr-2 font-semibold">✕</button>
                )}
              </div>

              {/* Department Dropdown Quick Filter */}
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className={`text-xs px-2.5 py-2.5 rounded-xl border focus:outline-none hover:cursor-pointer ${
                  isDarkMode ? "bg-slate-900 border-white/10 text-slate-300" : "bg-white border-slate-200 text-slate-705"
                }`}
              >
                <option value="All">{t("allDepartments")}</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Ayush & Wellness">Ayush & Wellness</option>
                <option value="Dermatology">Dermatology</option>
                <option value="Pediatrics">Pediatrics</option>
              </select>

              {/* Language Selector */}
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as "en" | "hi" | "mr")}
                className={`text-xs px-2.5 py-2.5 rounded-xl border focus:outline-none focus:ring-1 focus:ring-teal-400 transition-all font-semibold hover:cursor-pointer ${
                  isDarkMode ? "bg-slate-900 border-white/10 text-slate-100" : "bg-white border-slate-200 text-slate-705"
                }`}
                title="Select Language"
              >
                <option value="en">🇬🇧 English</option>
                <option value="hi">🇮🇳 हिन्दी</option>
                <option value="mr">🇮🇳 मराठी</option>
              </select>

              {/* Theme Toggle Button */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-xl border transition-all hover:scale-105 hover:cursor-pointer ${
                  isDarkMode ? "bg-slate-900 border-white/10 text-yellow-400" : "bg-slate-100 border-slate-200 text-slate-705"
                }`}
                title={isDarkMode ? "Switch to Light Clinical Theme" : "Switch to Cyber Dark Theme"}
              >
                {isDarkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
              </button>

              {/* Patient Notification Bell indicator */}
              <div className="relative">
                <button
                  onClick={() => {
                    const notifyPrompt = prompt("Broadcast custom doctor/system notification alert to Indian medical boards:", "Emergency: Air quality spike in Delhi Block F. Ayurvedic wellness team dispatched.");
                    if (notifyPrompt) {
                      setNotifications(prev => [`🚨 BROADCAST: ${notifyPrompt}`, ...prev]);
                    }
                  }}
                  className={`p-2 rounded-xl border transition-all hover:scale-105 hover:cursor-pointer ${
                    isDarkMode ? "bg-slate-900 border-white/10 text-white" : "bg-slate-100 border-slate-200 text-slate-705"
                  }`}
                  title="Broadcast Hospital Emergency System Alert"
                >
                  <Bell className="w-4.5 h-4.5 text-rose-400 animate-swing" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-slate-950"></span>
                </button>
              </div>

            </div>
          </header>

          {/* ACTIVE PORTAL TAB CONTROLLERS */}
          <div className="p-4 lg:p-8 flex-1 space-y-8">
            
            {/* TAB 1: DASHBOARD CORE (OVERVIEW) */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                
                {/* 1. Indian Swastha Welcome Alert Banner */}
                <div className="bg-gradient-to-r from-teal-500 via-blue-600 to-purple-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-2xl">
                  {/* Decorative mesh */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                  
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4.5">
                      {/* Interactive Profile Photo with Hover Cue */}
                      <div className="relative group cursor-pointer flex-shrink-0" onClick={() => setIsEditProfileOpen(true)} title="Click to edit profile name and photo">
                        <img
                          src={role === "patient" ? currentPatientActor.avatar : role === "doctor" ? currentDoctorActor.avatar : "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"}
                          alt="Actor Profile"
                          className="w-16 h-16 rounded-full border-2 border-white/60 object-cover shadow-lg group-hover:border-white transition-all transform group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                          <span className="text-[10px] font-bold text-white uppercase tracking-wider">Edit</span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-mono tracking-wide">
                          <Sparkles className="w-3 h-3 text-yellow-300 animate-spin" />
                          <span>Swastha Core AI Co-Pilot Active</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                            {t("welcomeTitle")},{" "}
                            {role === "patient"
                              ? currentPatientActor.name
                              : role === "doctor"
                              ? currentDoctorActor.name
                              : "System Administrator"}
                          </h3>
                          <button
                            onClick={() => setIsEditProfileOpen(true)}
                            className="p-1 px-2 bg-white/15 hover:bg-white/25 text-white text-[10px] rounded-lg transition-all font-semibold hover:cursor-pointer flex items-center gap-1"
                            title="Edit patient profile details"
                          >
                            <span>Edit Profile</span>
                            <span>✏️</span>
                          </button>
                        </div>
                        <p className="text-xs text-teal-100 max-w-xl leading-relaxed">
                          {t("welcomeBannerDesc")}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2.5">
                      {(role === "patient" || role === "admin") && (
                        <button
                          onClick={() => setActiveTab("booking")}
                          className="px-4.5 py-2.5 bg-white text-blue-600 rounded-xl text-xs font-bold shadow-lg hover:bg-slate-100 hover:scale-102 active:scale-95 transition-all hover:cursor-pointer"
                        >
                          {t("bookApptBtn")}
                        </button>
                      )}
                      {(role === "doctor" || role === "admin") && (
                        <button
                          onClick={() => {
                            const activePatientName = role === "patient" ? currentPatientActor.name : "Priya Sharma";
                            const alertTxt = prompt("Publish dynamic patient notification to active list:", `SMS Reminder: ${activePatientName}'s Neurology exam is scheduled for 10:30 AM.`);
                            if (alertTxt) {
                              setNotifications(prev => [`📱 SMS: ${alertTxt}`, ...prev]);
                            }
                          }}
                          className="px-4.5 py-2.5 bg-black/30 backdrop-blur-md rounded-xl text-xs font-bold border border-white/20 hover:bg-black/40 hover:scale-102 transition-all hover:cursor-pointer"
                        >
                          {t("triggerSmsBtn")}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Clinical QR Code & Ward Duty Check-in Receiver */}
                {(role === "doctor" || role === "admin") && (
                  <DoctorCheckIn
                    doctors={doctors}
                    currentDoctorActor={role === "doctor" ? currentDoctorActor : undefined}
                    onCheckInStatusUpdate={toggleDoctorStatus}
                    isDarkMode={isDarkMode}
                    language={language}
                  />
                )}

                {/* 2. Stat Widgets bento grid */}
                <div className={`grid grid-cols-2 gap-4 ${role === "patient" ? "lg:grid-cols-4" : "lg:grid-cols-6"}`}>
                  {/* Total Patients */}
                  {(role === "admin" || role === "doctor") && (
                    <div className={`p-4 rounded-2xl flex flex-col justify-between ${
                      isDarkMode ? "premium-glass-dark shadow-2xl" : "premium-glass-light shadow-md"
                    }`}>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">{t("totalPatients")}</span>
                      <div className="flex items-baseline gap-1.5 mt-2">
                        <span className={`text-2xl font-black ${isDarkMode ? "text-white" : "text-slate-900"}`}>{dynamicTotalPatientsCount}</span>
                        <span className="text-[10px] text-emerald-400 font-mono font-bold">+18%</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 whitespace-nowrap overflow-hidden text-ellipsis">Active in {showAllHospitalsData ? "India" : activeHospital.city}</span>
                    </div>
                  )}

                  {/* Today appointments */}
                  <div className={`p-4 rounded-2xl flex flex-col justify-between ${
                    isDarkMode ? "premium-glass-dark shadow-2xl" : "premium-glass-light shadow-md"
                  }`}>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400">{t("todayAppts")}</span>
                    <div className="flex items-baseline gap-1.5 mt-2">
                      <span className="text-2xl font-black text-blue-400">{dynamicTodayAppointmentsCount}</span>
                      <span className="text-[10px] text-teal-400 font-mono font-bold">{dynamicTodayAppointmentsCount > 0 ? `${dynamicTodayAppointmentsCount} Active` : "None"}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 uppercase text-ellipsis overflow-hidden whitespace-nowrap font-mono text-[8px]">{showAllHospitalsData ? "CONSOLIDATED" : activeHospital.name}</span>
                  </div>

                  {/* Doctors Available */}
                  <div className={`p-4 rounded-2xl flex flex-col justify-between ${
                    isDarkMode ? "premium-glass-dark shadow-2xl" : "premium-glass-light shadow-md"
                  }`}>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-teal-400">{t("doctorsAvailable")}</span>
                    <div className="flex items-baseline gap-1.5 mt-2">
                      <span className="text-2xl font-black text-teal-400">{dynamicDoctorsAvailable}</span>
                      <span className="text-[10px] text-slate-500 font-semibold font-mono">/ {doctors.length} active</span>
                    </div>
                    <span className="text-[10px] text-amber-500 font-semibold mt-1">Ayush & Yoga Active</span>
                  </div>

                  {/* Current Queue Count */}
                  <div className={`p-4 rounded-2xl flex flex-col justify-between ${
                    isDarkMode ? "premium-glass-dark shadow-2xl" : "premium-glass-light shadow-md"
                  }`}>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-purple-400">{t("triageQueue")}</span>
                    <div className="flex items-baseline gap-1.5 mt-2">
                      <span className="text-2xl font-black text-purple-400">{dynamicQueueCount}</span>
                      <span className="text-[10px] text-rose-400 font-bold">Critical in Neuro</span>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1">Average Wait: {dynamicAvgWaitMinutes}m</span>
                  </div>

                  {/* Average waiting time */}
                  <div className={`p-4 rounded-2xl flex flex-col justify-between ${
                    isDarkMode ? "premium-glass-dark shadow-2xl" : "premium-glass-light shadow-md"
                  }`}>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">{t("avgWaitTime")}</span>
                    <div className="flex items-baseline gap-1.5 mt-2">
                      <span className="text-2xl font-black text-amber-400">{dynamicAvgWaitMinutes}<span className="text-xs font-light font-sans font-normal text-slate-500 font-semibold">min</span></span>
                      <span className="text-[10px] text-emerald-400 font-extrabold">-4m</span>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1">AI Optimized</span>
                  </div>

                  {/* Revenue metrics (Rupee representation) */}
                  {(role === "admin" || role === "doctor") && (
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex flex-col justify-between shadow-lg">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-200">{t("dailyPharmacyRev")}</span>
                      <div className="flex items-baseline gap-1 mt-2">
                        <span className="text-2xl font-black">₹{showAllHospitalsData ? "12.8" : activeHospitalId === "hosp-1" ? "4.2" : "1.8"}L</span>
                        <span className="text-[9px] bg-white/20 px-1 py-0.5 rounded text-white uppercase font-bold font-mono">INR</span>
                      </div>
                      <span className="text-[10px] text-indigo-100 mt-1">Therapeutic Sales</span>
                    </div>
                  )}
                </div>

                {/* 3. Core Appt List & Live Predictor Grid */}

                {/* 3. Core Appt List & Live Predictor Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  
                  {/* List of upcoming appts */}
                  <div className={`xl:col-span-2 p-6 rounded-3xl ${
                    isDarkMode ? "premium-glass-dark" : "premium-glass-light"
                  }`}>
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
                        <h4 className={`text-sm font-bold uppercase tracking-wider ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                          {role === "patient" ? t("myLoggedInAppts") : role === "doctor" ? t("todaysClinicalLineup") : t("centralTriageStatus")}
                        </h4>
                      </div>
                      
                      <div className="flex gap-2 text-[10px]">
                        <span className={`px-2.5 py-1 rounded-full font-semibold ${isDarkMode ? "bg-white/5 text-slate-300" : "bg-slate-100 text-slate-705"}`}>
                          {t("sysDate")}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {myAppointments.length === 0 ? (
                        <div className="text-center py-8 text-xs text-slate-400 font-mono">
                          No active scheduled appointments exist. Use the Quick Booking portal.
                        </div>
                      ) : (
                        myAppointments.map((apt) => {
                          const associatedPatient = patients.find(p => p.id === apt.patientId);
                          return (
                            <div
                              key={apt.id}
                              className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 ${
                                isDarkMode ? "bg-[#111727]/80 hover:bg-[#151c31] border-white/5 text-slate-200" : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800"
                              }`}
                            >
                              <div className="flex items-center gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/20 to-blue-500/20 flex items-center justify-center border border-teal-500/20 text-teal-400 font-extrabold uppercase font-mono">
                                  {apt.patientName.slice(0, 2)}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <p className={`text-xs font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>{apt.patientName}</p>
                                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                      apt.priority === "Emergency"
                                        ? "bg-red-500/20 text-red-300 border border-red-500/20 animate-pulse"
                                        : apt.priority === "Urgent"
                                        ? "bg-amber-500/10 text-amber-300"
                                        : "bg-teal-500/10 text-teal-300"
                                    }`}>
                                      {apt.priority}
                                    </span>
                                    <span className="text-[10px] text-slate-500 font-sans tracking-tight">({apt.type})</span>
                                  </div>
                                  <p className="text-[10px] text-slate-400 mt-0.5">
                                    Physician: <span className="text-slate-300 font-semibold">{apt.doctorName}</span> • Specialty: {apt.department}
                                  </p>
                                  <p className="text-[10px] italic text-slate-500 mt-1">"{apt.reason}"</p>
                                  {apt.queuePosition !== undefined && (apt.status === "Confirmed" || apt.status === "Pending") && (
                                    <div className="mt-3 pt-3 border-t border-white/5 space-y-2">
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1.5">
                                          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
                                          <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">
                                            Live AI-Tracked Triage Position
                                          </span>
                                        </div>
                                        <span className="px-1.5 py-0.5 bg-teal-500/10 border border-teal-500/20 text-teal-300 font-bold text-[9px] rounded font-mono">
                                          Queue Seat: #{apt.queuePosition}
                                        </span>
                                      </div>

                                      <div className="relative pt-1 pb-4">
                                        <div className="absolute top-[17px] left-2 right-2 h-0.5 bg-white/5 rounded-full z-0"></div>
                                        <div 
                                          className="absolute top-[17px] left-2 h-0.5 bg-gradient-to-r from-teal-500 via-blue-500 to-indigo-500 rounded-full z-0 transition-all duration-500"
                                          style={{
                                            width: 
                                              apt.triageStep === "Check-In" ? "0%" :
                                              apt.triageStep === "Nurse Triage" ? "33%" :
                                              apt.triageStep === "Clinical Review" ? "66%" :
                                              apt.triageStep === "Prescription Link" ? "100%" : "0%"
                                          }}
                                        ></div>

                                        <div className="relative flex justify-between z-10 text-[8px] font-semibold text-slate-500">
                                          {[
                                            { label: "Check-In", id: "Check-In" },
                                            { label: "Nurse Triage", id: "Nurse Triage" },
                                            { label: "Clinical Review", id: "Clinical Review" },
                                            { label: "Prescription Link", id: "Prescription Link" }
                                          ].map((step, idx) => {
                                            const stepNames = ["Check-In", "Nurse Triage", "Clinical Review", "Prescription Link", "Completed"];
                                            const currentIdx = stepNames.indexOf(apt.triageStep ?? "Check-In");
                                            const stepIdx = stepNames.indexOf(step.id);
                                            
                                            const isActive = stepIdx <= currentIdx;
                                            const isCurrent = step.id === apt.triageStep;
                                            
                                            return (
                                              <div key={step.id} className="flex flex-col items-center flex-1">
                                                <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all ${
                                                  isCurrent 
                                                    ? "bg-teal-400 border-teal-300 text-slate-950 scale-110 shadow-md" 
                                                    : isActive 
                                                    ? "bg-teal-950 border-teal-500 text-teal-300" 
                                                    : "bg-slate-900 border-slate-800 text-slate-500"
                                                }`}>
                                                  <span className="text-[8px] font-bold">{idx + 1}</span>
                                                </div>
                                                <span className={`mt-1 text-[7.5px] font-mono whitespace-nowrap tracking-tight leading-none ${
                                                  isCurrent ? "text-teal-400 font-bold" : isActive ? "text-slate-300" : "text-slate-500"
                                                }`}>
                                                  {step.label}
                                                </span>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-4 justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0">
                                <div className="text-right">
                                  <span className="text-xs font-mono font-bold text-teal-400">{apt.time} AM</span>
                                  <p className="text-[9px] text-slate-500 uppercase font-semibold">{apt.date}</p>
                                </div>

                                <div className="flex gap-1.5">
                                  {apt.status === "Pending" ? (
                                    role === "patient" ? (
                                      <span className="px-2.5 py-1 text-[10px] rounded-lg font-bold border bg-amber-500/10 text-amber-300 border-amber-500/20">
                                        Pending Approval
                                      </span>
                                    ) : (
                                      <>
                                        <button
                                          onClick={() => {
                                            setAppointments(prev => prev.map(a => a.id === apt.id ? { ...a, status: "Confirmed" } : a));
                                            setNotifications(prev => [`✅ Confirmed appointment for ${apt.patientName}.`, ...prev]);
                                          }}
                                          className="p-1 px-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-lg text-[10px] font-bold transition-all hover:cursor-pointer"
                                        >
                                          {t("approve")}
                                        </button>
                                        <button
                                          onClick={() => {
                                            setAppointments(prev => prev.map(a => a.id === apt.id ? { ...a, status: "Cancelled" } : a));
                                            setNotifications(prev => [`❌ Cancelled appointment for ${apt.patientName}.`, ...prev]);
                                          }}
                                          className="p-1 px-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/20 rounded-lg text-[10px] font-bold transition-all hover:cursor-pointer"
                                        >
                                          {t("decline")}
                                        </button>
                                      </>
                                    )
                                  ) : (
                                    <span className={`px-2.5 py-1 text-[10px] rounded-lg font-bold border ${
                                      apt.status === "Confirmed"
                                        ? "bg-blue-500/10 text-blue-300 border-blue-500/20"
                                        : apt.status === "Cancelled"
                                        ? "bg-red-500/10 text-red-300 border-red-500/20"
                                        : "bg-slate-800 text-slate-400 border-transparent"
                                    }`}>
                                      {apt.status === "Confirmed" ? t("confirmed") : apt.status === "Cancelled" ? t("cancelled") : apt.status}
                                    </span>
                                  )}
                                  
                                  {/* Telemedicine direct launch */}
                                  {apt.type === "Telemedicine" && apt.status === "Confirmed" && (
                                    <button
                                      onClick={() => alert(`Launching telemedicine node for ${apt.patientName} to connect with ${apt.doctorName}. Secure end-to-end clinical channel initialized`)}
                                      className="p-1 px-2.5 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 rounded-lg text-[10px] font-bold flex items-center gap-1 hover:cursor-pointer"
                                    >
                                      <Video className="w-3.5 h-3.5" />
                                      <span>{t("joinVideo")}</span>
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                    
                    {/* Add quick booking prompt */}
                    <div className="mt-5 pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
                      <span className="text-slate-400">Want to book an Ayurveda consultation or cardiologist slot?</span>
                      <button
                        onClick={() => setActiveTab("booking")}
                        className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 text-teal-300 font-semibold flex items-center gap-1 transition-all hover:cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Launch Appointment Scheduler
                      </button>
                    </div>
                  </div>

                  {/* AI Live queue predictive dashboard panel */}
                  <div className={`p-6 rounded-3xl flex flex-col justify-between ${
                    isDarkMode ? "premium-glass-dark text-slate-300" : "premium-glass-light text-slate-800"
                  }`}>
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex flex-wrap gap-1.5 items-center">
                            <span className="px-2 py-0.5 bg-teal-500/10 text-teal-300 rounded text-[9px] font-mono border border-teal-500/20 tracking-wider font-semibold">{t("swasthaAiEngine")}</span>
                            {livePrediction?.isFallback ? (
                              <span className="px-1.5 py-0.5 bg-amber-500/15 text-amber-400 rounded text-[9px] font-mono border border-amber-500/25 font-bold" title="Statistical calculator placeholder running locally due to AI resource limit">
                                LOCAL FALLBACK
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 bg-emerald-500/15 text-emerald-400 rounded text-[9px] font-mono border border-emerald-500/25 font-bold">
                                LIVE GEMINI
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-bold uppercase tracking-wider mt-2.5 text-white">{t("aiQueuePrediction")}</h4>
                        </div>
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
                        </span>
                      </div>

                      {/* Config parameters in card to hot load Predictions */}
                      <div className={`p-3 rounded-2xl border mb-5 space-y-3 ${
                        isDarkMode ? "bg-white/5 border-white/5" : "bg-slate-50 border-slate-100"
                      }`}>
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="text-slate-400">Target Department:</span>
                          <select
                            value={predictDept}
                            onChange={(e) => setPredictDept(e.target.value)}
                            className="bg-slate-900 text-teal-300 border border-slate-700 text-[10px] rounded focus:outline-none p-1 font-semibold"
                          >
                            <option value="Cardiology">Cardiology</option>
                            <option value="Neurology">Neurology</option>
                            <option value="Ayush & Wellness">Ayush & Wellness</option>
                            <option value="Dermatology">Dermatology</option>
                          </select>
                        </div>

                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-slate-400">Live Queue Count: {predictQueueLen} patients</span>
                          <input
                            type="range"
                            min="1"
                            max="20"
                            value={predictQueueLen}
                            onChange={(e) => setPredictQueueLen(parseInt(e.target.value))}
                            className="w-24 accent-teal-400"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={fetchAIPrediction}
                          disabled={predictLoading}
                          className="w-full py-1.5 bg-teal-400/10 hover:bg-teal-400/20 text-teal-300 text-[10px] font-bold rounded-lg border border-teal-500/20 transition-all hover:cursor-pointer uppercase tracking-wider"
                        >
                          {predictLoading ? "Computing Model..." : "⚡ Recalculate AI Prediction"}
                        </button>
                      </div>

                      {/* Display computed telemetry results mapping to requested JSON */}
                      <div className="space-y-4">
                        <div className="flex items-end justify-between border-b border-white/5 pb-3">
                          <div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Estimated waiting</span>
                            <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-400">
                              {livePrediction?.estimatedWaitTimeMinutes || "14"}<span className="text-xs font-light ml-1 text-slate-400">mins</span>
                            </span>
                          </div>
                          
                          <div className="text-right">
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Congestion State</span>
                            <span className={`px-2 py-0.5 rounded text-xs font-bold inline-block mt-1 ${
                              livePrediction?.congestionLevel === "Critical"
                                ? "bg-red-500/20 text-red-300 border border-red-500/20 animate-pulse"
                                : livePrediction?.congestionLevel === "Moderate"
                                ? "bg-amber-500/20 text-amber-300 border border-amber-500/20"
                                : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/20"
                            }`}>
                              {livePrediction?.congestionLevel || "Low"}
                            </span>
                          </div>
                        </div>

                        <div className="text-xs space-y-2">
                          <p className="text-slate-400 text-[11px] leading-relaxed">
                            <strong className="text-slate-300 block mb-0.5 font-mono text-[9px] uppercase tracking-widest">Bottleneck Analytics</strong>
                            {livePrediction?.bottleneckFactor || "Peak walk-ins resolving."}
                          </p>
                          
                          <div className={`p-3 rounded-xl ${isDarkMode ? "bg-[#101b1c] text-teal-200 border border-teal-500/10" : "bg-emerald-50 text-emerald-800 border-none"}`}>
                            <strong className="block mb-1 text-[9px] uppercase tracking-widest text-teal-400 font-mono">AI Swastha Recommendation</strong>
                            <p className="text-[10px] leading-relaxed">{livePrediction?.optimizationAction || "Route routine cases."}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hourly projection micro SVG chart */}
                    <div className="mt-6 pt-4 border-t border-white/5">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Simulated Traffic Curve for Next 4 Hours</span>
                      <div className="flex items-end justify-between h-12 gap-1.5 px-3">
                        {(livePrediction?.predictiveTrafficCurve || [1.0, 1.3, 0.9, 0.6]).map((val: number, i: number) => {
                          const heightPct = Math.min(100, Math.max(15, val * 50)) + "%";
                          return (
                            <div key={i} className="flex-1 flex flex-col items-center">
                              <div
                                style={{ height: heightPct }}
                                className="w-full bg-gradient-to-t from-teal-500 to-indigo-500 rounded-t-md relative group transition-all duration-500"
                              >
                                <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-slate-950 text-teal-300 text-[9px] font-mono px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                  x{val}
                                </span>
                              </div>
                              <span className="text-[8px] font-mono text-slate-500 mt-1">H+{i+1}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                </div>

                {/* 4. Swastha Telemetry Live Feeds row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* SMS / Email notifications alert deck */}
                  <div className={`p-6 rounded-3xl flex flex-col justify-between ${
                    isDarkMode ? "premium-glass-dark" : "premium-glass-light"
                  }`}>
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Automated Patient Alert Terminal</h4>
                        <span className="text-[10px] text-teal-400 font-mono">SMS Hub</span>
                      </div>

                      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                        {notifications.map((notif, index) => (
                          <div
                            key={index}
                            className={`p-3 rounded-xl text-[11px] leading-relaxed font-sans border ${
                              notif.startsWith("📱 SMS")
                                ? "bg-blue-600/5 text-blue-200 border-blue-500/10"
                                : notif.startsWith("🚨 BROADCAST")
                                ? "bg-red-500/10 text-red-200 border-red-500/20 font-bold animate-pulse"
                                : "bg-white/5 text-slate-300 border-white/5"
                            }`}
                          >
                            {notif}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Custom admin broadcast tool */}
                    {(role === "admin" || role === "doctor") && (
                      <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
                        <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Simulate SMS Alert Dispatch</span>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newNotificationText}
                            onChange={(e) => setNewNotificationText(e.target.value)}
                            placeholder="e.g. Confirming Dr. Venkat Ayurveda block reservation."
                            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-600"
                          />
                          <button
                            onClick={() => {
                              if (!newNotificationText) return;
                              const currentPatientName = role === "patient" ? currentPatientActor.name : "Priya Sharma";
                              setNotifications([`📱 SMS sent to ${currentPatientName}: "${newNotificationText}"`, ...notifications]);
                              setNewNotificationText("");
                            }}
                            className="px-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold font-sans"
                          >
                            Send
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Active Indian Clinician Availability Highlights */}
                  <div className={`p-6 rounded-3xl ${
                    isDarkMode ? "premium-glass-dark" : "premium-glass-light"
                  }`}>
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Active Clinicians Duty roster</h4>
                      <button onClick={() => setActiveTab("doctors")} className="text-xs text-teal-400 hover:underline">View All</button>
                    </div>

                    <div className="space-y-4">
                      {doctors.slice(0, 3).map(doc => (
                        <div key={doc.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img
                              src={doc.avatar}
                              alt={doc.name}
                              className="w-10 h-10 rounded-xl object-cover border border-slate-800/40"
                            />
                            <div>
                              <p className="text-xs font-bold">{doc.name}</p>
                              <span className="text-[10px] text-teal-400">{doc.specialty}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                              doc.status === "Available"
                                ? "bg-emerald-500/15 text-emerald-300"
                                : doc.status === "In Consultation"
                                ? "bg-blue-500/15 text-blue-300"
                                : doc.status === "On Call"
                                ? "bg-purple-500/15 text-purple-300"
                                : "bg-slate-800 text-slate-500"
                            }`}>
                              {doc.status}
                            </span>
                            <span className="block text-[9px] text-slate-500 mt-1">Exp: {doc.experienceYears} Years</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Medicine Reminder System */}
                  <div className={`p-6 rounded-3xl ${
                    isDarkMode ? "premium-glass-dark" : "premium-glass-light"
                  }`}>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Clinical Medicine reminder (Swastha AI)</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-[#111c18] border border-emerald-500/20 rounded-2xl flex items-center justify-between">
                        <div>
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-300 px-1.5 py-0.5 rounded">Ayurvedic Wellness</span>
                          <p className="text-xs font-bold mt-1.5">Ashwagandha Restorative decoction</p>
                          <p className="text-[10px] text-slate-400">Dosage: 1 Tablet before sleep (Rohan Mehta)</p>
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-400">9:00 PM</span>
                      </div>

                      <div className="p-3 bg-[#101424] border border-blue-500/20 rounded-2xl flex items-center justify-between">
                        <div>
                          <span className="text-[9px] bg-blue-500/10 text-blue-300 px-1.5 py-0.5 rounded">Cardiology care</span>
                          <p className="text-xs font-bold mt-1.5">Amlodipine (Metoprolol)</p>
                          <p className="text-[10px] text-slate-400">Dosage: 5mg with water ({role === "patient" ? currentPatientActor.name : "Priya Sharma"})</p>
                        </div>
                        <span className="text-xs font-mono font-bold text-blue-400">10:00 AM</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB 2: SMART APPOINTMENT BOOKING SCREEN */}
            {activeTab === "booking" && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                
                {/* Form Module */}
                <div className={`xl:col-span-2 p-6 rounded-3xl border ${
                  isDarkMode ? "bg-[#0b0f19]/80 border-white/5" : "bg-white border-slate-200 shadow-xl"
                }`}>
                  <div className="mb-6">
                    <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded text-[9px] font-mono border border-blue-500/25 tracking-wider">APEX Swasthya Booking Center</span>
                    <h3 className="text-xl font-black tracking-tight mt-2.5">Schedule Indian Clinical Slot</h3>
                    <p className="text-xs text-slate-400 mt-1">Book certified Ayurveda experts, Cardiologists, and Brain surgeons instantly.</p>
                  </div>

                  {bookingSuccessMessage && (
                    <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl text-emerald-300 text-xs font-medium animate-pulse">
                      {bookingSuccessMessage}
                    </div>
                  )}

                  <form onSubmit={handleBookAppointment} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Patient Full Name</label>
                        <input
                          type="text"
                          required
                          value={bookingPatientName}
                          onChange={(e) => setBookingPatientName(e.target.value)}
                          placeholder="e.g. Priya Sharma"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Department Specialty</label>
                        <select
                          value={bookingDept}
                          onChange={(e) => {
                            setBookingDept(e.target.value);
                            // Auto select first doctor in that dept
                            const defaultDoc = doctors.find(d => d.department === e.target.value);
                            if (defaultDoc) setBookingDocId(defaultDoc.id);
                          }}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-300 focus:outline-none"
                        >
                          <option value="Cardiology">Cardiology</option>
                          <option value="Neurology">Neurology</option>
                          <option value="Ayush & Wellness">Ayush & Wellness</option>
                          <option value="Dermatology">Dermatology</option>
                          <option value="Pediatrics">Pediatrics</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Select Certified Physician</label>
                        <select
                          required
                          value={bookingDocId}
                          onChange={(e) => setBookingDocId(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-300 focus:outline-none"
                        >
                          <option value="">-- Choose Doctor --</option>
                          {doctors.filter(d => d.department === bookingDept).map(doc => (
                            <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialty})</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Preferred Date</label>
                        <input
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-300 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Preferred Time</label>
                        <input
                          type="time"
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-300 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Triage Priority</label>
                        <div className="grid grid-cols-3 gap-2">
                          {["Routine", "Urgent", "Emergency"].map((level) => (
                            <button
                              key={level}
                              type="button"
                              onClick={() => setBookingPriority(level as any)}
                              className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                                bookingPriority === level
                                  ? "bg-blue-600/20 text-blue-300 border-blue-500"
                                  : "bg-slate-900 text-slate-400 border-slate-800"
                              }`}
                            >
                              {level}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Consultation Channel</label>
                        <div className="grid grid-cols-2 gap-2">
                          {["In-Person", "Telemedicine"].map((ch) => (
                            <button
                              key={ch}
                              type="button"
                              onClick={() => setBookingType(ch as any)}
                              className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                                bookingType === ch
                                  ? "bg-purple-600/20 text-purple-300 border-purple-500"
                                  : "bg-slate-900 text-slate-400 border-slate-800"
                              }`}
                            >
                              {ch}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Reason for Consultation / Medical Symptoms</label>
                      <textarea
                        rows={3}
                        value={bookingReason}
                        onChange={(e) => setBookingReason(e.target.value)}
                        placeholder="e.g. Seeking routine Ayurvedic wellness guide or experiencing high blood pressure spike in morning hours..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-400"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-teal-500 via-blue-600 to-purple-600 text-white rounded-xl text-xs font-bold hover:scale-101 active:scale-95 transition-all shadow-lg hover:shadow-cyan-500/20 hover:cursor-pointer uppercase tracking-wider"
                    >
                      Verify Identity & Confirm Reservation with SMS Notice
                    </button>
                  </form>
                </div>

                {/* Information sidebar for booking */}
                <div className="space-y-6">
                  {/* Digital Ayurveda wellness promotion banner */}
                  <div className="p-6 rounded-3xl bg-gradient-to-br from-[#101c18] to-slate-950 border border-emerald-500/20 text-slate-200">
                    <Award className="w-8 h-8 text-emerald-400 mb-3" />
                    <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider">AYUSH INTEGRATIVE CARE</span>
                    <h4 className="text-sm font-bold tracking-tight mt-1">Holistic Wellness with Dr. Venkat Raman</h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Experience digital pulse-triage, dynamic diet optimization, and traditional Ayurvedic restorative therapeutics in direct synergy with state-of-the-art modern clinical cardiology.
                    </p>
                    <div className="mt-4 p-2 bg-emerald-500/10 rounded-xl text-[10px] text-emerald-300 font-mono">
                      Available Today: 09:00 AM - 05:00 PM (Delhi Wing)
                    </div>
                  </div>

                  {/* Pricing table (Indian Rupees) */}
                  <div className={`p-6 rounded-3xl border ${
                    isDarkMode ? "bg-slate-950/80 border-slate-800" : "bg-white border-slate-200"
                  }`}>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Triage Fee Table (INR)</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between py-1.5 border-b border-white/5">
                        <span className="text-slate-400">General OPD Triage</span>
                        <span className="font-mono font-bold text-teal-400">₹500</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-white/5">
                        <span className="text-slate-400">Ayush & Wellness Consultation</span>
                        <span className="font-mono font-bold text-teal-400">₹800</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-white/5">
                        <span className="text-slate-400">Specialist Cardiology Desk</span>
                        <span className="font-mono font-bold text-teal-400">₹1,200</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-slate-400">Telemedicine Digital Triage</span>
                        <span className="font-mono font-bold text-teal-400">₹400</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: DYNAMIC AI QUEUE PREDICTION SCREEN */}
            {activeTab === "queue" && (
              <div className="space-y-8">
                
                {/* Intro */}
                <div className="p-6 rounded-3xl bg-slate-900/30 border border-slate-800">
                  <h3 className="text-lg font-bold">State-of-the-art Swastha AI Queue Predictor</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                    Utilize advanced multi-threaded clinic occupancy factors, on-duty cardiologist staffing status, and live triage logs to project waiting times directly. Select a department to begin.
                  </p>
                </div>

                {/* Split Simulator */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Config settings column */}
                  <div className={`lg:col-span-5 p-6 rounded-3xl border flex flex-col justify-between ${
                    isDarkMode ? "bg-[#0b0f19] border-white/5" : "bg-white border-slate-200"
                  }`}>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-4">Simulation Parameters</h4>
                      
                      <div className="space-y-5">
                        <div>
                          <label className="block text-slate-400 text-xs font-medium mb-1.5">Target Specialty</label>
                          <select
                            value={predictDept}
                            onChange={(e) => setPredictDept(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 px-3 text-xs text-slate-300"
                          >
                            <option value="Cardiology">Cardiology</option>
                            <option value="Neurology">Neurology</option>
                            <option value="Ayush & Wellness">Ayush & Wellness</option>
                            <option value="Dermatology">Dermatology</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-slate-400 text-xs font-medium mb-1.5">Live Queue count: {predictQueueLen} patients</label>
                          <input
                            type="range"
                            min="1"
                            max="25"
                            value={predictQueueLen}
                            onChange={(e) => setPredictQueueLen(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-400 text-xs font-medium mb-1.5">Average Service Interval per Clinician: {predictAvgWait} minutes</label>
                          <input
                            type="range"
                            min="5"
                            max="45"
                            value={predictAvgWait}
                            onChange={(e) => setPredictAvgWait(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-400 text-xs font-medium mb-1.5">Active Duty Clinicians on Floor: {predictActiveDocs} doctors</label>
                          <input
                            type="range"
                            min="1"
                            max="6"
                            value={predictActiveDocs}
                            onChange={(e) => setPredictActiveDocs(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={fetchAIPrediction}
                      disabled={predictLoading}
                      className="w-full mt-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl text-xs font-bold hover:scale-101 active:scale-95 transition-all shadow-lg hover:shadow-cyan-500/20 hover:cursor-pointer uppercase tracking-wider"
                    >
                      {predictLoading ? "Querying Gemini Medical Model..." : "⚡ Recalculate Live AI Prediction"}
                    </button>
                  </div>

                  {/* Live AI Response Display screen */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className={`p-6 rounded-3xl border ${
                      isDarkMode ? "bg-slate-950 border-teal-500/20" : "bg-white border-blue-200"
                    }`}>
                      <div className="flex flex-wrap gap-1.5 items-center">
                        <span className="px-2 py-0.5 bg-teal-500/10 text-teal-300 rounded text-[9px] font-mono border border-teal-500/25 tracking-wider">SWASTHA AI PROCESSED REPORT</span>
                        {livePrediction?.isFallback ? (
                          <span className="px-1.5 py-0.5 bg-amber-500/15 text-amber-400 rounded text-[9px] font-mono border border-amber-500/25 font-bold animate-pulse" title="Offline calculation active due to API congestion">
                            ⚠️ LOCAL FALLBACK ACTIVE
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 bg-emerald-500/15 text-emerald-400 rounded text-[9px] font-mono border border-emerald-500/25 font-bold">
                            ✓ LIVE GEMINI ACTIVE
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 pt-4 border-t border-white/5">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Simulated Wait Time</span>
                          <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-blue-500 to-indigo-500">
                            {livePrediction?.estimatedWaitTimeMinutes || "14"}<span className="text-lg font-light text-slate-400 ml-1">mins</span>
                          </p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Congestion Risk Level</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold inline-block mt-1 ${
                            livePrediction?.congestionLevel === "Critical"
                              ? "bg-red-500/20 text-red-300 border border-red-500/25 animate-pulse"
                              : livePrediction?.congestionLevel === "Moderate"
                              ? "bg-amber-500/20 text-amber-300 border border-amber-500/25"
                              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/25"
                          }`}>
                            ⚡ {livePrediction?.congestionLevel || "Low"}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6 space-y-3.5">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                          <span className="text-[9px] uppercase tracking-widest text-slate-400 font-mono font-bold block">Live Telemetry Bottleneck explanation</span>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                            {livePrediction?.bottleneckFactor || "The clinic load is optimized. On-duty nurse coordinators have routed paperwork tasks efficiently."}
                          </p>
                        </div>

                        <div className="p-4 bg-teal-900/10 rounded-2xl border border-teal-500/15">
                          <span className="text-[9px] uppercase tracking-widest text-teal-400 font-mono font-bold block">Actionable Triage Optimization Advice</span>
                          <p className="text-xs text-teal-200 mt-1 leading-relaxed">
                            {livePrediction?.optimizationAction || "Ensure incoming cardiology cases present direct digital pre-op parameters to accelerate clinician handover."}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Operational Triage Map flow chart */}
                    <div className={`p-6 rounded-3xl border ${
                      isDarkMode ? "bg-[#0b0f19]/60 border-white/5" : "bg-white border-slate-200"
                    }`}>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Integrated Indian Swastha Triage Flow Path</h4>
                      <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                          <span className="font-bold text-teal-400">Step 1</span>
                          <p className="text-slate-400 mt-1">Digital QR scan Check-In</p>
                        </div>
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                          <span className="font-bold text-blue-400">Step 2</span>
                          <p className="text-slate-400 mt-1">Nurse Triage Diagnostics</p>
                        </div>
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                          <span className="font-bold text-purple-400">Step 3</span>
                          <p className="text-slate-400 mt-1">Ayush & Clinical Review</p>
                        </div>
                        <div className="p-3 bg-teal-500/20 rounded-xl border border-teal-500/30">
                          <span className="font-bold text-teal-200">Step 4</span>
                          <p className="text-teal-300 mt-1">SMS prescription link</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Visual live advanced simulator widget */}
                <div className={`p-6 rounded-3xl border ${
                  isDarkMode ? "bg-[#0b0f19] border-white/5" : "bg-white border-slate-200 shadow-xl"
                }`}>
                  <div className="flex flex-col xl:flex-row justify-between xl:items-center gap-4 border-b border-white/10 pb-4 mb-6">
                    <div>
                      <h4 className="text-sm font-black uppercase tracking-wider text-teal-400 flex items-center gap-2">
                        <span>📟 Live Queue Triage SMS Dispatcher & Advancement Board</span>
                        <span className="px-2 py-0.5 text-[9px] bg-teal-500/10 text-teal-300 font-mono border border-teal-500/25 rounded-full animate-pulse">SWASTHA ACTIVE READY</span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Control and simulate the progress of clinical patience steps. Advance their positions or shuffle triage phases to trigger instant, real-time SMS alerts based on AI wait time predictions.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {/* Speed controller */}
                      <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                        <span className="text-[10px] uppercase font-bold text-slate-500">SPEED:</span>
                        <select
                          value={simSpeedSeconds}
                          onChange={(e) => setSimSpeedSeconds(parseInt(e.target.value))}
                          className="bg-transparent border-none text-xs text-teal-300 font-bold focus:outline-none"
                        >
                          <option value="10">10s (Fast)</option>
                          <option value="20">20s (Normal)</option>
                          <option value="30">30s (Slow)</option>
                          <option value="60">60s (Snail)</option>
                        </select>
                      </div>

                      {/* Auto Simulation Toggle */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsQueueSimulating(!isQueueSimulating);
                          addToast(
                            isQueueSimulating ? "⏸️ Simulation Paused" : "▶️ Simulation Resumed",
                            isQueueSimulating ? "Automated background patient queue advancement paused." : "Background queue ticker resumed at current speed setting.",
                            "info"
                          );
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all hover:cursor-pointer flex items-center gap-1.5 ${
                          isQueueSimulating 
                            ? "bg-[#0f2d25] border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25" 
                            : "bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20"
                        }`}
                      >
                        {isQueueSimulating ? (
                          <>
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                            <span>Auto Simulator Left ON</span>
                          </>
                        ) : (
                          <>
                            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                            <span>Auto Simulator Paused</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Patients currently awaiting list */}
                  <div className="space-y-4">
                    {appointments.filter(a => a.status === "Confirmed" || a.status === "Pending").length === 0 ? (
                      <div className="text-center py-6 text-xs text-slate-400 italic">
                        No patient queues currently active. Add an appointment via the Quick Booking desk.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {appointments.filter(a => a.status === "Confirmed" || a.status === "Pending").map((apt) => {
                          const steps = ["Check-In", "Nurse Triage", "Clinical Review", "Prescription Link", "Completed"];
                          const currentStep = apt.triageStep ?? "Check-In";
                          
                          return (
                            <div 
                              key={apt.id} 
                              className={`p-4 rounded-2xl border transition-all ${
                                apt.patientId === currentUserId 
                                  ? "bg-slate-900 border-teal-500/40 shadow-[0_0_15px_rgba(20,184,166,0.1)]" 
                                  : "bg-[#0b0f19] border-white/5"
                              }`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center font-bold text-teal-400 text-xs">
                                    {apt.patientName.slice(0, 2).toUpperCase()}
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className="text-xs font-extrabold text-white">{apt.patientName}</span>
                                      {apt.patientId === currentUserId && (
                                        <span className="text-[8px] bg-red-500/15 text-red-400 border border-red-500/25 px-1 py-0.2 rounded font-bold font-mono tracking-widest uppercase">
                                          My Active Profile
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-[9px] text-slate-400 font-mono">ID: {apt.id} • {apt.department} ({apt.priority})</span>
                                  </div>
                                </div>

                                <div className="text-right">
                                  <span className="text-[10px] text-slate-400 block font-mono font-bold">
                                    Queue Seat: #{apt.queuePosition ?? "Completed"}
                                  </span>
                                  <span className="text-[10px] text-teal-300 font-bold block bg-teal-500/10 border border-teal-500/20 px-1.5 py-0.3 rounded-md mt-1 shrink-0 font-mono">
                                    {currentStep}
                                  </span>
                                </div>
                              </div>

                              {/* Simulated Progress Line */}
                              <div className="mt-4 pt-4 border-t border-white/5">
                                <div className="flex justify-between text-[9px] text-slate-500 font-mono font-bold mb-2">
                                  <span>Check-In</span>
                                  <span>Nurse Triage</span>
                                  <span>Clinical Review</span>
                                  <span>Prescription Link</span>
                                </div>
                                <div className="relative h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                                  <div 
                                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-teal-500 via-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                                    style={{
                                      width: 
                                        currentStep === "Check-In" ? "12%" : 
                                        currentStep === "Nurse Triage" ? "38%" : 
                                        currentStep === "Clinical Review" ? "68%" : 
                                        currentStep === "Prescription Link" ? "100%" : "0%"
                                    }}
                                  ></div>
                                </div>
                              </div>

                              {/* Controls */}
                              <div className="flex gap-2 mt-4 pt-3 border-t border-white/5">
                                <button
                                  type="button"
                                  onClick={() => advancePositionManual(apt.id)}
                                  disabled={!apt.queuePosition || apt.queuePosition <= 1}
                                  className="flex-1 py-1.5 px-2.5 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 border border-white/10 text-[10px] font-bold text-slate-300 rounded-xl transition-all cursor-pointer"
                                >
                                  🏷️ Advance Seat
                                </button>
                                <button
                                  type="button"
                                  onClick={() => advanceStepManual(apt.id)}
                                  disabled={currentStep === "Completed"}
                                  className="flex-1 py-1.5 px-2.5 bg-gradient-to-r from-teal-500/15 to-blue-500/15 hover:from-teal-500/25 hover:to-blue-500/25 border border-teal-500/20 hover:border-teal-500/40 text-[10px] font-bold text-teal-300 rounded-xl transition-all cursor-pointer"
                                >
                                  ⚡ Shift Triage Step
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 4: ADVANCED CLINICAL TELEMETRY ANALYTICS SCREEN */}
            {activeTab === "analytics" && (
              <div className="space-y-8">
                
                {/* Advanced charts header */}
                <div className="p-6 rounded-3xl bg-slate-900/30 border border-slate-800">
                  <h3 className="text-lg font-bold">Apex Swastha Clinical Analytics telemetry</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Visualizing 4K Indian patient load distribution, department operational revenues, and waiting times.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Department Patient Load Chart */}
                  <div className={`p-6 rounded-3xl border ${
                    isDarkMode ? "bg-[#0b0f19]/60 border-white/5" : "bg-white border-slate-200 shadow-md"
                  }`}>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Department Patient Load Mix (%)</h4>
                    
                    <div className="flex flex-col md:flex-row items-center gap-6">
                      {/* Interactive SVG Pie dial */}
                      <div className="relative w-44 h-44 flex items-center justify-center">
                        <svg className="w-full h-full rotate-[-90deg]">
                          {/* Ayurveda circle */}
                          <circle cx="88" cy="88" r="70" fill="none" stroke="#1e293b" strokeWidth="12" />
                          <circle cx="88" cy="88" r="70" fill="none" stroke="#14b8a6" strokeWidth="12" strokeDasharray="440" strokeDashoffset="120" strokeLinecap="round" />
                          
                          {/* Cardiology inner */}
                          <circle cx="88" cy="88" r="50" fill="none" stroke="#3b82f6" strokeWidth="10" strokeDasharray="314" strokeDashoffset="80" strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                          <span className="text-2xl font-black">1.4K</span>
                          <span className="text-[8px] uppercase tracking-widest text-slate-500 font-mono">Ayush Patients</span>
                        </div>
                      </div>

                      <div className="flex-1 space-y-2.5 w-full">
                        <div className="flex justify-between items-center text-xs">
                          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 bg-[#14b8a6] rounded-full"></span> Ayush Wellness</span>
                          <span className="font-bold text-teal-400">32%</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full"></span> Cardiology</span>
                          <span className="font-bold text-blue-400">30%</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 bg-[#8b5cf6] rounded-full"></span> Neurology</span>
                          <span className="font-bold text-purple-400">18%</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 bg-[#ec4899] rounded-full"></span> Pediatrics</span>
                          <span className="font-bold text-pink-400">14%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hourly Wait Times Line Chart */}
                  <div className={`p-6 rounded-3xl border ${
                    isDarkMode ? "bg-[#0b0f19]/60 border-white/5" : "bg-white border-slate-200 shadow-md"
                  }`}>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Triage Wait Times Telemetry (8:00 AM - 4:00 PM)</h4>
                    
                    <div className="h-44 flex items-end justify-between gap-1 mt-4">
                      {sampleTelemetryData.map((data, i) => {
                        const barHeight = (data.waitTime / 30) * 100 + "%";
                        return (
                          <div key={i} className="flex-1 flex flex-col items-center group relative">
                            <div className="w-full bg-slate-900 h-full rounded-t-lg relative overflow-hidden">
                              <div
                                style={{ height: barHeight }}
                                className="w-full bg-gradient-to-t from-blue-600 via-indigo-600 to-purple-600 absolute bottom-0 rounded-t-lg transition-all duration-700"
                              ></div>
                            </div>
                            <span className="text-[8px] font-mono text-slate-500 mt-1.5">{data.time}</span>
                            
                            {/* Hover overlay tooltip */}
                            <div className="absolute bottom-full mb-1 bg-slate-950 text-white border border-slate-800 text-[9px] font-mono p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-25 whitespace-nowrap">
                              Wait: {data.waitTime}m
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB 5: CLINICIANS roster LIST */}
            {activeTab === "doctors" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold">Certified Swastha Doctors & Integrative Experts</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Select active doctors to update their hospital duty status or view consultation hours.
                  </p>
                </div>

                {filteredDoctors.length === 0 ? (
                  <div className="p-12 text-center border-2 border-dashed border-slate-800 rounded-3xl bg-slate-950/20 max-w-xl mx-auto space-y-4">
                    <div className="w-12 h-12 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto text-lg font-bold">🩺</div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Clinician Roster is Empty</h4>
                      <p className="text-[11px] text-slate-400 mt-1.5 leading-normal">
                        All doctors have been cleared. Select the <strong>Clinic Setup Builder</strong> tab from the left side navigation to instantly register certified specialists or restore default demo rosters.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDoctors.map(doc => {
                      const isBadgeOpen = activeDoctorBadgeId === doc.id;
                      if (isBadgeOpen) {
                        return (
                          <div
                            key={doc.id}
                            className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between min-h-[350px] ${
                              isDarkMode ? "bg-[#0c1322] border-teal-500/30" : "bg-white border-slate-200 shadow-lg"
                            }`}
                          >
                            <div className="space-y-4">
                              <h4 className="text-xs font-mono font-black tracking-widest text-teal-400 text-center uppercase">Verified Swastha ID Card</h4>
                              <DigitalIdCard user={{ id: doc.id, name: doc.name, avatar: doc.avatar, role: "doctor", subtitle: doc.specialty }} />
                              <button
                                onClick={() => setActiveDoctorBadgeId(null)}
                                className="w-full py-2 bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl text-xs font-bold text-white hover:cursor-pointer transition-all"
                              >
                                Back to Doctor Profile
                              </button>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={doc.id}
                          className={`p-6 rounded-3xl border transition-all hover:scale-101 duration-300 flex flex-col justify-between ${
                            isDarkMode ? "bg-[#0b0f19]/60 border-white/5 hover:border-teal-500/30" : "bg-white border-slate-200 shadow-lg"
                          }`}
                        >
                        <div>
                          {/* Header card info */}
                          <div className="flex items-center gap-3.5 mb-4">
                            <img
                              src={doc.avatar}
                              alt={doc.name}
                              className="w-12 h-12 rounded-2xl object-cover border border-slate-700"
                            />
                            <div>
                              <p className={`text-sm font-bold flex items-center gap-1.5 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                                {doc.name}
                                {doc.telemedicineActive && (
                                  <span className="p-0.5 bg-indigo-500/20 text-indigo-300 rounded text-[9px] border border-indigo-500/35" title="Tele-Health Enabled">
                                    <Video className="w-3.5 h-3.5" />
                                  </span>
                                )}
                              </p>
                              <span className="text-xs text-teal-400 font-semibold">{doc.specialty}</span>
                            </div>
                          </div>

                          {/* Performance metrics & numbers */}
                          <div className="grid grid-cols-3 gap-2 text-center py-2.5 border-t border-b border-white/5 mb-4 font-sans">
                            <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block">Rating</span>
                              {role === "admin" ? (
                                <span className="text-xs font-bold text-amber-400 font-mono">★ {doc.rating}</span>
                              ) : (
                                <span className="text-[10px] text-slate-500 font-medium font-sans">🔒 Admin</span>
                              )}
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block">Experience</span>
                              <span className="text-xs font-bold font-mono">{doc.experienceYears} Years</span>
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block">Patients</span>
                              {role === "admin" ? (
                                <span className="text-xs font-bold font-mono">{doc.patientsCount}</span>
                              ) : (
                                <span className="text-[10px] text-slate-500 font-medium font-sans font-medium">🔒 Admin</span>
                              )}
                            </div>
                          </div>

                          {/* Availability tags */}
                          <div className="space-y-1 text-[11px] mb-4">
                            <p className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] mb-1.5">Consultation Blocks:</p>
                            {doc.availability.map((time, idx) => (
                              <span key={idx} className="inline-block bg-white/5 text-slate-300 px-2 py-0.5 rounded text-[10px] mr-1.5 mb-1.5 font-mono">
                                {time}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Doctor Digital Badge trigger button */}
                        <div className="pt-3 border-t border-white/5">
                          <button
                            type="button"
                            onClick={() => setActiveDoctorBadgeId(doc.id)}
                            className="w-full py-2 bg-gradient-to-r from-teal-500/15 to-blue-500/15 hover:from-teal-500/25 hover:to-blue-500/25 border border-teal-500/20 hover:border-teal-500/40 text-teal-300 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-2 transition-all hover:cursor-pointer"
                          >
                            <span>💳 View Digital Practitioner Badge</span>
                          </button>
                        </div>

                        {/* Doctor Status Selector tools mapping to metrics features */}
                        <div className="pt-3.5 border-t border-white/5 flex items-center justify-between gap-1.5">
                          <span className="text-[10px] text-slate-500">Status:</span>
                          <div className="flex flex-wrap gap-1 justify-end">
                            {["Available", "On Duty", "In Consultation", "On Call", "Off Duty"].map((st) => (
                              <button
                                key={st}
                                onClick={() => toggleDoctorStatus(doc.id, st as any)}
                                className={`text-[9px] px-2 py-1 rounded transition-all hover:cursor-pointer ${
                                  doc.status === st
                                    ? st === "On Duty" 
                                      ? "bg-emerald-500 text-white font-bold"
                                      : "bg-teal-500 text-white font-bold"
                                    : "bg-white/5 text-slate-400 hover:text-white"
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )})}
                  </div>
                )}
              </div>
            )}

            {/* TAB 6: PATIENT DIRECTORY & RECORDS */}
            {activeTab === "patients" && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                
                {/* Patient List column */}
                <div className="xl:col-span-2 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold">Hospital Patients Directory</h3>
                    <span className="text-xs font-mono text-slate-400">{patients.length} Registered Patients</span>
                  </div>

                  {patients.length === 0 ? (
                    <div className="p-10 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-950/20 space-y-4">
                      <div className="w-12 h-12 bg-amber-500/15 border border-amber-500/25 text-amber-300 rounded-full flex items-center justify-center mx-auto text-lg font-bold">👤</div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Patients Directory is Empty</h4>
                        <p className="text-[11px] text-slate-400 mt-1.5 leading-normal">
                          All patient files have been cleared. Select the <strong>Clinic Setup Builder</strong> tab from the left side navigation to register patient records manually or restore the default clinic database.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {patients.map(pat => {
                        const isPatientSelf = role === "patient" && currentUserId === pat.id;
                        const isDocOwner = role === "doctor" && appointments.some(apt => apt.patientId === pat.id && apt.doctorId === currentUserId);
                        const isAuthorized = role === "admin" || isPatientSelf || isDocOwner;
                        const assignedDoc = appointments.find(apt => apt.patientId === pat.id);

                        return (
                          <div
                            key={pat.id}
                            onClick={() => setSelectedPatient(pat)}
                            className={`p-4 rounded-2xl border transition-all hover:border-teal-400 hover:cursor-pointer flex items-center justify-between ${
                              selectedPatient?.id === pat.id
                                ? isDarkMode ? "bg-[#111827] border-teal-500/40 shadow-inner" : "bg-slate-100 border-teal-500/40 shadow-inner text-slate-900"
                                : isDarkMode ? "bg-slate-900/40 border-white/5" : "bg-white border-slate-200 text-slate-800 shadow-sm"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={pat.avatar}
                                alt={pat.name}
                                className="w-10 h-10 rounded-xl object-cover border border-slate-700/60"
                              />
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <p className={`text-xs font-bold mb-0.5 ${isDarkMode ? "text-white" : "text-slate-900"}`}>{pat.name}</p>
                                  {isAuthorized ? (
                                    <span className="text-[9px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded px-1 flex items-center gap-0.5 whitespace-nowrap">
                                      🔓 Auth
                                    </span>
                                  ) : (
                                    <span className="text-[9px] text-amber-500 bg-amber-500/10 border border-amber-500/20 rounded px-1 flex items-center gap-0.5 whitespace-nowrap" title={`Assigned: ${assignedDoc?.doctorName || 'Specialist'}`}>
                                      🔒 Restricted
                                    </span>
                                  )}
                                </div>
                                <span className="text-[10px] text-slate-400">UID: <span className="font-mono text-teal-400 uppercase">{pat.id}</span> • Age: {pat.age} ({pat.gender})</span>
                              </div>
                            </div>

                            <div className="text-right flex items-center gap-2">
                              <div>
                                <span className={`px-2 py-0.5 rounded text-[9px] font-bold block ${
                                  pat.status === "Active"
                                    ? "bg-blue-500/15 text-blue-300"
                                    : pat.status === "Discharged"
                                    ? "bg-slate-800 text-slate-500"
                                    : "bg-amber-500/15 text-amber-300"
                                }`}>
                                  {pat.status}
                                </span>
                                <span className="block text-[9px] text-slate-500 mt-1 font-mono">Blood: {pat.bloodGroup}</span>
                              </div>
                              
                              {/* Option to delete single patient */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (confirm(`Remove ${pat.name} from hospital registry?`)) {
                                    const updated = patients.filter(p => p.id !== pat.id);
                                    setPatients(updated);
                                    if (selectedPatient?.id === pat.id) {
                                      setSelectedPatient(updated[0] || null);
                                    }
                                    setNotifications(prev => [`🧹 Patient ${pat.name} removed from active registry.`, ...prev]);
                                  }
                                }}
                                className="p-1.5 hover:bg-red-500/20 text-slate-500 hover:text-red-400 rounded-lg transition-colors"
                                title="Delete Patient Record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Add Patient trigger card */}
                  <div className="p-4 bg-white/5 rounded-2xl border border-dashed border-white/10 text-center">
                    <button
                      onClick={() => {
                        const namePrompt = prompt("Add new patient to registry:", "Aarav Gupta");
                        const agePrompt = prompt("Enter patient age:", "29");
                        if (namePrompt) {
                          const newPat: Patient = {
                            id: "PAT" + (100 + patients.length + 1),
                            name: namePrompt,
                            age: parseInt(agePrompt || "30"),
                            gender: "Male",
                            bloodGroup: "O+",
                            phone: "+91 99000 11223",
                            email: `${namePrompt.toLowerCase().replace(" ", ".")}@swastha.in`,
                            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
                            medicalHistory: ["Admitted for routine health checkup"],
                            lastVisit: "2026-06-08",
                            status: "Active"
                          };
                          setPatients([...patients, newPat]);
                          setNotifications(prev => [`🛡️ Patient ${namePrompt} added successfully and HIPAA token generated.`, ...prev]);
                        }
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl text-xs font-bold text-white hover:cursor-pointer flex items-center gap-2 mx-auto"
                    >
                      <UserPlus className="w-4 h-4" /> Register New Indian Patient
                    </button>
                  </div>
                </div>

                {/* Selected patient record preview screen */}
                <div className="space-y-6">
                  {selectedPatient ? (() => {
                    const hasReportAccess = 
                      role === "admin" ||
                      (role === "patient" && currentUserId === selectedPatient.id) ||
                      (role === "doctor" && appointments.some(apt => apt.patientId === selectedPatient.id && apt.doctorId === currentUserId));

                    const assignedApt = appointments.find(apt => apt.patientId === selectedPatient.id);
                    const docName = assignedApt ? assignedApt.doctorName : "unassigned specialist";

                    if (!hasReportAccess) {
                      return (
                        <div className={`p-6 rounded-3xl border text-center space-y-5 ${
                          isDarkMode ? "bg-slate-950/65 border-amber-500/20 text-slate-300" : "bg-white border-amber-200 text-slate-700 shadow-lg"
                        }`}>
                          <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/25 text-amber-400 rounded-full flex items-center justify-center mx-auto text-2xl shadow-md relative">
                            🔒
                            <span className="absolute -bottom-1 -right-1 text-[8px] bg-red-600 text-white rounded-full px-1 py-0.5 font-bold font-sans tracking-wide">EHR</span>
                          </div>
                          
                          <div className="space-y-1.5">
                            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-300">Confidential Report restricted</h4>
                            <h3 className={`text-base font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>{selectedPatient.name}</h3>
                            <p className="text-[11px] text-slate-400 leading-relaxed font-sans max-w-sm mx-auto">
                              Under Swastha encryption frameworks and Indian HIPAA rules, clinical telemetry trends and patient reports are shielded.
                            </p>
                          </div>

                          <div className="p-3 bg-white/5 rounded-2xl border border-white/5 text-left space-y-1.5 font-sans">
                            <div className="flex justify-between text-[10px]">
                              <span className="text-slate-500 font-mono">Attempted ID:</span>
                              <span className="font-mono text-red-400 font-bold uppercase">{currentUserId || "GUEST"} ({role})</span>
                            </div>
                            <div className="flex justify-between text-[10px]">
                              <span className="text-slate-500 font-mono">Authorized Physician:</span>
                              <span className="text-teal-400 font-bold">{docName} (Primary Doctor)</span>
                            </div>
                          </div>

                          <p className="text-[10px] text-slate-500 leading-normal max-w-xs mx-auto">
                            💡 Change role to <strong>Admin</strong> or the patient's assigned consultant <strong>({docName})</strong> in the login portal to review files.
                          </p>
                        </div>
                      );
                    }

                    return (
                      <div className={`p-6 rounded-3xl border space-y-5 ${
                        isDarkMode ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700 shadow-lg"
                      }`}>
                        <div className="text-center">
                          <img
                            src={selectedPatient.avatar}
                            alt={selectedPatient.name}
                            className="w-16 h-16 rounded-2xl object-cover mx-auto mb-3 border border-slate-700"
                          />
                          <h4 className={`text-sm font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>{selectedPatient.name}</h4>
                          <span className="text-[10px] text-teal-400 tracking-wider uppercase font-mono">{selectedPatient.id}</span>
                          
                          {role === "doctor" && (
                            <div className="mt-2">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-teal-500/10 border border-teal-500/25 rounded-full text-[9px] font-bold text-teal-400 font-sans">
                                ✓ Authorized Consultant
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Card/EHR view toggle selectors */}
                        <div className="flex justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setShowPatientBadgeMode(false)}
                            className={`flex-1 py-1.5 rounded-xl text-[11px] font-bold tracking-wide transition-all hover:cursor-pointer border ${
                              !showPatientBadgeMode 
                                ? "bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-sm" 
                                : "bg-white/5 border-transparent text-slate-400 hover:bg-white/10"
                            }`}
                          >
                            📈 Clinical Trends
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowPatientBadgeMode(true)}
                            className={`flex-1 py-1.5 rounded-xl text-[11px] font-bold tracking-wide transition-all hover:cursor-pointer border ${
                              showPatientBadgeMode 
                                ? "bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-sm" 
                                : "bg-white/5 border-transparent text-slate-400 hover:bg-white/10"
                            }`}
                          >
                            💳 Digital ID Card
                          </button>
                        </div>

                        {showPatientBadgeMode ? (
                          <div className="pt-2">
                            <DigitalIdCard
                              user={{
                                id: selectedPatient.id,
                                name: selectedPatient.name,
                                avatar: selectedPatient.avatar,
                                role: "patient",
                                subtitle: "Verified Swastha Patient",
                                bloodGroup: selectedPatient.bloodGroup,
                                phone: selectedPatient.phone,
                                email: selectedPatient.email
                              }}
                            />
                          </div>
                        ) : (
                          <>
                            <div className="space-y-2 text-xs border-t border-white/5 pt-3">
                              <div className="flex justify-between">
                                <span className="text-slate-500">Contact Number:</span>
                                <span className="text-slate-300 font-medium">{selectedPatient.phone}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">Email Address:</span>
                                <span className="text-slate-300 font-medium">{selectedPatient.email}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">Blood Diagnostics:</span>
                                <span className="text-slate-300 font-medium font-mono">{selectedPatient.bloodGroup}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">Diagnosis State:</span>
                                <span className="font-bold text-teal-300">{selectedPatient.status}</span>
                              </div>
                            </div>

                            {/* Interactive patient health vitals visualization using D3 area chart */}
                            <PatientVitalsTrendChart 
                              patient={selectedPatient}
                              isDarkMode={isDarkMode} 
                            />
                          </>
                        )}

                        {/* Medical history preview */}
                        <div className="border-t border-white/5 pt-4 space-y-2">
                          <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono font-bold block">Certified Medical History Log</span>
                          <div className="space-y-1.5">
                            {selectedPatient.medicalHistory.map((item, idx) => (
                              <div key={idx} className="flex gap-2 text-xs bg-white/5 p-2 rounded-xl">
                                <span className="text-teal-400">•</span>
                                <p className="text-slate-300">{item}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Add diagnostic log */}
                        <button
                          onClick={() => {
                            const newHist = prompt(`Add medical log record for ${selectedPatient.name}:`, "Routine ECG checkup cleared - heartbeat perfect.");
                            if (newHist) {
                              setPatients(prev => prev.map(p => p.id === selectedPatient.id ? { ...p, medicalHistory: [...p.medicalHistory, newHist] } : p));
                              setSelectedPatient(prev => prev ? { ...prev, medicalHistory: [...prev.medicalHistory, newHist] } : null);
                            }
                          }}
                          className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold border border-white/5 hover:cursor-pointer transition-colors"
                        >
                          + Write New Medical Log Record
                        </button>
                      </div>
                    );
                  })() : (
                    <div className="text-center py-12 text-xs text-slate-500 font-mono">
                      Select a patient to preview medical files.
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 7: ADMINISTRATIVE CONTROL PANEL */}
            {activeTab === "admin" && (
              <div className="space-y-8">
                
                {/* Admin configuration header */}
                <div className="p-6 rounded-3xl bg-slate-900/30 border border-slate-800">
                  <h3 className="text-lg font-bold">Admin System Command Center</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Direct access to clinic statistics, emergency alert relays, and simulation parameters.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  
                  {/* System relays */}
                  <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-red-400 flex items-center gap-2">
                      <AlertTriangle className="w-4.5 h-4.5 animate-bounce" /> Emergency Broadcast Center
                    </h4>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      instantly relay red-line emergency notifications to all logged in doctor screen panels and patient SMS endpoints.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        onClick={() => {
                          setNotifications(p => ["🚨 EMERGENCY BROADCAST: Cardiac Care Ward B is currently nearing peak oxygen utilization. Redirect walk-ins.", ...p]);
                        }}
                        className="p-3 bg-red-950/20 text-red-200 border border-red-500/30 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-red-950/35 hover:cursor-pointer"
                      >
                        <BadgeAlert className="w-4 h-4 text-red-400" /> Relay Cardiac Advisory
                      </button>

                      <button
                        onClick={() => {
                          setNotifications(p => ["🚨 EMERGENCY BROADCAST: Pediatric screening wing requires supplementary doctor attendance immediately.", ...p]);
                        }}
                        className="p-3 bg-amber-950/20 text-amber-200 border border-amber-500/30 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-amber-950/35 hover:cursor-pointer"
                      >
                        <BadgeAlert className="w-4 h-4 text-amber-400" /> Relay Pediatric Call
                      </button>
                    </div>
                  </div>

                  {/* Excel/PDF reports summary generation */}
                  <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-5">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-teal-400">Swastha Reports Generator</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Compile and download live clinical telemetry, patient appointment spreadsheets, and healthcare department performance logs.
                    </p>

                    <div className="space-y-2">
                      {/* CSV Export Features */}
                      <button
                        onClick={handleExportAppointmentsCSV}
                        className="w-full py-2.5 bg-gradient-to-r from-teal-500/10 to-blue-500/10 hover:from-teal-500/20 hover:to-blue-500/20 text-teal-300 rounded-xl text-xs font-extrabold border border-teal-500/30 text-left pl-4 flex items-center justify-between hover:cursor-pointer transition-all"
                      >
                        <span className="flex items-center gap-2">
                          <Download className="w-4 h-4 text-teal-400 animate-pulse" /> 
                          <span>CSV Export: Full Patient Appointments Data</span>
                        </span>
                        <span className="text-[9px] bg-teal-500/20 text-teal-300 px-1.5 py-0.5 rounded font-mono uppercase font-black mr-2">APPOINTMENTS</span>
                      </button>

                      <button
                        onClick={handleExportDepartmentPerformanceCSV}
                        className="w-full py-2.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 text-purple-300 rounded-xl text-xs font-extrabold border border-purple-500/30 text-left pl-4 flex items-center justify-between hover:cursor-pointer transition-all"
                      >
                        <span className="flex items-center gap-2">
                          <Download className="w-4 h-4 text-purple-400 animate-pulse" /> 
                          <span>CSV Export: Department Performance Statistics</span>
                        </span>
                        <span className="text-[9px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded font-mono uppercase font-black mr-2">METRICS</span>
                      </button>

                      <div className="border-t border-white/5 my-3 pt-2"></div>

                      <button
                        type="button"
                        onClick={() => alert("Apex Swastha telemetry wait-times compiled successfully! Generating encrypted medical logs (Delhi-Mumbai) for June 2026. File generated: Swastha_Analytics_Jun2026.pdf")}
                        className="w-full py-2 bg-white/5 hover:bg-white/10 text-slate-400 rounded-xl text-[11px] font-medium border border-white/5 text-left pl-4 flex items-center justify-between hover:cursor-pointer"
                      >
                        <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-slate-500" /> Patient Wait-Times Report (June 2026)</span>
                        <ArrowUpRight className="w-4 h-4 text-slate-500" />
                      </button>

                      <button
                        type="button"
                        onClick={() => alert("Ayurveda restorative integrative care telemetry downloaded successfully! Ayurvedic_Integration_SOP_v4.pdf ready for download.")}
                        className="w-full py-2 bg-white/5 hover:bg-white/10 text-slate-400 rounded-xl text-[11px] font-medium border border-white/5 text-left pl-4 flex items-center justify-between hover:cursor-pointer"
                      >
                        <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-slate-500" /> AYUSH Wellness Integrative Triage SOP</span>
                        <ArrowUpRight className="w-4 h-4 text-slate-500" />
                      </button>
                    </div>
                  </div>

                  {/* Deep System Clearance & Permanent Memory Wipe Panel */}
                  <div className="p-6 rounded-3xl bg-slate-950/60 border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.05)] space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 bg-red-500/10 border border-red-500/25 text-red-400 font-mono text-[9px] rounded font-bold uppercase animate-pulse">Dangerous System Access</span>
                    </div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-red-400">Swastha History Shredder & Local Cache Pure Wipes</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Permanently delete and scrub all active patient appointment files, clinician status rosters, telemetry indices, background notifications alerts stream, and diagnostic vitals charts cached inside this browser's local memory blocks.
                    </p>
                    <button
                      type="button"
                      onClick={handleFullDeepClearHistory}
                      className="w-full py-3 bg-red-950/15 hover:bg-red-500/10 border border-red-500/30 text-red-400 hover:text-red-300 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:cursor-pointer hover:border-red-500/60 shadow-inner"
                    >
                      <span>🔥 Clear All History & Data Permanently</span>
                    </button>
                  </div>

                </div>

                {/* Consulting Doctor Hiring / Onboarding registry block */}
                <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-950 to-slate-900/70 border border-slate-800 space-y-6">
                  <div className="flex items-center gap-2.5 border-b border-white/5 pb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Specialist Physician Hiring & Onboarding</h4>
                      <p className="text-[11px] text-slate-400">Hire and onboard a certified consultant physician to clinical departments instantly.</p>
                    </div>
                  </div>

                  <form onSubmit={handleHireDoctor} className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left font-sans">
                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Doctor's Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Dr. Satish Malhotra"
                          value={hireName}
                          onChange={(e) => setHireName(e.target.value)}
                          className="w-full bg-[#030712]/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-400 transition-all font-sans"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Department *</label>
                          <select
                            value={hireDept}
                            onChange={(e) => {
                              setHireDept(e.target.value);
                              // Match default specialty with the department chosen
                              if (e.target.value === "Cardiology") setHireSpecialty("Cardiologist");
                              else if (e.target.value === "Orthopedics") setHireSpecialty("Orthopedic Specialist");
                              else if (e.target.value === "Pediatrics") setHireSpecialty("Pediatrician");
                              else if (e.target.value === "Dermatology") setHireSpecialty("Dermatologist");
                              else if (e.target.value === "Neurology") setHireSpecialty("Neurologist");
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 transition-all cursor-pointer font-sans"
                          >
                            <option value="Cardiology">Cardiology</option>
                            <option value="Orthopedics">Orthopedics</option>
                            <option value="Pediatrics">Pediatrics</option>
                            <option value="Dermatology">Dermatology</option>
                            <option value="Neurology">Neurology</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Years Experience *</label>
                          <input
                            type="number"
                            required
                            min="1"
                            max="60"
                            placeholder="e.g. 12"
                            value={hireExp}
                            onChange={(e) => setHireExp(e.target.value)}
                            className="w-full bg-[#030712]/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 transition-all font-sans"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Clinical Specialty *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Interventional Cardiologist"
                          value={hireSpecialty}
                          onChange={(e) => setHireSpecialty(e.target.value)}
                          className="w-full bg-[#030712]/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Availability Schedule *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Mon-Sat 09:00 - 15:00"
                          value={hireAvailability}
                          onChange={(e) => setHireAvailability(e.target.value)}
                          className="w-full bg-[#030712]/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 transition-all font-sans"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Profile Photo Unsplash URL (Optional)</label>
                        <input
                          type="url"
                          placeholder="Leave blank for auto-generated high quality placeholder"
                          value={hireAvatar}
                          onChange={(e) => setHireAvatar(e.target.value)}
                          className="w-full bg-[#030712]/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 transition-all font-sans"
                        />
                      </div>

                      <div className="pt-2 bg-[#111827]/40 p-3 rounded-2xl border border-white/5 space-y-2">
                        <label className="flex items-center gap-2 select-none hover:cursor-pointer text-xs text-slate-300">
                          <input
                            type="checkbox"
                            checked={hireTelemedicine}
                            onChange={(e) => setHireTelemedicine(e.target.checked)}
                            className="accent-purple-500 rounded border-white/10"
                          />
                          <span>Enable Telemedicine Consultations</span>
                        </label>
                        <p className="text-[10px] text-slate-500 leading-normal font-sans">
                          When checked, the doctor will be listed inside Telemedicine consultation directories with green-active indicators.
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="w-full py-3 bg-[#4c1d95] hover:bg-[#5b21b6] text-white rounded-xl text-xs font-bold shadow-lg transition-transform hover:scale-[1.005] active:scale-95 flex items-center justify-center gap-2 hover:cursor-pointer uppercase tracking-wider"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Hire & Onboard Specialist Doctor</span>
                      </button>
                    </div>
                  </form>
                </div>

              </div>
            )}

            {activeTab === "builder" && (
              <ClinicSetupManager
                doctors={doctors}
                patients={patients}
                appointments={appointments}
                setDoctors={setDoctors}
                setPatients={setPatients}
                setAppointments={setAppointments}
                setNotifications={setNotifications}
                setSystemMetrics={setSystemMetrics}
                isDarkMode={isDarkMode}
                onAutoSeed={handleRestoreDatabase}
                onFullDeepClear={handleFullDeepClearHistory}
              />
            )}

          </div>

          {/* TOAST ALERTS NOTIFICATION SYSTEM */}
          <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
            {toasts.map((toast) => (
              <div
                key={toast.id}
                className={`pointer-events-auto p-4 rounded-2xl border shadow-2xl flex gap-3 animate-slide-in transition-all duration-300 ${
                  isDarkMode 
                    ? "bg-[#0c1322] border-teal-500/30 text-slate-100 shadow-teal-500/5" 
                    : "bg-white border-teal-200 text-slate-900 shadow-lg"
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 select-none animate-bounce">
                  📱
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start gap-1">
                    <h5 className="text-[11px] font-black tracking-wider uppercase text-teal-300 font-mono">
                      {toast.title}
                    </h5>
                    <button
                      onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                      className="text-slate-500 hover:text-slate-300 text-[10px] font-extrabold px-1 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-300 font-sans">
                    {toast.message}
                  </p>
                  <p className="text-[8px] text-slate-500 font-mono">
                    Real-time Swastha SMS Channel Integration
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CHAT HELP ASSISTANT EMBED OR FLOATING LAUNCHER */}
          <AIHelper />

          {/* USER SWASTHA DIGITAL CARD MODAL OVERLAY */}
          {showMyDigitalIdBadge && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
              <div className={`p-6 rounded-3xl border shadow-2xl max-w-md w-full space-y-4 relative ${isDarkMode ? "bg-slate-950 border-white/10" : "bg-white border-slate-200"}`}>
                <button
                  type="button"
                  onClick={() => setShowMyDigitalIdBadge(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm font-semibold hover:cursor-pointer p-1"
                >
                  ✕
                </button>
                <div className="text-center space-y-1 pb-1">
                  <div className="w-10 h-10 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto text-sm mb-1">💳</div>
                  <h3 className={`text-xs font-black uppercase tracking-wider ${isDarkMode ? "text-white" : "text-slate-900"}`}>Verified Digital ID Passport</h3>
                  <p className="text-[10px] text-slate-400 leading-normal">Official Decentralized Swastha Biometric Credentials</p>
                </div>
                
                <DigitalIdCard user={getActiveUserCardDetails()} />
                
                <button
                  type="button"
                  onClick={() => setShowMyDigitalIdBadge(false)}
                  className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl text-xs font-bold text-white hover:cursor-pointer transition-all uppercase tracking-wider text-center"
                >
                  Close Passport
                </button>
              </div>
            </div>
          )}

          {/* USER PROFILE CARD AND PHOTO UPDATE MODAL OVERLAY */}
          {isEditProfileOpen && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
              <div className={`p-6 rounded-3xl border shadow-2xl max-w-md w-full space-y-5 relative ${isDarkMode ? "bg-slate-950 border-white/10 text-white" : "bg-white border-slate-200 text-slate-900"}`}>
                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm font-semibold hover:cursor-pointer p-1"
                >
                  ✕
                </button>
                
                <div className="text-center space-y-1 pb-1">
                  <div className="w-10 h-10 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto text-sm mb-1">👤</div>
                  <h3 className={`text-base font-black uppercase tracking-wider ${isDarkMode ? "text-white" : "text-slate-900"}`}>Modify Profile Credentials</h3>
                  <p className="text-xs text-slate-400">Update your clinical identity, legal name, and biometric photo avatar securely.</p>
                </div>

                <div className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">Legal Name</label>
                    <input
                      type="text"
                      className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-teal-400 ${
                        isDarkMode ? "bg-slate-900 border-white/10 text-white" : "bg-slate-50 border-slate-200 text-slate-900"
                      }`}
                      placeholder="e.g. Priya Sharma"
                      value={role === "patient" ? currentPatientActor.name : role === "doctor" ? currentDoctorActor.name : "System Administrator"}
                      onChange={(e) => {
                        const newName = e.target.value;
                        if (role === "patient") {
                          setPatients(prev => prev.map(p => p.id === currentPatientActor.id ? { ...p, name: newName } : p));
                        } else if (role === "doctor") {
                          setDoctors(prev => prev.map(d => d.id === currentDoctorActor.id ? { ...d, name: newName } : d));
                        }
                      }}
                    />
                  </div>

                  {/* Photo / Avatar Selector & Uploader */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">Profile Picture (Avatar Photo)</label>
                    
                    {/* Drag and Drop with File Loader */}
                    <div 
                      className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all hover:border-teal-400 ${
                        isDarkMode ? "border-white/10 bg-slate-900/40 hover:bg-slate-900/60" : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                      }`}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            const dataUrl = event.target?.result as string;
                            if (role === "patient") {
                              setPatients(prev => prev.map(p => p.id === currentPatientActor.id ? { ...p, avatar: dataUrl } : p));
                            } else if (role === "doctor") {
                              setDoctors(prev => prev.map(d => d.id === currentDoctorActor.id ? { ...d, avatar: dataUrl } : d));
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      onClick={() => {
                        const input = document.createElement("input");
                        input.type = "file";
                        input.accept = "image/*";
                        input.onchange = (e) => {
                          const file = (e.target as HTMLInputElement).files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const dataUrl = event.target?.result as string;
                              if (role === "patient") {
                                setPatients(prev => prev.map(p => p.id === currentPatientActor.id ? { ...p, avatar: dataUrl } : p));
                              } else if (role === "doctor") {
                                setDoctors(prev => prev.map(d => d.id === currentDoctorActor.id ? { ...d, avatar: dataUrl } : d));
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        };
                        input.click();
                      }}
                    >
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="text-xl">📷</span>
                        <p className="text-[11px] font-bold text-slate-300">Drag & Drop Patient Photo Here</p>
                        <p className="text-[9px] text-slate-500">or click to browse local computer files</p>
                      </div>
                    </div>
                  </div>

                  {/* Or Manual URL input option for high-fidelity fallback */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">Or Profile Picture URL</label>
                    <input
                      type="text"
                      className={`w-full px-3.5 py-2 text-[10px] rounded-xl border focus:outline-none focus:border-teal-400 font-mono ${
                        isDarkMode ? "bg-slate-900 border-white/10 text-white" : "bg-slate-50 border-slate-200 text-slate-900"
                      }`}
                      placeholder="https://images.unsplash.com/photo-..."
                      value={role === "patient" ? currentPatientActor.avatar : role === "doctor" ? currentDoctorActor.avatar : ""}
                      onChange={(e) => {
                        const url = e.target.value;
                        if (role === "patient") {
                          setPatients(prev => prev.map(p => p.id === currentPatientActor.id ? { ...p, avatar: url } : p));
                        } else if (role === "doctor") {
                          setDoctors(prev => prev.map(d => d.id === currentDoctorActor.id ? { ...d, avatar: url } : d));
                        }
                      }}
                    />
                  </div>

                  {/* Pre-seeded choices list */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">Quick Select Sample Avatar</label>
                    <div className="flex gap-2 justify-center">
                      {[
                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", 
                        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150", 
                        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150", 
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
                      ].map((urlChoice, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            if (role === "patient") {
                              setPatients(prev => prev.map(p => p.id === currentPatientActor.id ? { ...p, avatar: urlChoice } : p));
                            } else if (role === "doctor") {
                              setDoctors(prev => prev.map(d => d.id === currentDoctorActor.id ? { ...d, avatar: urlChoice } : d));
                            }
                          }}
                          className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent hover:border-teal-400 focus:outline-none transition-all"
                        >
                          <img src={urlChoice} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt={`Avatar choice ${i+1}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(false)}
                  className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl text-xs font-bold text-white hover:cursor-pointer transition-all uppercase tracking-wider text-center block mt-2"
                >
                  Save and Close
                </button>
              </div>
            </div>
          )}

        </main>

      </div>
    </div>
  );
}

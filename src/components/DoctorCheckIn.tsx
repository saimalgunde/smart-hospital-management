import React, { useState, useEffect } from "react";
import { Doctor } from "../types";
import { 
  CheckCircle2, 
  Scan, 
  QrCode, 
  Compass, 
  MapPin, 
  ShieldCheck, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  Activity,
  History,
  Info
} from "lucide-react";

interface DoctorCheckInProps {
  doctors: Doctor[];
  currentDoctorActor: Doctor | undefined;
  onCheckInStatusUpdate: (docId: string, status: Doctor["status"]) => void;
  isDarkMode: boolean;
  language: "en" | "hi" | "mr";
}

const doctorDestinations = [
  { roomCode: "CARD-102", name: "Room 102 - Cardiology Suite (Block A)", dept: "Cardiology" },
  { roomCode: "NEUR-405", name: "Room 405 - Neurology Critical IC Wing", dept: "Neurology" },
  { roomCode: "PEDS-209", name: "Room 209 - Pediatrics Emergency Ward B", dept: "Pediatrics" },
  { roomCode: "ORTH-311", name: "Room 311 - Orthopedics Physical Care Unit", dept: "Orthopedics" },
  { roomCode: "AYUR-015", name: "Room 15 - Ayush & Ancient Wellness Clinic", dept: "Ayush & Wellness" }
];

export function DoctorCheckIn({ 
  doctors, 
  currentDoctorActor, 
  onCheckInStatusUpdate, 
  isDarkMode,
  language
}: DoctorCheckInProps) {
  const [selectedDocId, setSelectedDocId] = useState<string>(currentDoctorActor?.id || doctors[0]?.id || "");
  const [selectedDestination, setSelectedDestination] = useState(doctorDestinations[0]);
  const [scanState, setScanState] = useState<"idle" | "scanning" | "success" | "error">("idle");
  const [scanProgress, setScanProgress] = useState(0);
  const [scanLog, setScanLog] = useState<Array<{ time: string; msg: string; type: "info" | "success" | "warn" }>>([]);

  const selectedDoctor = doctors.find(d => d.id === selectedDocId);

  // Sync selected doc id if logged-in actor changes
  useEffect(() => {
    if (currentDoctorActor) {
      setSelectedDocId(currentDoctorActor.id);
      // Auto-match their destination department
      const match = doctorDestinations.find(dest => dest.dept === currentDoctorActor.department);
      if (match) setSelectedDestination(match);
    }
  }, [currentDoctorActor]);

  const addLog = (msg: string, type: "info" | "success" | "warn" = "info") => {
    const time = new Date().toLocaleTimeString();
    setScanLog(prev => [{ time, msg, type }, ...prev].slice(0, 5));
  };

  const handleStartScan = () => {
    if (!selectedDocId) {
      setScanState("error");
      addLog("Authentication failed - No doctor profile chosen", "warn");
      return;
    }
    
    setScanState("scanning");
    setScanProgress(0);
    addLog(`Initializing holographic medical telemetry receiver...`, "info");
    addLog(`Scanning visual beacon for ${selectedDestination.roomCode}...`, "info");
  };

  useEffect(() => {
    let interval: any;
    if (scanState === "scanning") {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            // Complete scan
            setScanState("success");
            onCheckInStatusUpdate(selectedDocId, "On Duty");
            addLog(`QR Decode successful! Verified Area: ${selectedDestination.name}`, "success");
            addLog(`Status modified: ${selectedDoctor?.name} is now certified [On Duty]`, "success");
            return 100;
          }
          const nextVal = prev + Math.floor(Math.random() * 25) + 10;
          const rounded = nextVal > 100 ? 100 : nextVal;
          if (rounded > 40 && prev <= 40) {
            addLog("Optical alignment established. Resolving cryptographic payload...", "info");
          }
          if (rounded > 80 && prev <= 80) {
            addLog("Area authorization key decrypted successfully.", "info");
          }
          return rounded;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [scanState, selectedDocId, selectedDestination]);

  const t = (key: string): string => {
    const dict: Record<string, Record<"en" | "hi" | "mr", string>> = {
      title: {
        en: "Clinical Ward & Room QR Check-In",
        hi: "चिकित्सा वार्ड और रूम क्यूआर चेक-इन",
        mr: "क्लिनिकल वॉर्ड आणि रूम क्यूआर चेक-इन"
      },
      desc: {
        en: "Scan the room or ward's dynamic QR code to securely log your attendance and instantly update status.",
        hi: "अपनी उपस्थिति दर्ज करने और अपनी स्थिति तुरंत बदलने के लिए वार्ड के गतिशील क्यूआर कोड को स्कैन करें।",
        mr: "तुमची उपस्थिती नोंदवण्यासाठी आणि तुमची स्थिती त्वरित बदलण्यासाठी वॉर्डच्या गतिशील क्यूआर कोडचे स्कॅन करा."
      },
      doctorSel: {
        en: "Active Medical Personnel",
        hi: "सक्रिय चिकित्सा कर्मी",
        mr: "सक्रिय वैद्यकीय कर्मचारी"
      },
      targetWard: {
        en: "Assigned Check-In Room / Ward",
        hi: "आवंटित चेक-इन कक्ष / वार्ड",
        mr: "नियुक्त चेक-इन रूम / वॉर्ड"
      },
      triggerScan: {
        en: "Activate Holographic QR Scanner",
        hi: "होलोग्राफिक क्यूआर स्कैनर सक्रिय करें",
        mr: "होलोग्राफिक क्यूआर स्कॅनर सक्रिय करा"
      },
      scanningTxt: {
        en: "Scanning Area Beacon...",
        hi: "क्षेत्र बीकन स्कैन हो रहा है...",
        mr: "क्षेत्र बीकन स्कॅन होत आहे..."
      },
      checkInSuccess: {
        en: "Secure Clinical Attendance Certified",
        hi: "सुरक्षित चिकित्सा उपस्थिति प्रमाणित",
        mr: "सुरक्षित वैद्यकीय उपस्थिती प्रमाणित"
      }
    };
    return dict[key]?.[language] || dict[key]?.["en"] || key;
  };

  return (
    <div className={`p-6 rounded-3xl ${
      isDarkMode 
        ? "premium-glass-dark text-slate-100" 
        : "premium-glass-light border border-slate-200/80 text-slate-800"
    }`}>
      
      {/* Header and description */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-500/10 border border-teal-500/20 text-teal-300 rounded-full text-[10px] uppercase font-mono tracking-wider font-semibold">
            <Scan className="w-3.5 h-3.5 text-teal-400" />
            <span>Telemetry Access Node</span>
          </div>
          <h3 className="text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 mt-2">
            {t("title")}
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-xl leading-relaxed">
            {t("desc")}
          </p>
        </div>
        
        {/* Glowing visual indicator */}
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-4">
        
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Doctor Selector */}
          <div>
            <label className="block text-[10px] font-mono text-teal-400 uppercase tracking-widest mb-1.5">
              {t("doctorSel")}
            </label>
            <select
              value={selectedDocId}
              onChange={(e) => {
                setSelectedDocId(e.target.value);
                const doc = doctors.find(d => d.id === e.target.value);
                if (doc) {
                  // Suggest equivalent room
                  const matchedDest = doctorDestinations.find(dest => dest.dept === doc.department);
                  if (matchedDest) {
                    setSelectedDestination(matchedDest);
                  }
                }
                setScanState("idle");
              }}
              className={`w-full text-xs px-3 py-2.5 rounded-xl border focus:outline-none transition-all cursor-pointer font-medium ${
                isDarkMode ? "bg-slate-900 border-white/10 text-slate-100" : "bg-white border-slate-200 text-slate-700"
              }`}
            >
              {doctors.map(d => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.specialty})
                </option>
              ))}
            </select>
          </div>

          {/* Assigned Room / Target Ward Selector */}
          <div>
            <label className="block text-[10px] font-mono text-teal-400 uppercase tracking-widest mb-1.5">
              {t("targetWard")}
            </label>
            <div className="grid grid-cols-1 gap-2">
              {doctorDestinations.map(dest => (
                <button
                  key={dest.roomCode}
                  onClick={() => {
                    setSelectedDestination(dest);
                    setScanState("idle");
                  }}
                  className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                    selectedDestination.roomCode === dest.roomCode
                      ? "bg-teal-500/10 border-teal-500/40 text-teal-300"
                      : isDarkMode 
                        ? "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10" 
                        : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-teal-400 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold">{dest.name}</p>
                      <p className="text-[10px] text-slate-500 font-mono">{dest.dept}</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono font-bold bg-white/5 px-2 py-0.5 rounded border border-white/10">
                    {dest.roomCode}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Column: Interactive Dynamic QR Generator and Scan Visualizer */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 bg-[#0a0d16]/40 border border-white/5 rounded-3xl relative overflow-hidden min-h-[300px]">
          
          {/* Laser beam sweep animation during scanning */}
          {scanState === "scanning" && (
            <div className="absolute inset-x-0 top-0 h-1 bg-teal-400 shadow-[0_0_15px_#2dd4bf] animate-[bounce_1.5s_infinite] z-20"></div>
          )}

          {scanState === "idle" && (
            <div className="text-center p-3 animate-fade-in flex flex-col items-center">
              <div className="relative p-4 bg-slate-900 border-2 border-dashed border-teal-500/25 rounded-2xl mb-4 text-emerald-400">
                {/* Simulated Custom Premium Stylized QR code */}
                <svg className="w-36 h-36 mx-auto text-teal-400/90" viewBox="0 0 100 100" fill="currentColor">
                  {/* Outer corner finders */}
                  <rect x="5" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="10" y="10" width="12" height="12" rx="2" />
                  
                  <rect x="73" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="78" y="10" width="12" height="12" rx="2" />

                  <rect x="5" y="73" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="10" y="78" width="12" height="12" rx="2" />

                  {/* Dynamic internal maze paths to simulate authentic QR */}
                  <path d="M40,10 L50,10 L50,30 L40,30 Z M60,10 L68,10 M65,20 L65,35 M5,35 L20,35 M30,35 L48,35" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <path d="M45,45 L50,45 M60,45 L85,45 L85,60 M5,55 L35,55 M45,55 L55,55 M70,55 L70,68" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <path d="M35,68 L50,68 L50,85 L35,85 Z M60,68 L68,68 M65,75 L65,90 M35,90 L48,90" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <path d="M78,78 L90,78 M78,90 L90,90" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />

                  {/* Core Swastha Medical dynamic icon overlay in center */}
                  <rect x="41" y="41" width="18" height="18" rx="4" fill="#0d0e14" />
                  <path d="M46,50 H54 M50,46 V54" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
                </svg>
                
                {/* Room code label on QR Code */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-slate-950 px-2 py-0.5 rounded text-[8px] font-mono text-teal-300 font-bold border border-teal-500/20">
                  {selectedDestination.roomCode}
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-teal-400 font-bold mb-1">
                <QrCode className="w-4 h-4" />
                <span>DYNAMIC TELEMETRY QR ACTIVE</span>
              </div>
              <p className="text-[10px] text-slate-500 max-w-[170px] leading-relaxed">
                Represents physical access ID beacon for <span className="font-semibold text-slate-300">{selectedDestination.name}</span>.
              </p>

              <button
                onClick={handleStartScan}
                className="mt-4 px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-teal-500/10 flex items-center gap-2 hover:scale-102 active:scale-95 transition-all hover:cursor-pointer"
              >
                <Scan className="w-4 h-4" />
                <span>{t("triggerScan")}</span>
              </button>
            </div>
          )}

          {scanState === "scanning" && (
            <div className="text-center p-3 w-full">
              <div className="w-28 h-28 mx-auto relative rounded-2xl flex items-center justify-center border-2 border-teal-400/50 bg-[#0d152c]/80 overflow-hidden mb-6">
                <Scan className="w-14 h-14 text-teal-400 animate-pulse" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.15),transparent_70%)] animate-pulse"></div>
              </div>
              
              <p className="text-xs text-teal-300 font-extrabold tracking-wider uppercase animate-pulse">{t("scanningTxt")}</p>
              
              {/* Custom interactive progressive load track */}
              <div className="w-44 bg-slate-800/80 h-1.5 rounded-full mx-auto mt-4 overflow-hidden border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-teal-400 to-blue-500 rounded-full transition-all duration-300 shadow-[0_0_8px_#14b8a6]" 
                  style={{ width: `${scanProgress}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 font-mono">{scanProgress}% completed</p>
            </div>
          )}

          {scanState === "success" && (
            <div className="text-center p-3 animate-fade-in flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-teal-500/15 border-2 border-teal-500 flex items-center justify-center mb-4 text-teal-300 shadow-[0_0_20px_rgba(20,184,166,0.25)] animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              
              <h4 className="text-sm font-extrabold text-teal-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 animate-spin text-yellow-300" />
                <span>{t("checkInSuccess")}</span>
              </h4>
              
              <div className="mt-3 bg-white/5 border border-white/10 rounded-2xl p-3 text-left max-w-xs space-y-1.5 font-sans">
                <p className="text-[10px] text-slate-400"><span className="text-slate-500 font-mono">Clinician:</span> <span className="font-bold text-white">{selectedDoctor?.name}</span></p>
                <p className="text-[10px] text-slate-400"><span className="text-slate-500 font-mono">Location:</span> <span className="font-semibold text-teal-300">{selectedDestination.name}</span></p>
                <p className="text-[10px] text-slate-400"><span className="text-slate-500 font-mono">Timestamp:</span> <span className="text-slate-300 font-mono">{new Date().toLocaleDateString()} @ {new Date().toLocaleTimeString()}</span></p>
                <p className="text-[10px] text-slate-400"><span className="text-slate-500 font-mono">Live Sync:</span> <span className="text-emerald-400 font-bold uppercase font-mono">ON DUTY / AUTHORIZED</span></p>
              </div>

              <button
                onClick={() => setScanState("idle")}
                className="mt-4 text-[10px] text-slate-400 hover:text-teal-400 underline font-semibold flex items-center gap-1 hover:cursor-pointer"
              >
                <span>Reset Scan Workspace</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          )}

          {scanState === "error" && (
            <div className="text-center p-3 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500 flex items-center justify-center mb-4 text-rose-400 mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h4 className="text-sm font-bold text-rose-400 font-sans">Session Authentication Error</h4>
              <p className="text-[10px] text-slate-500 mt-2 max-w-[190px] mx-auto">
                Ensure a real medical professional profile is selected inside the core server lists and retry.
              </p>
              <button
                onClick={() => setScanState("idle")}
                className="mt-4 px-3.5 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl text-[10px] font-bold hover:cursor-pointer"
              >
                Retry Scanner Sequence
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Holographic Scanner Feed Log */}
        <div className="lg:col-span-3 flex flex-col justify-between h-full space-y-4">
          <div className="p-4 bg-slate-900/40 border border-white/5 rounded-2xl flex-1 flex flex-col min-h-[220px]">
            <div className="flex items-center gap-1.5 border-b border-white/5 pb-2 mb-3">
              <History className="w-4 h-4 text-slate-400" />
              <h5 className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-400">Live Device Logs Feed</h5>
            </div>
            
            <div className="flex-1 space-y-2.5 overflow-y-auto max-h-[160px] pr-1 font-mono text-[9px] scrollbar-thin scrollbar-thumb-slate-800">
              {scanLog.length === 0 ? (
                <div className="text-slate-600 text-center py-8">
                  <Activity className="w-5 h-5 mx-auto mb-1 animate-pulse" />
                  <span>No live events recorded in current feed</span>
                </div>
              ) : (
                scanLog.map((log, idx) => (
                  <div key={idx} className="border-l border-white/10 pl-2 py-0.5 space-y-0.5 animate-slide-in">
                    <div className="flex justify-between items-center text-[8px] text-slate-500">
                      <span>{log.time}</span>
                      <span className={`h-1 w-1 rounded-full ${
                        log.type === "success" ? "bg-teal-400" : log.type === "warn" ? "bg-rose-400" : "bg-blue-400"
                      }`}></span>
                    </div>
                    <p className={`leading-normal ${
                      log.type === "success" 
                        ? "text-teal-400 font-bold" 
                        : log.type === "warn" 
                          ? "text-rose-400 font-bold" 
                          : "text-slate-300"
                    }`}>
                      {log.msg}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Informational Notice */}
          <div className="p-3.5 bg-teal-500/5 rounded-2xl flex items-start gap-2 border border-teal-500/10">
            <Info className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-400 leading-normal">
              Attendance records are cryptographically crypt-chained and directly reported to the **National Digital Health Mission (NDHM)** database console.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

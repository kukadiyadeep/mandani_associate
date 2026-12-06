import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "./lib/supabase";
import {
  Menu, X, ChevronDown, ChevronRight, Check, CheckCircle2, Upload, Phone, Mail,
  MapPin, Clock, Star, Wallet, Home as HomeIcon, Briefcase, GraduationCap, Car,
  Building2, Calculator, Shield, Users, FileCheck, Clock3, HeartHandshake,
  ArrowRight, TrendingUp, Search, LayoutDashboard, Bell, LogOut, FileText,
  User, Settings, HelpCircle, BarChart3, SlidersHorizontal, Landmark,
  MessageCircle, ArrowLeft, UploadCloud, AlertTriangle, ChevronUp, Layers, Hourglass, ChevronLeft,
  Facebook, Instagram, Send, IndianRupee, Share2, Zap, Scale, ExternalLink, Sun, Sparkles, Award
} from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RTooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";

/* ----------------------------- Design tokens ----------------------------- */
const NAVY = "#0B1F3A";      // primary navy
const NAVY_2 = "#122A4D";    // secondary navy
const TEAL = "#E2C16B";      // gold light (replaces teal)
const TEAL_DARK = "#B8862C"; // gold dark (replaces teal dark)
const GOLD = "#B8842E";      // disclaimer accent
const MIST = "#F4F7FA";

const GOLD_LIGHT = "#E2C16B";
const GOLD_DARK = "#B8862C";
const LUXURY_TEXT = "#D9D9D6";
const fmtINR = (n) => {
  if (n === null || n === undefined || isNaN(n)) return "₹0";
  return "₹" + Math.round(n).toLocaleString("en-IN");
};

/* ------------------------------- Mock data -------------------------------- */
const LOAN_CATEGORIES = [
  { id: "home", name: "Home Loan", icon: HomeIcon, rate: "7% – 10%",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
    points: ["Home purchase", "Home construction", "Home renovation"],
    eligibility: ["Age: 21-65 years", "Salaried/Self-employed", "Min. income: ₹25k/mo", "Stable work history"] },
  { id: "machinery", name: "Machinery Loan", icon: Settings, rate: "7% – 13%",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    points: ["Industrial equipment", "Medical machinery", "Manufacturing tools"],
    eligibility: ["Business age: New Firm or Old Firm", "Profitable for last 2 yrs", "Good credit score", "MSME registration preferred"] },
  { id: "business", name: "Business Loan", icon: Briefcase, rate: "8% – 17%",
    img: "/buissness.png",
    points: ["Business expansion", "Working capital", "Equipment financing"],
    eligibility: ["Min. turnover: ₹20L", "Business age: 2+ years", "ITR for last 2 yrs", "Office ownership proof"] },
  { id: "lap", name: "Mortgage Loan / Loan Against Property", icon: Building2, rate: "7.5% – 14%",
    img: "/morgage.png",
    points: ["Property-backed financing", "Business/personal requirements"],
    eligibility: ["Ownership of property", "Clear property titles", "Age: 21-70 years", "Repayment capacity"] },
  { id: "personal", name: "CC / OD", icon: Wallet, rate: "7.5% – 15%",
       img: "https://images.unsplash.com/photo-1589758438368-0ad531db3366?auto=format&fit=crop&w=800&q=80",
    points: [  "Working capital facility","Flexible cash withdrawal","Business cash-flow support"],
    eligibility: ["Business age: 2+ years", "GST registration", "Regular bank conduct", "Min. turnover 1 Cr+"] },
  { id: "education", name: "Education Loan", icon: GraduationCap, rate: "6% – 10%",
      img: "/edu.jpg",
    points: ["Higher education", "Domestic & international studies","Flexible cash withdrawal"],
    eligibility: ["Indian nationality", "Confirmed admission", "Co-applicant required", "Valid course details"] },
];


const PROVIDERS = [
  { id: 1, name: "Apex Finance", type: "CC / OD", rate: 10.5, maxAmount: "₹25,00,000", tenure: "1 – 5 yrs", fee: "Up to 2%" },
  { id: 2, name: "Northbridge Bank", type: "Home Loan", rate: 8.4, maxAmount: "₹5,00,00,000", tenure: "Up to 30 yrs", fee: "0.5%" },
  { id: 3, name: "Horizon NBFC", type: "Business Loan", rate: 12.0, maxAmount: "₹1,00,00,000", tenure: "1 – 7 yrs", fee: "Up to 2.5%" },
  { id: 4, name: "Meridian Capital", type: "Education Loan", rate: 9.25, maxAmount: "₹75,00,000", tenure: "Up to 15 yrs", fee: "Nil – 1%" },
  { id: 5, name: "Coastal Credit", type: "Machinery Loan", rate: 11.5, maxAmount: "₹50,00,000", tenure: "1 – 8 yrs", fee: "Up to 1%" },
  { id: 6, name: "Summit Trust", type: "Mortgage Loan / Loan Against Property", rate: 9.5, maxAmount: "₹3,00,00,000", tenure: "Up to 15 yrs", fee: "Up to 1.5%" },
  { id: 7, name: "Apex Finance", type: "Home Loan", rate: 8.6, maxAmount: "₹4,00,00,000", tenure: "Up to 25 yrs", fee: "0.5% – 1%" },
  { id: 8, name: "Northbridge Bank", type: "CC / OD", rate: 11.25, maxAmount: "₹20,00,000", tenure: "1 – 5 yrs", fee: "Up to 2%" },
];

const TESTIMONIALS = [
  { name: "Rahul Patel", text: "MANDANI ASSOCIATE helped me understand different personal loan options and guided me through the documentation process." },
  { name: "Priya Shah", text: "The EMI calculator was very useful and the consultant explained the process clearly." },
  { name: "Ankit Mehta", text: "I liked how transparent the team was about fees and timelines. No pressure, just clear guidance." },
];

const FAQS = [
  { q: "Is the consultation really free?", a: "Yes. Comparing lenders, explaining your options, and helping with paperwork costs you nothing — we're compensated by the bank once your loan is disbursed, not by you." },
  { q: "How many banks do you actually compare?", a: "We work with 30+ nationalized banks, private banks, and NBFCs across India, so you see real options side by side instead of just one branch's offer." },
  { q: "Do I need to visit your office in person?", a: "Not necessarily. Most of the process — from initial discussion to document collection — can be handled over call, WhatsApp, and email. Visit our Surat office only if you prefer to." },
  { q: "How long does loan approval usually take?", a: "It depends on the loan type, lender, and how quickly documents are ready — but because we pre-check your file before submission, most applications move faster than going directly to a bank." },
  { q: "What if my CIBIL score isn't great?", a: "We still recommend talking to us. Different lenders have different eligibility criteria, and in many cases we can guide you on what to fix first or match you with a lender suited to your profile." },
  { q: "Which areas do you serve?", a: "Based in Surat, we provide physical consulting here and serve clients across Gujarat remotely — including Vadodara, Ahmedabad, Rajkot, and other cities." },
];

const WHY_US = [
  { icon: Users, title: "Expert Guidance", text: "Experienced loan consultants help you understand the options available to you." },
  { icon: SlidersHorizontal, title: "Multiple Loan Options", text: "Explore personal, home, business, education, vehicle and property-backed loans in one place." },
  { icon: Shield, title: "Transparent Process", text: "We clearly explain fees, eligibility criteria, and documentation before you proceed." },
  { icon: Clock3, title: "Fast Assistance", text: "Get a prompt response from our loan consultants on your enquiry." },
  { icon: FileCheck, title: "Secure Documents", text: "Your information and uploaded documents are handled with strict confidentiality." },
  { icon: HeartHandshake, title: "Personalized Support", text: "Guidance tailored to your income, goals, and repayment comfort." },
];

const PROCESS_STEPS = [
  { n: "01", title: "Tell Us Your Requirement", text: "Share what you need the loan for and how much you're looking to borrow." },
  { n: "02", title: "Check Your Options", text: "Compare indicative rates and explore loan types suited to your profile." },
  { n: "03", title: "Submit Your Application", text: "Fill out the application and upload the required documents securely." },
  { n: "04", title: "Get Assistance Through the Process", text: "A consultant guides you from submission through to disbursement." },
];

const STATUS_FLOW = ["Submitted", "Documents Under Review", "Eligibility Verification", "Lender Review", "Approved", "Disbursed"];

const STATUS_BADGE_STYLES = {
  Submitted: { bg: "#EAF2FF", fg: "#1D4E89" },
  "Under Review": { bg: "#FFF6E5", fg: "#946200" },
  "Documents Required": { bg: "#FFF0E5", fg: "#9A4B10" },
  Approved: { bg: "#FEF3C7", fg: "#B8862C" },
  Rejected: { bg: "#FDEAEA", fg: "#B3261E" },
  Disbursed: { bg: "#EAF7EA", fg: "#2E7D32" },
};

const SEED_APPLICATIONS = [
  { id: "MA10023456", name: "Demo Applicant", mobile: "9876543210", loanType: "Personal Loan", amount: 500000, status: "Under Review", consultant: "S. Rao", date: "2026-08-02" },
  { id: "MA10023199", name: "Sample User", mobile: "9123456780", loanType: "Home Loan", amount: 3500000, status: "Documents Required", consultant: "A. Nair", date: "2026-07-28" },
];

const REQUIRED_DOCS = [
  { key: "pan", label: "PAN Card" },
  { key: "id", label: "Aadhaar / ID Proof" },
  { key: "address", label: "Address Proof" },
  { key: "salary", label: "Salary Slips or last 3 years ITR and Audit report" },
  { key: "bank", label: "Bank Statement" },
  { key: "itr", label: "ITR" },
];

const BANK_PARTNERS = [
  // Government Banks
  { name: "SBI", color: "#28AAE1", bg: "#F0F9FF", type: "Government Banks", logo:"/sbi.png" },
  { name: "Bank of Baroda", color: "#F04E23", bg: "#FFF1F1", type: "Government Banks", logo: "/bank of baroda.png"},
  { name: "PNB", color: "#F04E23", bg: "#FFF1F1", type: "Government Banks", logo: "/pnbbank.png"},
  { name: "Canara Bank", color: "#00539C", bg: "#F0F7FF", type: "Government Banks", logo: "/canarabank.png" },
  { name: "Central Bank of India", color: "#005BA1", bg: "#F0F6FB", type: "Government Banks", logo: "/centralbank.png" },
  { name: "Union Bank", color: "#005191", bg: "#F0F4FF", type: "Government Banks", logo: "/union.png" },
  { name: "Bank of India", color: "#F04E23", bg: "#FFF1F1", type: "Government Banks", logo: "/bankofindia.png" },
  { name: "UCO BANK", color: "#0067A5", bg: "#F0F7FF", type: "Government Banks", logo: "/uco.jfif" },
  { name: "Surat District Bank", color: "#00833E", bg: "#F0FFF4", type: "Government Banks", logo: "/suratdistrictbank.png" },

  // Private Banks
  { name: "HDFC Bank", color: "#1C3F94", bg: "#F0F4FF", type: "Private Banks", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/HDFC_Bank_Logo.svg/1280px-HDFC_Bank_Logo.svg.png" },
  { name: "ICICI Bank", color: "#F58220", bg: "#FFF7ED", type: "Private Banks", logo: "/icici.png"},
  { name: "Axis Bank", color: "#97144D", bg: "#FDF2F7", type: "Private Banks", logo: "/axisbank.png" },
  { name: "Kotak Bank", color: "#EE1C25", bg: "#FEF2F2", type: "Private Banks", logo: "/kotak.png"},
  { name: "IDFC First", color: "#922724", bg: "#FDF2F2", type: "Private Banks", logo: "/idfc.png" },
  { name: "Yes Bank", color: "#005EB8", bg: "#EFF6FF", type: "Private Banks", logo: "/yes.png" },
  { name: "RBL Bank", color: "#005596", bg: "#F0F6FB", type: "Private Banks", logo: "/rbl.png" },
  { name: "Bandhan Bank", color: "#0072BB", bg: "#F0F7FF", type: "Private Banks", logo: "/download.png" },
  { name: "IndusInd Bank", color: "#741618", bg: "#FDF2F2", type: "Private Banks", logo: "/indusald.png" },
  { name: "Surat People's Bank", color: "#005BA1", bg: "#EBF5FF", type: "Private Banks", logo: "/peoplebank.png" },
  { name: "Varachha Bank", color: "#E31E24", bg: "#FFF1F1", type: "Private Banks", logo: "/varacha.png" },

  // NBFCs
  { name: "Tata Capital", color: "#00A9E0", bg: "#F0FBFF", type: "NBFCs", logo: "/tatacapital.png" },
  { name: "Aditya Birla Capital", color: "#C61D23", bg: "#FFF2F2", type: "NBFCs", logo: "/adityabirla.png" },
  { name: "Bajaj Finserv", color: "#0072BB", bg: "#F0F7FF", type: "NBFCs", logo: "/bajaj.png" },
  { name: "AU Small Finance", color: "#652D90", bg: "#F7F2FF", type: "NBFCs", logo: "/ausmall.png" },
  { name: "Cholamandalam", color: "#005596", bg: "#F0F6FB", type: "NBFCs", logo: "/chola.png" },
  { name: "Muthoot Finance", color: "#E31E24", bg: "#FFF1F1", type: "NBFCs", logo: "/muthoot.png" },
  { name: "L&T Finance", color: "#00539C", bg: "#F0F7FF", type: "NBFCs", logo: "/l&t.png" },
];

const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    body: "MANDANI ASSOCIATE collects only the information needed to assess your loan enquiry and connect you with suitable lending partners, such as your contact details, income information, and supporting documents. We do not sell your personal data. Information is shared with lenders only with your consent, for the purpose of processing your enquiry. You may request access to, correction of, or deletion of your data at any time by contacting our support team."
  },
  terms: {
    title: "Terms & Conditions",
    body: "MANDANI ASSOCIATE is a loan consultancy and lead-generation platform, not a bank or lender. By using this website you agree that any interest rates, eligibility estimates, or approval likelihoods shown are indicative only. Final loan terms are decided solely by the lender after their own verification. MANDANI ASSOCIATE does not guarantee approval, disbursement, or any specific interest rate."
  },
  disclaimer: {
    title: "Disclaimer",
    body: "All interest rates, processing fees, tenures, and eligibility results displayed on this website are indicative and subject to change without notice. MANDANI ASSOCIATE is not a lender and does not guarantee loan approval, disbursement, or the accuracy of third-party lender information. Please verify all terms directly with the lender before accepting any offer."
  },
  cookie: {
    title: "Cookie Policy",
    body: "This website may use cookies to remember your preferences and improve your browsing experience. Cookies do not store sensitive financial information. You can control cookie preferences through your browser settings."
  },
  consent: {
    title: "Consent & Communication Policy",
    body: "By submitting an enquiry or application, you consent to being contacted by MANDANI ASSOCIATE consultants and, where relevant, our lending partners via phone, email, SMS, or WhatsApp regarding your enquiry. You may withdraw consent at any time by contacting our support team."
  },
};

/* ------------------------------- Utilities -------------------------------- */
function calcEMI(principal, annualRate, years) {
  const r = annualRate / 12 / 100;
  const n = years * 12;
  if (r === 0) return principal / n;
  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return emi;
}

function refNumber() {
  return "MA" + Date.now().toString().slice(-8);
}

/* ------------------------------ Small pieces ------------------------------ */
function Badge({ status }) {
  const s = STATUS_BADGE_STYLES[status] || { bg: "#EEE", fg: "#333" };
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
      style={{ backgroundColor: s.bg, color: s.fg }}>
      {status}
    </span>
  );
}

function CountUp({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end, duration, isVisible]);

  return <span ref={countRef}>{count.toLocaleString()}{suffix}</span>;
}

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-2 mb-3">
      <span className="h-px w-8" style={{ backgroundColor: TEAL }} />
      <span className="text-xs font-semibold tracking-[0.18em] uppercase" style={{ color: TEAL_DARK }}>{children}</span>
    </div>
  );
}

function DisclaimerNote({ children, compact }) {
  return (
    <div className={`flex items-start gap-2 rounded-xl border-2 ${compact ? "p-3" : "p-4"}`}
      style={{ borderColor: "#EAD9B8", backgroundColor: "rgba(252, 247, 236, 0.85)" }}>
      <AlertTriangle size={16} style={{ color: GOLD, marginTop: 2, flexShrink: 0 }} />
      <p className="text-xs leading-relaxed" style={{ color: "#7A5A1E" }}>{children}</p>
    </div>
  );
}

function PrimaryButton({ children, onClick, className = "", type = "button", full, disabled }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`${full ? "w-full" : ""} inline-flex items-center justify-center gap-2 px-6 py-2 rounded-xl font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      style={{ backgroundColor: TEAL, boxShadow: "0 8px 20px -8px rgba(184,134,46,0.35)" }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = TEAL_DARK}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = TEAL}>
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, className = "" }) {
  return (
    <button onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-6 py-2 rounded-xl font-semibold border-2 transition-colors duration-150 ${className}`}
      style={{ borderColor: NAVY, color: NAVY }}
      onMouseEnter={e => { e.currentTarget.style.backgroundColor = NAVY; e.currentTarget.style.color = "#fff"; }}
      onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = NAVY; }}>
      {children}
    </button>
  );
}

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold mb-1.5" style={{ color: NAVY }}>{label}</span>
      {children}
      {hint && <span className="block text-xs mt-1 text-slate-400">{hint}</span>}
    </label>
  );
}

const inputCls = "w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-700 outline-none transition-colors focus:border-amber-500 bg-white";

function AutoPlayVideo({ src, type = "video/mp4", className, style }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;

    const playVideo = () => {
      if (video.paused || video.ended) {
        const promise = video.play();
        if (promise !== undefined) {
          promise.catch(() => {});
        }
      }
    };

    playVideo();

    const handleEnded = () => {
      video.currentTime = 0;
      playVideo();
    };

    const handleTouch = () => {
      playVideo();
    };

    video.addEventListener("ended", handleEnded);
    window.addEventListener("touchstart", handleTouch);
    window.addEventListener("scroll", handleTouch);
    window.addEventListener("focus", playVideo);

    return () => {
      video.removeEventListener("ended", handleEnded);
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("scroll", handleTouch);
      window.removeEventListener("focus", playVideo);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      defaultMuted
      webkit-playsinline="true"
      onEnded={(e) => {
        e.currentTarget.currentTime = 0;
        e.currentTarget.play().catch(() => {});
      }}
      onPause={(e) => {
        if (!document.hidden && e.currentTarget.paused) {
          e.currentTarget.play().catch(() => {});
        }
      }}
      className={className}
      style={style}
    >
      <source src={src} type={type} />
    </video>
  );
}

function WelcomeScreen({ onComplete }) {
  useEffect(() => {
    const handleInteraction = () => onComplete();
    window.addEventListener("keydown", handleInteraction);
    window.addEventListener("mousemove", handleInteraction);
    window.addEventListener("wheel", handleInteraction);
    window.addEventListener("touchstart", handleInteraction);

    const timer = setTimeout(onComplete, 4500);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleInteraction);
      window.removeEventListener("mousemove", handleInteraction);
      window.removeEventListener("wheel", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.1,
        transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
      }}
      className="fixed inset-0 z-[1000] bg-[#0B1F3A] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <AutoPlayVideo
        src="/welcome video.mov"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-40"
      />

      {/* 3D Rotating Logo Container */}
      <div className="relative mb-12" style={{ perspective: "1200px" }}>
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 sm:w-40 sm:h-40 relative flex items-center justify-center"
        >
          {/* Glowing Aura */}
          <div className="absolute inset-0 bg-[#E2C16B]/20 blur-[60px] rounded-full animate-pulse" />

          <div className="bg-white rounded-3xl p-4 shadow-[0_0_50px_rgba(226,193,107,0.3)] border-2 border-[#E2C16B]/50 overflow-hidden">
            <img
              src="/mandanilogo.png"
              className="w-full h-full object-contain"
              alt="Mandani Logo"
            />
          </div>
        </motion.div>
      </div>

      {/* Branded Text */}
      <div className="text-center px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-white font-display text-2xl sm:text-3xl md:text-5xl font-bold uppercase mb-3 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] leading-tight"
        >
          Mandani Associate
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-[#E2C16B] text-[9px] sm:text-xs font-black tracking-[0.3em] sm:tracking-[0.4em] uppercase"
        >
          Architecting Your Financial Future
        </motion.p>
      </div>


      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `radial-gradient(${GOLD_LIGHT} 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A] via-transparent to-[#0B1F3A] pointer-events-none" />
    </motion.div>
  );
}

/* ================================ APP ==================================== */
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState("home");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [applications, setApplications] = useState(SEED_APPLICATIONS);
  const [legalType, setLegalType] = useState("privacy");
  const [applyPrefill, setApplyPrefill] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [selectedLoanId, setSelectedLoanId] = useState(null);

  const [isDesktopMode, setIsDesktopMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const loanId = params.get('loan');
    if (loanId) {
      setSelectedLoanId(loanId);
      setView("loan-details");
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="viewport"]');
    if (meta) {
      meta.setAttribute('content', isDesktopMode ? 'width=1280' : 'width=device-width, initial-scale=1.0');
    }
  }, [isDesktopMode]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const seoData = {
      home: {
        title: "MANDANI ASSOCIATE | Best Loan Consultant in Surat",
        desc: "MANDANI ASSOCIATE is Surat's leading loan consultancy in Varachha. Compare 30+ banks for Home Loans, Business Loans, Machinery Loans, LAP, CC/OD & Govt. Subsidies with zero extra fees."
      },
      subsidy: {
        title: "MANDANI ASSOCIATE | Gujarat MSME & Solar Loan Subsidies in Surat",
        desc: "Get expert guidance on Viksit Gujarat Industrial Policy 2026, MSME Machinery Subsidies, PMAY Home Loan Subsidies & Commercial Solar Loans in Surat."
      },
      emi: {
        title: "MANDANI ASSOCIATE | Loan EMI Calculator Surat",
        desc: "Free interactive Loan EMI Calculator for Surat residents. Calculate monthly EMI, total interest, and month-by-month repayment schedule instantly."
      },
      eligibility: {
        title: "MANDANI ASSOCIATE | Check Loan Eligibility Surat",
        desc: "Check your home, business, or machinery loan eligibility in Surat instantly based on your income and existing obligations."
      },
      apply: {
        title: "MANDANI ASSOCIATE | Apply for Loan Online Surat",
        desc: "Submit your online loan application in Surat. Upload documents securely and get fast bank sanction assistance."
      },
      about: {
        title: "MANDANI ASSOCIATE | About Us - Trusted Financial Consultancy Surat",
        desc: "Mandani Associate is Surat's premier loan consultancy firm with 10+ years experience and 5,000+ satisfied clients across Gujarat."
      },
      documents: {
        title: "MANDANI ASSOCIATE | Required Loan Documents Checklist Surat",
        desc: "Complete required document checklist for Home Loans, Machinery Loans, LAP, and Working Capital CC/OD in Surat."
      },
      cibil: {
        title: "MANDANI ASSOCIATE | Free CIBIL Score Check & Guidance Surat",
        desc: "Check your CIBIL score for free and get expert advice on improving your credit rating for fast loan approvals in Surat."
      },
      track: {
        title: "MANDANI ASSOCIATE | Track Loan Application Status",
        desc: "Track your loan application progress in real-time with MANDANI ASSOCIATE."
      },
      legal: {
        title: "MANDANI ASSOCIATE | Legal Terms & Privacy Policy Surat",
        desc: "Privacy Policy, Terms & Conditions, and Disclaimer for MANDANI ASSOCIATE Surat."
      }
    };

    const current = seoData[view] || seoData.home;
    document.title = current.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", current.desc);
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", current.desc);

    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [view]);

  const goHomeAndScroll = (id) => {
    setView("home");
    setMobileNavOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const navTo = (v) => { setView(v); setMobileNavOpen(false); };

  const startApplication = (loanType) => {
    setApplyPrefill(loanType || null);
    setView("apply");
  };

  const addApplication = (app) => setApplications(prev => [app, ...prev]);
  const updateApplicationStatus = (id, status) =>
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));

  return (
    <div className="font-body min-h-screen bg-white text-slate-700 " style={{ "--navy": NAVY }}>
      <AnimatePresence>
        {isLoading && <WelcomeScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700;800&display=swap');
        .font-display{ font-family:'Fraunces', Georgia, serif; }
        .font-body{ font-family:'Inter', system-ui, sans-serif; }
        .recharts-wrapper, .recharts-surface, .recharts-sector, .recharts-pie-sector { outline: none !important; }
        input[type=range]{ -webkit-appearance:none; appearance:none; height:8px; border-radius:999px; background:#E2E8F0; }
        input[type=range]::-webkit-slider-thumb{ -webkit-appearance:none; appearance:none; width:22px; height:22px; border-radius:999px; background:#F59E0B; border:4px solid white; box-shadow:0 2px 8px rgba(0,0,0,0.3); cursor:pointer; margin-top:-7px; opacity:1 !important; }
        input[type=range]::-moz-range-thumb{ width:22px; height:22px; border-radius:999px; background:#F59E0B; border:4px solid white; box-shadow:0 2px 8px rgba(0,0,0,0.3); cursor:pointer; opacity:1 !important; }
        .card-hover{ transition: transform .2s ease, box-shadow .2s ease; }
        .card-hover:hover{ transform: translateY(-4px); box-shadow: 0 20px 30px -18px rgba(11,31,58,0.25); }
        @keyframes fadeUp{ from{opacity:0; transform:translateY(14px);} to{opacity:1; transform:translateY(0);} }
        /* ===== SMOOTH SCROLL REVEAL ===== */

        .scroll-reveal {
          opacity: 0;
          transform: translateY(70px);
          transition:
            opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }

        .scroll-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .scroll-left {
          opacity: 0;
          transform: translateX(-30px);
          transition:
            opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }

        .scroll-left.is-visible {
          opacity: 1;
          transform: translateX(0);
        }

        .scroll-right {
          opacity: 0;
          transform: translateX(30px);
          transition:
            opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }

        .scroll-right.is-visible {
          opacity: 1;
          transform: translateX(0);
        }

        @media (max-width: 768px) {
          .scroll-left,
          .scroll-right {
            transform: translateY(50px);
          }

          .scroll-left.is-visible,
          .scroll-right.is-visible {
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .scroll-reveal,
          .scroll-left,
          .scroll-right {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 10s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
        @keyframes bounceSubtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-subtle {
          animation: bounceSubtle 3s ease-in-out infinite;
        }
        @keyframes bounceSubtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-subtle {
          animation: bounceSubtle 3s ease-in-out infinite;
        }
        @media print {
          body, html, #root {
            margin: 0 !important;
            padding: 0 !important;
            height: auto !important;
            overflow: visible !important;
          }
          header, footer, .print\\:hidden {
            display: none !important;
          }
          main {
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>

      <div className={`print:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0B1F3A]/95 shadow-xl" : ""}`}>
        <TopStrip />
        <Header scrolled={scrolled} view={view} navTo={navTo} goHomeAndScroll={goHomeAndScroll} startApplication={startApplication}
          mobileNavOpen={mobileNavOpen} setMobileNavOpen={setMobileNavOpen}
          isDesktopMode={isDesktopMode} setIsDesktopMode={setIsDesktopMode} />
      </div>

      <div className="print:hidden">
        <FloatingContactBar />
        <SmartChatBot />
      </div>

      <main>
        {view === "home" && <HomeView navTo={navTo} startApplication={startApplication} goHomeAndScroll={goHomeAndScroll} />}
        {view === "track" && <TrackerView navTo={navTo} />}
        {view === "subsidy" && <SubsidyView navTo={navTo} startApplication={startApplication} goHomeAndScroll={goHomeAndScroll} />}
        {view === "emi" && <EMICalculatorView startApplication={startApplication} goHomeAndScroll={goHomeAndScroll} navTo={navTo} />}
        {view === "eligibility" && <EligibilityView navTo={navTo} startApplication={startApplication} goHomeAndScroll={goHomeAndScroll} />}
        {view === "apply" && <ApplyView prefill={applyPrefill} addApplication={addApplication} navTo={navTo} />}
        {view === "about" && <AboutView navTo={navTo} goHomeAndScroll={goHomeAndScroll} />}
        {view === "documents" && <DocumentsView navTo={navTo} goHomeAndScroll={goHomeAndScroll} setSelectedLoanId={setSelectedLoanId} />}
        {view === "loan-details" && <LoanDetailsView loanId={selectedLoanId} navTo={navTo} />}
        {view === "cibil" && <CibilScoreView navTo={navTo} startApplication={startApplication} goHomeAndScroll={goHomeAndScroll} />}
        {view === "legal" && <LegalView type={legalType} setType={setLegalType} />}
      </main>

      <div className="print:hidden">
        <Footer navTo={navTo} goHomeAndScroll={goHomeAndScroll} setLegalType={setLegalType} />
      </div>
    </div>
  );
}

/* ------------------------------- Smart Bot -------------------------------- */
function SmartChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [options, setOptions] = useState([]);
  const [currentStep, setCurrentStep] = useState("start");
  const chatRef = useRef(null);
  const inputRef = useRef(null);

  const botResponses = {
    start: {
      text: "Namaste! 🙏 I'm your MANDANI ASSOCIATE AI Assistant. How can I help you achieve your financial goals today?",
      options: [
        { label: "Check Loan Eligibility", next: "eligibility" },
        { label: "Reduce Current Interest", next: "savings" },
        { label: "View Loan Types", next: "loans" },
        { label: "Talk to Human Expert", next: "expert" }
      ]
    },
    eligibility: {
      text: "Great! To give you an estimate, what is your monthly income?",
      options: [
        { label: "Below ₹25k", next: "low_income" },
        { label: "₹25k - ₹50k", next: "contact_form" },
        { label: "Above ₹50k", next: "contact_form" }
      ]
    },
    low_income: {
      text: "For income below ₹25k, eligibility depends on the lender. Would you like our expert to call you and find a match?",
      options: [
        { label: "Yes, Call Me", next: "contact_form" },
        { label: "No, Back to Main", next: "start" }
      ]
    },
    savings: {
      text: "Smart move! 📉 We can help you transfer your loan to a lower ROI. Are you paying more than 9% interest currently?",
      options: [
        { label: "Yes, I'm paying more", next: "contact_form" },
        { label: "Not sure", next: "contact_form" }
      ]
    },
    loans: {
      text: "We specialize in Home, Business, Machinery, and Mortgage loans with 30+ banks. Which one interests you?",
      options: LOAN_CATEGORIES.map(c => ({ label: c.name, next: "contact_form" }))
    },
    expert: {
      text: "Our experts are available from 10 AM to 7 PM. Leave your number and we will call you within 15 minutes.",
      options: [
        { label: "Leave My Number", next: "contact_form" }
      ]
    },
    contact_form: {
      text: "Perfect! Please share your 10-digit mobile number so I can assign a senior consultant to your file.",
      isInput: true
    },
    final: {
      text: "Thank you! Your request is registered. A Mandani Associate expert will contact you shortly. Have a great day! ✨",
      options: [{ label: "Restart Chat", next: "start" }]
    }
  };

  const triggerBot = async (key) => {
    setIsTyping(true);
    setOptions([]);
    setCurrentStep(key);
    await new Promise(r => setTimeout(r, 1000));

    const response = botResponses[key];
    setMessages(prev => [...prev, { text: response.text, sender: "bot" }]);
    setIsTyping(false);

    if (response.options) {
      setOptions(response.options);
    }
    if (response.isInput) {
      setOptions([{ label: "Submit Number", type: "input" }]);
    }
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      triggerBot("start");
    }
  }, [isOpen]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleOptionClick = (option) => {
    setMessages(prev => [...prev, { text: option.label, sender: "user" }]);
    triggerBot(option.next || "contact_form");
  };

  const handleSendText = async () => {
    const text = inputRef.current?.value.trim();
    if (!text) return;
    inputRef.current.value = "";
    setMessages(prev => [...prev, { text: text, sender: "user" }]);

    // Logic to save to Supabase if it looks like a phone number or if we are at contact_form step
    if (currentStep === "contact_form" || text.match(/^\d{10}$/)) {
      try {
        // Collect chat history for context
        const history = messages.map(m => `${m.sender}: ${m.text}`).join(" | ");

        await supabase
          .from("loan_requests") // Using existing table
          .insert([{
            full_name: "ChatBot Lead",
            phone: text.match(/\d{10}/)?.[0] || "No number",
            message: `Chat History: ${history.slice(-400)} | User Input: ${text}`,
            loan_type: "Other",
            city: "Surat",
            terms_accepted: true
          }]);
      } catch (err) {
        console.error("ChatBot Supabase Error:", err);
      }
      triggerBot("final");
    } else if (text.toLowerCase().includes("loan") || text.toLowerCase().includes("eligibility")) {
      triggerBot("eligibility");
    } else if (text.toLowerCase().includes("interest") || text.toLowerCase().includes("save")) {
      triggerBot("savings");
    } else {
      triggerBot("contact_form");
    }
  };

  return (
    <div className="fixed left-6 bottom-8 z-[100] font-body">
      {/* Bot Window */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 100 }}
        animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.8, y: isOpen ? 0 : 100 }}
        className={`absolute bottom-20 left-0 w-[320px] sm:w-[360px] h-[500px] bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden flex flex-col pointer-events-${isOpen ? 'auto' : 'none'}`}
      >
        {/* Header */}
        <div className="bg-[#0B1F3A] p-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border-2 border-white/20 overflow-hidden">
                <img src="/mandanilogo.png" className="w-14 h-14 object-contain" alt="Bot Logo" />
              </div>
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#0B1F3A]" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wide">MANDANI ASSOCIATE</p>
              <p className="text-[10px] text-green-400 font-medium">Active Assistant 24/7</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
            <ChevronDown />
          </button>
        </div>

        {/* Messages */}
        <div ref={chatRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
          {messages.map((m, i) => (
            <motion.div
              initial={{ opacity: 0, x: m.sender === 'bot' ? -10 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              key={i}
              className={`flex ${m.sender === 'bot' ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                m.sender === 'bot'
                  ? 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                  : 'bg-[#0B1F3A] text-white rounded-tr-none'
              }`}>
                {m.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-100 flex gap-1">
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        {/* Interactive Footer */}
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex flex-wrap gap-2 mb-3">
            {options.filter(opt => opt.type !== 'input').map((opt, i) => (
              <button
                key={i}
                onClick={() => handleOptionClick(opt)}
                className="bg-amber-50 text-amber-700 border border-amber-200/50 px-4 py-2 rounded-xl text-xs font-bold hover:bg-amber-100 transition-all active:scale-95"
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              ref={inputRef}
              placeholder="Type your answer..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-amber-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSendText();
                }
              }}
            />
            <button
              onClick={handleSendText}
              className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
            >
               <Send size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 active:scale-95 group relative ${isOpen ? 'bg-slate-900 rotate-90' : 'bg-white border-2 border-amber-500 hover:scale-110 animate-bounce-subtle'}`}
      >
        {isOpen ? <X size={24} className="text-white" /> : <img src="/mandanilogo.png" className="w-10 h-10 object-contain p-1" alt="Chat Logo" />}
        {!isOpen && (
          <div className="absolute right-full mr-4 bg-slate-900 text-white text-[10px] font-bold py-2 px-3 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest pointer-events-none">
            24/7 AI Advisor
          </div>
        )}
      </button>
    </div>
  );
}

/* ------------------------------- Tracker ---------------------------------- */
function TrackerView({ navTo }) {
  const [searchId, setSearchId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchId) return;
    setLoading(true);

    // Simulate DB search
    await new Promise(r => setTimeout(r, 1200));

    const mockApp = {
      id: searchId,
      name: "User Name",
      status: "Verified", // This would be fetched from Supabase: "Submitted", "Verified", "Sanctioned", or "Disbursed"
      lastUpdate: new Date().toLocaleDateString(),
      note: "Your documents have been verified by our senior consultant. Your file is now being logged with our partner banks for final approval.",
      consultant: "S. Rao"
    };

    setResult(mockApp);
    setLoading(false);
  };

  const steps = [
    { label: "Submitted", key: "Submitted" },
    { label: "Verified", key: "Verified" },
    { label: "Sanctioned", key: "Sanctioned" },
    { label: "Disbursed", key: "Disbursed" }
  ];

  const getCurrentStepIndex = (status) => {
    if (status === "Disbursed") return 3;
    if (status === "Sanctioned") return 2;
    if (status === "Verified") return 1;
    return 0;
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionEyebrow>Live Tracker</SectionEyebrow>
          <h2 className="text-4xl font-display font-bold text-[#0B1F3A] mb-4">Track Your Application</h2>
          <p className="text-slate-500 max-w-lg mx-auto font-medium">Enter your Reference ID or Mobile Number to check real-time progress.</p>
        </div>

        <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-16 relative">
          <input
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter ID (e.g. MA10023456)"
            className="w-full h-16 rounded-2xl border-2 border-slate-200 pl-6 pr-40 text-lg font-bold text-[#0B1F3A] outline-none focus:border-amber-500 shadow-xl transition-all"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 px-8 rounded-xl bg-[#0B1F3A] text-[#E2C16B] font-bold uppercase tracking-widest text-xs hover:bg-slate-800 transition-colors shadow-lg disabled:opacity-50"
          >
            {loading ? "Searching..." : "Track Now"}
          </button>
        </form>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-2xl p-8 sm:p-12"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-12 border-b border-slate-100 pb-12">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Application ID</p>
                <h3 className="text-2xl font-bold text-[#0B1F3A]">{result.id}</h3>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Assigned Advisor</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                    <User size={20} />
                  </div>
                  <p className="font-bold text-[#0B1F3A]">{result.consultant}</p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative mb-16 px-4">
              <div className="absolute top-4 left-0 right-0 h-1 bg-slate-100 hidden sm:block" />
              <div className="relative flex flex-col sm:flex-row justify-between gap-8 sm:gap-0">
                {steps.map((s, i) => {
                  const active = i <= getCurrentStepIndex(result.status);
                  const current = i === getCurrentStepIndex(result.status);
                  return (
                    <div key={i} className="flex-1 flex flex-row sm:flex-col items-center gap-4 sm:gap-0 relative z-10">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors border-4 border-white shadow-xl ${
                        active ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-400'
                      }`}>
                        {active ? <Check size={14} /> : i + 1}
                      </div>
                      <p className={`mt-0 sm:mt-4 text-[10px] font-black uppercase tracking-widest text-center ${
                        active ? 'text-amber-600' : 'text-slate-400'
                      }`}>
                        {s.label}
                      </p>
                      {current && (
                        <span className="absolute -top-12 px-3 py-1 bg-[#0B1F3A] text-white text-[8px] font-bold rounded-md whitespace-nowrap animate-bounce hidden sm:block">
                          ACTIVE STAGE
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Admin Note Box */}
            <div className="bg-amber-50/50 rounded-3xl p-6 border-2 border-amber-100/50">
              <div className="flex items-center gap-3 mb-4">
                <Shield size={18} className="text-amber-600" />
                <h4 className="text-xs font-black text-amber-800 uppercase tracking-widest">Admin Feedback</h4>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed italic">"{result.note}"</p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
               <button className="flex-1 bg-[#0B1F3A] text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group">
                 <MessageCircle size={18} fill="currentColor" /> Chat with Consultant
               </button>
               <button className="flex-1 border-2 border-slate-200 text-slate-700 font-bold py-4 rounded-2xl hover:bg-slate-50 transition-all">
                 Download Status Report
               </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------- Top strip -------------------------------- */
function FloatingContactBar() {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { icon: Phone, href: "tel:+919979043073", color: "bg-blue-600", label: "Call Us" },
    {
      icon: MessageCircle,
      href: "https://wa.me/919979043073?text=Hi%20Mandani%20Associate,%20I%20want%20a%20loan.%20Can%20you%20please%20guide%20me?",
      color: "bg-green-500",
      label: "WhatsApp"
    },
    { icon: Instagram, href: "https://www.instagram.com/mandani_associate/", color: "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500", label: "Instagram" },
    { icon: Facebook, href: "https://www.facebook.com/share/1DNBYgpQWb/", color: "bg-[#1877F2]", label: "Facebook" },
  ];

  return (
    <div
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      className="fixed right-4 bottom-8 z-[100] flex flex-col gap-2.5 items-center"
    >
      {isOpen && actions.map((a, i) => (
        <motion.a
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          key={i}
          href={a.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${a.color} w-9 h-9 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all group relative`}
        >
          <a.icon size={16} fill={a.icon === Facebook ? "currentColor" : "none"} />
          <div className="absolute right-full mr-4 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest border border-white/10 shadow-2xl">
            {a.label}
          </div>
        </motion.a>
      ))}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${isOpen ? 'bg-slate-900 shadow-inner' : 'bg-[#0B1F3A] shadow-2xl'} w-11 h-11 rounded-full flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all relative border-4 border-white/10`}
      >
        {isOpen ? <X size={20} /> : <MessageCircle size={20} fill="currentColor" />}
        {!isOpen && (
          <span className="absolute top-0 right-0 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </span>
        )}
      </button>
    </div>
  );
}


function TopStrip() {
  const announcementText = "વિકસિત ગુજરાત ઉદ્યોગ નીતિ 2026 હેઠળ મશીનરી લોન મેળવો અને 35% સુધીની સબસિડી માટે માર્ગદર્શન મેળવવા આજે જ Mandani Associate નો સંપર્ક કરો";

  return (
    <div className="bg-[#0A1A30] border-b border-amber-500/20 text-xs text-white py-1.5 px-4 sm:px-8 flex items-center justify-between overflow-hidden shadow-lg backdrop-blur-md">
      {/* Announcement Tag */}
      <div className="flex items-center gap-2 flex-shrink-0 z-10 bg-[#0B1F3A] pr-3 border-r border-amber-500/30">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
        </span>
        <span className="text-[11px] font-black tracking-wider uppercase text-[#E2C16B] whitespace-nowrap">
          નવી ઉદ્યોગ નીતિ 2026
        </span>
      </div>

      {/* Scrolling Announcement Marquee */}
      <div className="flex-1 overflow-hidden mx-4 relative group cursor-pointer">
        <div className="whitespace-nowrap animate-scroll inline-block font-bold text-amber-300 text-[11px] tracking-wide" style={{ animationDuration: '25s' }}>
          <span className="mx-6">★ {announcementText}</span>
          <span className="mx-6">★ {announcementText}</span>
          <span className="mx-6">★ {announcementText}</span>
        </div>
      </div>

      {/* Contact info on right */}
      <div className="hidden lg:flex items-center gap-5 opacity-90 text-[11px] flex-shrink-0 z-10 bg-[#0B1F3A] pl-3 border-l border-amber-500/30 font-medium">
        <a href="tel:+919979043073" className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors">
          <Phone size={12} className="text-amber-400" /> +91 99790 43073
        </a>
        <a href="mailto:loan.mandaniassociate@gmail.com" className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors">
          <Mail size={12} className="text-amber-400" /> loan.mandaniassociate@gmail.com
        </a>
      </div>
    </div>
  );
}

/* --------------------------------- Header ---------------------------------- */
function Header({ scrolled, view, navTo, goHomeAndScroll, startApplication, mobileNavOpen, setMobileNavOpen, isDesktopMode, setIsDesktopMode }) {
  const links = [
    { id: 'home', label: "Home", action: () => { window.scrollTo({ top: 0, behavior: "smooth" }); navTo("home"); } },
    { id: 'loans', label: "Loans", action: () => goHomeAndScroll("loans") },
    { id: 'subsidy', label: "Subsidy", action: () => navTo("subsidy") },
    { id: 'emi', label: "EMI Calculator", action: () => navTo("emi") },
    { id: 'cibil', label: "CIBIL", action: () => navTo("cibil") },
    { id: 'about', label: "About Us", action: () => navTo("about") },
    { id: 'documents', label: "Documents", action: () => navTo("documents") },
    { id: 'contact', label: "Contact", action: () => goHomeAndScroll("contact") },
  ];

  return (
    <header className={`relative z-50 transition-all duration-300 border-b ${scrolled ? 'bg-transparent border-white/35' : 'bg-white/5 backdrop-blur-lg border-white/40'}`}>
      <div className="px-6 lg:px-10 h-20 flex items-center justify-between max-w-[1440px] mx-auto">
        <button onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navTo("home"); }} className="flex items-center gap-4 group">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-2xl border border-white/20">
            <img
              src="/mandanilogo.png"
              alt="MANDANI"
              className="w-20 h-20 object-contain p-1"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden flex-col items-center justify-center text-[#B8842E]">
               <HomeIcon size={24} strokeWidth={2.5} />
               <div className="text-[5px] font-bold">MA</div>
            </div>
          </div>
          <div className="text-left">
            <h1 className="block font-display font-bold text-2xl tracking-tight leading-none" style={{ color: GOLD_LIGHT }}>
              MANDANI
            </h1>
            <p className="block text-[10px] font-black tracking-[0.28em] uppercase mt-1 text-white">
              ASSOCIATE
            </p>
         </div>
         </button>
        <nav className="hidden lg:flex items-center gap-1">
          {links.slice(0, 5).map(l => (
            <button
              key={l.id}
              onClick={l.action}
              className={`px-4 py-2 text-sm font-bold transition-all relative group ${view === l.id ? 'text-[#E2C16B]' : 'text-white hover:text-[#E2C16B]'}`}
            >
              {l.label}
              <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#E2C16B] transition-transform duration-300 ${view === l.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </button>
          ))}

          <div className="w-px h-6 bg-white/20 mx-4" />

          {links.slice(5).map(l => (
            <button
              key={l.id}
              onClick={l.action}
              className={`px-4 py-2 text-sm font-bold transition-all rounded-xl ${view === l.id ? 'bg-white/20' : 'hover:bg-white/10 text-white'}`}
              style={{ color: view === l.id ? GOLD_LIGHT : 'white' }}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => startApplication(null)}
            className="inline-flex items-center justify-center gap-2 px-8 py-2.5 rounded-xl font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl shadow-amber-500/50"
            style={{ backgroundColor: GOLD_LIGHT }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = GOLD_DARK}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = GOLD_LIGHT}
          >
            Apply Now <ArrowRight size={18} />
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => setMobileNavOpen(v => !v)}
            className={`p-3 rounded-2xl border transition-all ${mobileNavOpen ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-900'}`}
          >
            {mobileNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-white z-50 p-6 flex flex-col animate-fade-in overflow-y-auto">
          <div className="space-y-2 flex-grow">
            {links.map(l => (
              <button
                key={l.id}
                onClick={l.action}
                className={`w-full text-left p-5 text-lg font-bold rounded-2xl transition-all ${view === l.id ? 'bg-amber-50 text-amber-600' : 'text-slate-900 active:bg-slate-100'}`}
              >
                {l.label}
              </button>
            ))}

            {/* Desktop Mode Toggle */}
            <button
              onClick={() => { setIsDesktopMode(!isDesktopMode); setMobileNavOpen(false); }}
              className="w-full text-left p-5 text-lg font-bold rounded-2xl transition-all text-slate-900 border-2 border-slate-100 mt-4 flex items-center justify-between group bg-slate-50/50"
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard size={20} className="text-amber-500" />
                <span>{isDesktopMode ? "Mobile View" : "Desktop View"}</span>
              </div>
              <div className={`w-12 h-6 rounded-full transition-colors relative ${isDesktopMode ? 'bg-amber-500' : 'bg-slate-300'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${isDesktopMode ? 'right-1' : 'left-1'}`} />
              </div>
            </button>
          </div>
          <div className="pt-8 border-t border-slate-100">
            <PrimaryButton onClick={() => startApplication(null)} full className="!py-5 !text-lg !rounded-3xl shadow-2xl">
              Get Started Now <ArrowRight size={20} />
            </PrimaryButton>
          </div>
        </div>
      )}
    </header>
  );
}
function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  className = ""
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -80px 0px"
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const animationClass =
    direction === "left"
      ? "scroll-left"
      : direction === "right"
      ? "scroll-right"
      : "scroll-reveal";

  return (
    <div
      ref={ref}
      className={`${animationClass} ${
        visible ? "is-visible" : ""
      } ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
/* --------------------------------- HOME ------------------------------------ */
function HomeView({ navTo, startApplication, goHomeAndScroll }) {
  return (
    <>
      <Hero
        navTo={navTo}
        goHomeAndScroll={goHomeAndScroll}
      />

      <ShipVideoGap />

      <AboutTeaserSection goHomeAndScroll={goHomeAndScroll} />

      <BankPartnersSection />

      <LoanCategoriesSection
        startApplication={startApplication}
      />

      <HappyCustomersSection />

      <ProcessingStrengthSection
        goHomeAndScroll={goHomeAndScroll}
      />

      <WhyChooseUsSection
        goHomeAndScroll={goHomeAndScroll}
      />

      <EMITeaserStrip navTo={navTo} />

      <HowItWorksSection />

      <FAQSection />

      <ContactSection />

      <MapSection />
    </>
  );
}
function AboutTeaserSection({ goHomeAndScroll }) {
  const cards = [
    { icon: Shield, title: "Quality Services", text: "Extraordinary, reliable, friendly services up to your expectations." },
    { icon: Zap, title: "Valuable Inputs", text: "We will provide you with valuable guidance and financial ideas." },
    { icon: Scale, title: "Committed", text: "We are committed to achieving your desired financial goal." },
    { icon: HeartHandshake, title: "Assistance", text: "We will be standing beside you throughout the whole process." },
  ];

  return (
    <section className="relative pt-0 pb-20 bg-white">
      {/* Background Image Cozntainer */}
      <div className="relative h-[250px] sm:h-[450px] w-full overflow-hidden mb-[-100px] sm:mb-[-150px]">
        {/* Top Wave Transition */}
        <div className="absolute top-0 left-0 w-full leading-[0] z-20 pointer-events-none -translate-y-[1px]">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="white" xmlns="http://www.w3.org/2000/svg" className="w-full h-[40px] sm:h-[80px] rotate-180">
            <path d="M0,120V40C480,120 960,-40 1440,40V120Z"></path>
          </svg>
        </div>
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
          alt="Office Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/30" />

        {/* Bottom Wave Transition */}
        <div className="absolute bottom-0 left-0 w-full leading-[0] z-20 pointer-events-none translate-y-[1px]">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="white" xmlns="http://www.w3.org/2000/svg" className="w-full h-[40px] sm:h-[80px]">
            <path d="M0,120V40C480,120 960,-40 1440,40V120Z"></path>
          </svg>
        </div>

        <div className="absolute top-1/2 left-0 w-full max-w-[1100px] px-6 lg:px-10 -translate-y-1/2">
          <ScrollReveal direction="left" delay={0.2}>
            <button
              onClick={() => goHomeAndScroll("contact")}
              className="bg-[#E2C16B] text-[#0B1F3A] font-bold px-8 py-2.5 rounded-md shadow-xl hover:bg-[#B8862C] transition-colors uppercase tracking-widest text-sm ml-4 sm:ml-10"
            >
              Get A Quote
            </button>
          </ScrollReveal>
        </div>
      </div>

      {/* Overlapping Cards */}
      <div className="relative z-30 max-w-[1100px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c, i) => (
            <ScrollReveal key={i} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.05} className="h-full">
              <div className="bg-white p-8 shadow-2xl border-t-4 border-[#E2C16B] flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mb-6 text-[#E2C16B] group-hover:bg-[#E2C16B] group-hover:text-white transition-colors duration-300">
                  <c.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">{c.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {c.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 text-left">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">About Us</span>
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="relative h-[550px] w-full overflow-hidden bg-slate-100">
      {/* Map Embed - Native pin handles zooming/panning automatically */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.0123!2d72.85303277503668!3d21.21172158048386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f6caaaaaaab%3A0x6739670000000000!2sD-2008%2C%202nd%20Floor%2C%20Central%20Bazar%2C%20Minibazar%2C%20Varachha%20Main%20Road%2C%20Surat-395006!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="MANDANI ASSOCIATE Office"
        className="grayscale-[0.4] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
      ></iframe>

      {/* Red Location Marker (Pin) - Floating Emoji Style */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="flex flex-col items-center -translate-y-8">
           <div className="bg-white px-2 py-1 rounded shadow-lg text-[10px] font-bold mb-1 border border-slate-100">MANDANI Associate</div>
           <div className="text-4xl filter drop-shadow-lg">📍</div>
        </div>
      </div>

      {/* Zoom Overlay */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="mt-44 bg-black/30 backdrop-blur-sm text-white px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
          Use ctrl + scroll to zoom the map
        </div>
      </div>

      {/* Floating Info Card */}
      <div className="absolute top-6 left-6 z-10 hidden sm:block text-left">
        <div className="bg-white rounded-lg shadow-2xl p-5 w-[280px] border border-slate-100">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-sm leading-tight">MANDANI Associate</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Loan Consultancy</p>
            </div>
            <div className="flex gap-2">
              <a
                href="https://www.google.com/maps/dir//D-2008%2C+2nd+Floor,+Central+Bazar,+Minibazar,+Varachha+Main+Road,+Surat-395006"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#1A73E8] flex items-center justify-center text-white shadow-lg shadow-blue-500/30 hover:scale-105 transition-transform"
                title="Get Directions"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="rotate-45">
                  <path d="m5 12 14-7-7 14-2-7-7-2Z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={16} className="text-[#1A73E8]" />
              </div>
              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                D-2008, 2nd Floor, Central Bazar, Minibazar, Varachha Main Road, Surat-395006.
              </p>
            </div>

            <div className="flex items-center gap-1.5 pt-2 border-t border-slate-50">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} size={10} fill={i <= 4 ? "#F59E0B" : "none"} color={i <= 4 ? "#F59E0B" : "#CBD5E1"} />)}
              </div>
              <span className="text-[10px] font-bold text-slate-700">4.8</span>
              <span className="text-[10px] text-slate-400">(128 reviews)</span>
            </div>
          </div>

          <button
            onClick={() => window.open("https://www.google.com/maps/search/?api=1&query=D-2008%2C+2nd+Floor%2C+Central+Bazar%2C+Minibazar%2C+Varachha+Main+Road%2C+Surat-395006")}
            className="w-full mt-4 py-2 bg-slate-900 text-white rounded-md text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors"
          >
            View on Google Maps
          </button>
        </div>
      </div>
    </section>
  );
}

function ProcessingStrengthSection({ goHomeAndScroll }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const strengths = [
    { label: "Home Loan", val: "100%" },
    { label: "Loan Against Property", val: "97%" },
    { label: "Business & SME", val: "98%" },
    { label: "Personal Loan", val: "95%" },
    { label: "Machinery Loan", val: "99%"}
  ];

  const features = [
    "Customer First Approach",
    "No Extra Cost For Consultation",
    "Expert Banking Services",
    "Authorized by almost all Banks, NBFCs",
    "Fast Processing",
    "Save Functional Cost of Login",
    "Reduced Pain for Bank Visits",
    "Free Legal Documentation Guidance",
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: `radial-gradient(${TEAL} 1px, transparent 1px)`, backgroundSize: '30px 32px' }} />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-50 rounded-full blur-[100px] opacity-60" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-50 rounded-full blur-[80px] opacity-40" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-start">
          {/* Left: Processing Strength */}
          <div className="flex flex-col gap-8">
            <div className="bg-slate-50/60 backdrop-blur-sm rounded-[3rem] p-8 lg:p-12 border border-slate-100 shadow-2xl shadow-slate-200/40 fade-up">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm">
                  <TrendingUp size={28} />
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-[#0B1F3A] mb-1">Loan processing strength</h3>
                  <p className="text-sm text-slate-500 font-medium">Our technical expertise and knowledge help us process loans faster.</p>
                </div>
              </div>

              <div className="space-y-10">
                {strengths.map(s => (
                  <div key={s.label} className="group">
                    <div className="flex justify-between text-sm font-bold mb-3 transition-colors group-hover:text-amber-600">
                      <span className="text-[#0B1F3A]">{s.label}</span>
                      <span className="text-amber-600">
                        {isVisible ? <CountUp end={parseInt(s.val)} suffix="%" /> : "0%"}
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full transition-all duration-[1500ms] ease-out"
                        style={{ width: isVisible ? s.val : "0%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3D Effective Floating Card */}
            <div className="hidden lg:block relative perspective-1000 animate-bounce-subtle">
               <div className="bg-gradient-to-br from-[#0B1F3A] to-[#122A4D] rounded-[2.5rem] p-8 text-white shadow-[0_50px_100px_-20px_rgba(11,31,58,0.4)] border border-white/10 relative overflow-hidden group">
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-colors" />

                  <div className="relative z-10 flex items-center gap-6">
                    <div className="w-20 h-20 rounded-3xl bg-white/5 backdrop-blur-xl flex items-center justify-center border border-white/20 shadow-2xl">
                      <Scale size={40} className="text-amber-400" />
                    </div>
                    <div className="text-left">
                       <h4 className="text-3xl font-bold mb-1 tracking-tight">Financial Balance</h4>
                       <p className="text-amber-400 font-bold uppercase tracking-widest text-[10px]">Optimized Loan Solutions</p>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                     <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                        <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Max Sanction</p>
                        <p className="text-xl font-bold">100% Value</p>
                     </div>
                     <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                        <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Min Interest</p>
                        <p className="text-xl font-bold">Starts 7%</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Right: Features Grid */}
          <div className="flex flex-col">
            <div className="mb-12">
               <span className="inline-block px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[0.2em] text-amber-600 bg-amber-50 uppercase mb-4">
                 Our Edge
               </span>
               <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-6">Why Clients Trust <span className="text-amber-600">Mandani Associate</span></h2>
               <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">We provide a seamless experience by handling the complexities of loan procurement, from initial consultation to final disbursement.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-12">
              {features.map((f, i) => (
                <ScrollReveal key={f} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.03}>
                  <div className="flex items-center gap-4 p-5 bg-slate-50/80 rounded-2xl border border-slate-100/50 text-left hover:bg-white hover:shadow-xl transition-all duration-300 group h-full">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-amber-500 shadow-sm border border-slate-50 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="text-[15px] font-bold text-slate-700 leading-tight">{f}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
              {[
                { label: "Free", sub: "Consultation", icon: HeartHandshake, color: "from-amber-600 to-amber-500" },
                { label: "Fast", sub: "Processing", icon: Zap, color: "from-blue-600 to-blue-500" },
                { label: "Trusted", sub: "Advisors", icon: Shield, color: "from-navy-900 to-slate-800" },
              ].map(b => (
                <div key={b.label} className="bg-[#122A4D] rounded-[2rem] p-6 text-center text-white shadow-xl hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ backgroundImage: `linear-gradient(to bottom right, white, transparent)` }} />
                  <b.icon size={24} className="mx-auto mb-4 text-amber-400 group-hover:scale-110 transition-transform" />
                  <p className="text-sm font-black uppercase tracking-widest mb-1">{b.label}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{b.sub}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
               <ScrollReveal direction="left" delay={0.2} className="flex-1">
                 <PrimaryButton onClick={() => goHomeAndScroll("contact")} full className="!py-4 !text-lg !rounded-2xl shadow-2xl shadow-amber-500/20 active:scale-95 transition-transform">
                   Book Free Consulting <ArrowRight size={22} className="ml-2" />
                 </PrimaryButton>
               </ScrollReveal>
               <ScrollReveal direction="right" delay={0.2} className="flex-1">
                 <button onClick={() => goHomeAndScroll("loans")} className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold border-2 border-slate-200 text-[#0B1F3A] hover:bg-slate-50 transition-all active:scale-95">
                   View Loan Products
                 </button>
               </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HappyCustomersSection() {
  const stats = [
    { icon: HeartHandshake, end: 5000, suffix: "+", label: "Happy customers", color: "amber" },
    { icon: FileCheck, end: 2500, suffix: "+", label: "Sanctioned Files", color: "blue" },
    { icon: Building2, end: 30, suffix: "+", label: "Associated banks", color: "amber" },
    { icon: Users, end: 15, suffix: "+", label: "Team size", color: "indigo" },
    { icon: Briefcase, end: 10, suffix: "+", label: "Years Experience", color: "sky" },
  ];

  return (
<section
  className="py-12 relative overflow-hidden bg-cover bg-center"
  style={{ backgroundImage: "url('/front.png')" }}
>
    {/* Decorative blurred blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <ScrollReveal key={i} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.05}>
                <div className="text-center group">
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="absolute inset-0 bg-white/5 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500" />
                    <div className="relative w-16 h-16 bg-white/5 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10 shadow-xl group-hover:-translate-y-1 group-hover:bg-white/20 transition-all duration-500">
                      <Icon size={28} color="white" strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
                    </div>
                  </div>

                  <div className="font-display text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight">
                    <CountUp end={s.end} suffix={s.suffix} />
                  </div>
                  <div className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">{s.label}</div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}


function BankPartnersSection() {
  const [activeTab, setActiveTab] = useState("Government Banks");
  const tabs = [
    { label: "Government Banks", icon: MessageCircle },
    { label: "Private Banks", icon: Building2 },
    { label: "NBFCs", icon: Briefcase },
  ];

  const filteredBanks = BANK_PARTNERS.filter(b => b.type === activeTab);

  return (
    <section className="py-16 overflow-hidden bg-slate-50/75 border-y border-slate-100">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <ScrollReveal direction="left">
            <div className="max-w-md">
              <span className="text-[11px] font-bold text-amber-600 uppercase tracking-[0.2em] mb-3 block">Network</span>
              <h2 className="text-3xl font-bold text-[#0B1F3A] mb-4">Compare Offers from 30+ Leading Partners</h2>
              <p className="text-slate-500">We work with India's most trusted banks and financial institutions to ensure you get the best deal.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-2xl">
              {tabs.map(t => {
                const Icon = t.icon;
                const active = activeTab === t.label;
                return (
                  <button
                    key={t.label}
                    onClick={() => setActiveTab(t.label)}
                    className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs font-bold transition-all ${active ? 'bg-white text-amber-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <Icon size={14} /> {t.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Improved Marquee */}
        <div className="relative group mt-8">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10" />

          <div className="flex gap-8 animate-scroll whitespace-nowrap w-max py-8" style={{ animationDuration: '20s' }}>
            {[...filteredBanks, ...filteredBanks, ...filteredBanks].map((bank, i) => (
              <div
                key={`${bank.name}-${i}`}
                className="inline-flex items-center justify-center px-6 py-4 rounded-[2rem] border-2 border-slate-300 shadow-2xl shadow-slate-300/40 bg-white w-[180px] h-24 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group/card overflow-hidden"
              >
                <div className="relative w-full h-12 flex items-center justify-center">
                  {bank.logo ? (
                    <img
                      src={bank.logo}
                      alt={bank.name}
                      className={`h-full w-auto object-contain transition-all duration-500 group-hover/card:scale-110 ${bank.name === 'PNB' ? 'scale-[1.5]' : 'max-w-[85%]'}`}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                  ) : null}
                  <span className={`${bank.logo ? 'hidden' : 'block'} font-display font-bold text-xl text-center`} style={{ color: bank.color }}>
                    {bank.name}
                  </span>
                </div>

                {/* Hover tint background */}
                <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none -z-0" style={{ backgroundColor: `${bank.color}08` }} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-slate-200" />
            Reliable & Secure Banking Partners
            <span className="h-px w-12 bg-slate-200" />
          </p>
        </div>
      </div>
    </section>
  );
}



function MiniSlider({ label, value, setValue, min, max, step, format }) {
  const sliderRef = useRef(null);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) < 2) return;
      e.preventDefault();
      const speedMultiplier = 5;
      const delta = e.deltaY > 0 ? -step * speedMultiplier : step * speedMultiplier;

      setValue(prev => {
        const newValue = Math.min(Math.max(prev + delta, min), max);
        return newValue;
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [min, max, step, setValue]);

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-bold text-slate-800">{label}</span>
        <span className="text-xs font-bold" style={{ color: NAVY }}>{format(value)}</span>
      </div>
      <input
        ref={sliderRef}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => setValue(Number(e.target.value))}
        className="w-full cursor-pointer"
      />
    </div>
  );
}

function ShipVideoGap() {
  const gapNoticeText = "₹25 લાખ કે તેથી વધુની હોમ, મશીનરી, મોર્ગેજ અને CC/OD લોન ઓછા વ્યાજદરે મેળવો તથા વિકસિત ગુજરાત ઉદ્યોગ નીતિ 2026 હેઠળ લાગુ પડતી સબસિડી માટે માર્ગદર્શન મેળવો – Mandani Associate નો આજે જ સંપર્ક કરો!";

  return (
    <section className="relative z-50 -mt-[1px] w-full h-[260px] sm:h-[340px] overflow-hidden">

      {/* Ship Video */}
      <AutoPlayVideo
        src="shipvideo1.mp4"
        className="absolute inset-0 w-full h-full object-cover scale-[1.25]"
      />

      {/* Slight dark overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* LOWER CURVE - Connects Video to White About */}
      <div className="absolute bottom-0 left-0 w-full leading-[0] z-20 pointer-events-none translate-y-[1px]">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[40px] sm:h-[80px]"
        >
          <path d="M0,120V40C480,120 960,-40 1440,40V120Z"></path>
        </svg>
      </div>

      {/* Scrolling Gujarati Notice inside White Wave Ribbon Gap - Slightly Lower Position */}
      <div className="absolute bottom-0 left-0 right-0 h-[40px] sm:h-[80px] flex items-end pb-1.5 sm:pb-2 translate-y-0.5 sm:translate-y-1.5 z-30 overflow-hidden pointer-events-auto">
        <div className="whitespace-nowrap animate-scroll inline-block font-extrabold text-[#0B1F3A] text-xs sm:text-sm tracking-wide" style={{ animationDuration: '30s' }}>
          <span className="mx-8 font-black">📢 {gapNoticeText}</span>
          <span className="mx-8 font-black">📢 {gapNoticeText}</span>
          <span className="mx-8 font-black">📢 {gapNoticeText}</span>
        </div>
      </div>
    </section>
  );
}


function Hero({ navTo, goHomeAndScroll }) {
  const [amt, setAmt] = useState(800000);
  const [rate, setRate] = useState(10.5);
  const [years, setYears] = useState(5);
  const emi = calcEMI(amt, rate, years);

  return (
<section className="relative overflow-hidden min-h-[580px] flex items-center bg-[#0B1F3A] pt-8">
    <div className="absolute inset-0 z-0">
       <AutoPlayVideo
         src="fb.mp4"
         className="absolute inset-0 w-full h-full object-cover"
         style={{ opacity: 0.4 }}
       />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/90 via-[#0B1F3A]/70 to-transparent" />
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px"
        }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 pt-24 pb-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        <div className="fade-up text-center lg:text-left">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">Trusted Financial Advisors</span>
          </div>

          <h1 className="font-display text-white text-4xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.05] mb-8 tracking-tight">
            Fast Approvals.<br />
            <span className="text-[#E2C16B] italic">Better Rates.</span>
          </h1>

          <p className="text-white text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-6 font-medium opacity-90">
            MANDANI ASSOCIATE connects you with 30+ leading banks to find the perfect loan match. Expert guidance, Our Surat team helps salaried professionals, self-employed individuals and businesses compare suitable loan options from our lending partners..
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-5 mb-2">
            <ScrollReveal direction="left" delay={0.4}>
              <PrimaryButton onClick={() => goHomeAndScroll("loans")} className="!px-10 !py-3 text-lg !rounded-xl shadow-2xl shadow-amber-500/20">
                Explore Loans <ArrowRight size={20} />
              </PrimaryButton>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.4}>
              <button onClick={() => navTo("emi")}
                className="inline-flex items-center gap-3 px-10 py-3 rounded-xl font-bold border-2 border-white/20 text-white hover:bg-white/5 transition-all text-lg group backdrop-blur-sm"
              >
                <Calculator size={20} className="text-amber-400 group-hover:scale-110 transition-transform" /> Calculate EMI
              </button>
            </ScrollReveal>
          </div>

<div className="grid grid-cols-2 sm:flex items-center justify-center lg:justify-start gap-x-12 sm:gap-x-16 gap-y-6 border-t border-white/10 pt-8 mt-12">
  {[
    { val: "30+", label: "Bank Partners" },
    { val: "10K+", label: "Customers Guided" },
    { val: "15+", label: "Loan Solutions" },
    { val: "10+", label: "Years Experience" }
            ].map(s => (
              <div key={s.label} className="text-left">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1 tracking-tight">{s.val}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">{s.label}</div>
              </div>
            ))}
          </div>
          </div>
        </div>

        {/* Floating EMI Card */}
        <div className="fade-up max-w-lg mx-auto lg:mx-0 w-full lg:scale-90 lg:origin-right" style={{ animationDelay: "0.2s" }}>
        <div className="bg-white/50 backdrop-blur-l rounded-[2.5rem] p-7 sm:p-9 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] border border-white/25">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">Quick Preview</h3>
                <p className="text-sm text-slate-700 font-bold">Indicative EMI estimate</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center">
                <TrendingUp size={24} className="text-amber-600" />
              </div>
            </div>

            <div className="space-y-8">
              <MiniSlider label="Loan Amount" value={amt} setValue={setAmt} min={50000} max={100000000} step={50000} format={fmtINR} />
              <MiniSlider label="Interest Rate" value={rate} setValue={setRate} min={5} max={20} step={0.1} format={v => v.toFixed(1) + "%"} />
              <MiniSlider label="Tenure" value={years} setValue={setYears} min={1} max={30} step={1} format={v => v + " yrs"} />
            </div>

            <div className="mt-12 p-8 rounded-3xl bg-slate-900 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-[0.2em] mb-3">Estimated Monthly EMI</div>
                <div className="font-display text-4xl font-bold text-white tracking-tight">{fmtINR(emi)}</div>
              </div>
            </div>

            <button onClick={() => navTo("emi")} className="w-full mt-8 text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center justify-center gap-2 group transition-colors">
              View Detailed Breakdown <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>


{/* Transition Waves removed to let videos meet cleanly */}
  </section>
  );
}


function LoanCategoriesSection({ startApplication }) {
  return (
    <section id="loans" className="py-20 bg-white">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.2em] text-amber-600 bg-amber-50 uppercase mb-2">
            Our Financial Solutions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold mb-2 max-w-2xl leading-[1.2]" style={{ color: NAVY }}>
            Tailored Loan Options for <span className="text-amber-600">Every Need</span>
          </h2>
          <div className="h-1.5 w-16 sm:w-20 bg-amber-500 rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LOAN_CATEGORIES.map((cat, idx) => {
            return (
              <ScrollReveal key={cat.id} direction={idx % 2 === 0 ? "left" : "right"} delay={idx * 0.05}>
                <div
                  className="group relative bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden flex flex-col shadow-xl shadow-slate-200/10 transition-all duration-500 hover:shadow-2xl hover:border-amber-500/30"
                >
                  {/* Image at Top */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-slate-900/10 transition-opacity group-hover:opacity-0" />

                    {/* Step Badge */}
                    <div className="absolute top-4 left-4 bg-[#0B1F3A] text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest border border-white/20">
                      <span className="text-amber-400">0{idx + 1}</span> — {cat.id === 'lap' ? 'Mortgage' : cat.id.toUpperCase()}
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-col h-full p-7 sm:p-9">
                    <h3 className="font-display text-xl sm:text-2xl font-bold mb-1 transition-colors duration-500 group-hover:text-amber-700" style={{ color: NAVY }}>
                      {cat.name}
                    </h3>

                    <div className="inline-flex items-center text-amber-600 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-4">
                      Starts from {cat.rate.split('–')[0]}
                    </div>

                    <ul className="space-y-3 sm:space-y-4 mb-8 flex-grow">
                      {cat.points.map(p => (
                        <li key={p} className="flex items-start gap-3 text-slate-500 group-hover:text-slate-600 transition-colors">
                          <div className="mt-1 w-4 h-4 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-colors">
                            <Check size={10} className="text-amber-600" />
                          </div>
                          <span className="text-xs sm:text-sm leading-snug">{p}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => startApplication(cat.name)}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm transition-all duration-300 bg-[#E2C16B] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white hover:shadow-xl mt-auto border-none shadow-md"
                    >
                      Apply Now <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}



function ViksitGujaratPolicySection({ goHomeAndScroll }) {
  return (
    <div className="mb-20">
      {/* Main Container Card */}
      <div className="bg-[#0B1F3A] rounded-[2.5rem] sm:rounded-[3rem] p-6 sm:p-12 text-white border-2 border-[#E2C16B]/40 shadow-[0_30px_80px_rgba(11,31,58,0.25)] relative overflow-hidden">

        {/* Ambient Glow & Grid Pattern Background */}
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: `radial-gradient(#E2C16B 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#E2C16B]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Top Gold Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-[#E2C16B] to-amber-600" />

        {/* Header Title Section */}
        <div className="text-center mb-12 relative z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#E2C16B]/10 border border-[#E2C16B]/30 text-[#E2C16B] text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            <Landmark size={15} /> Official Policy Announcement
          </div>

          <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 drop-shadow-lg">
            Viksit Gujarat Industrial Policy - 2026
          </h3>

          <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 text-xs sm:text-sm font-bold text-[#E2C16B] shadow-inner">
            <Clock3 size={16} className="text-amber-400" /> Policy Period: <span className="text-white">01 June 2026 to 31 May 2031</span>
          </div>
        </div>

        {/* 1. Eligible Enterprises */}
        <div className="mb-14 relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30 shadow-md">
              <Users size={20} />
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-white tracking-wide">Eligible Enterprises</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Micro */}
            <div className="bg-[#0A1A30]/80 border-2 border-emerald-500/40 rounded-3xl p-6 relative overflow-hidden group hover:border-emerald-400 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="px-4 py-1.5 rounded-xl bg-emerald-500 text-white font-black text-xs uppercase tracking-wider shadow-md">
                  Micro
                </span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Plant & Machinery</span>
              </div>
              <p className="text-xs text-slate-300 font-medium mb-1">Investment up to</p>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">₹2.5 Cr.</p>
            </div>

            {/* Small */}
            <div className="bg-[#0A1A30]/80 border-2 border-blue-500/40 rounded-3xl p-6 relative overflow-hidden group hover:border-blue-400 hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="px-4 py-1.5 rounded-xl bg-blue-600 text-white font-black text-xs uppercase tracking-wider shadow-md">
                  Small
                </span>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Plant & Machinery</span>
              </div>
              <p className="text-xs text-slate-300 font-medium mb-1">More than ₹2.5 Cr. up to</p>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-blue-400 tracking-tight">₹25 Cr.</p>
            </div>

            {/* Medium */}
            <div className="bg-[#0A1A30]/80 border-2 border-purple-500/40 rounded-3xl p-6 relative overflow-hidden group hover:border-purple-400 hover:shadow-[0_10px_30px_rgba(168,85,247,0.15)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="px-4 py-1.5 rounded-xl bg-purple-600 text-white font-black text-xs uppercase tracking-wider shadow-md">
                  Medium
                </span>
                <span className="text-[10px] font-bold text-purple-300 uppercase tracking-widest">Plant & Machinery</span>
              </div>
              <p className="text-xs text-slate-300 font-medium mb-1">More than ₹25 Cr. up to</p>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-purple-300 tracking-tight">₹125 Cr.</p>
            </div>
          </div>
        </div>

        {/* 2. Flexible "Choose Your Incentive" Matrix Table */}
        <div className="mb-14 relative z-10">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h4 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <SlidersHorizontal size={22} className="text-[#E2C16B]" /> "Choose Your Incentive" Matrix Table
            </h4>
            <span className="text-xs text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 font-bold">
              Taluka Classification Matrix
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/15 bg-[#0A1A30]/90 shadow-2xl">
            <table className="w-full text-left border-collapse min-w-[650px]">
              <thead>
                <tr className="bg-white/10 text-[#E2C16B] text-xs font-black uppercase tracking-wider border-b border-white/15">
                  <th className="p-4 sm:p-5">Incentive Component</th>
                  <th className="p-4 sm:p-5">Category A Talukas (Underdeveloped)</th>
                  <th className="p-4 sm:p-5">Category B Talukas (Developed/Urban Nodes)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm text-slate-200">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-white flex items-center gap-2">
                    <Wallet size={16} className="text-emerald-400" /> Capital Investment Subsidy
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-300 font-semibold">
                    35% of EFCI for Micro units; scaled up to 25% for Small/Medium
                  </td>
                  <td className="p-4 sm:p-5 text-slate-300 font-semibold">
                    25% of EFCI for Micro units; scaled down to 10%–20% for others
                  </td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-white flex items-center gap-2">
                    <TrendingUp size={16} className="text-blue-400" /> Term Loan Interest Subsidy
                  </td>
                  <td className="p-4 sm:p-5 text-blue-300 font-semibold">
                    7% interest subvention p.a. for 5 to 7 yrs (Max ₹35 Lakhs/year)
                  </td>
                  <td className="p-4 sm:p-5 text-slate-300 font-semibold">
                    6% interest subvention p.a. for 6 yrs (Max ₹30 Lakhs/year)
                  </td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-white flex items-center gap-2">
                    <Zap size={16} className="text-purple-300" /> Power Tariff Support
                  </td>
                  <td className="p-4 sm:p-5 text-purple-300 font-semibold">
                    ₹2 per unit electricity rebate for 5 years
                  </td>
                  <td className="p-4 sm:p-5 text-slate-300 font-semibold">
                    ₹1 per unit electricity rebate for 5 years
                  </td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors bg-amber-500/10">
                  <td className="p-4 sm:p-5 font-extrabold text-[#E2C16B]">
                    Maximum Ceiling Cap
                  </td>
                  <td className="p-4 sm:p-5 font-extrabold text-amber-300">
                    Capped at 45% of total machinery cost (EFCI)
                  </td>
                  <td className="p-4 sm:p-5 font-extrabold text-amber-300">
                    Capped at 35% of total machinery cost (EFCI)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Demographic & Thrust Sector Add-ons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 relative z-10">
          <div className="bg-[#0A1A30]/80 rounded-2xl p-6 border border-amber-500/30">
            <div className="flex items-center gap-2.5 mb-3 text-amber-400">
              <Award size={20} />
              <h5 className="font-bold text-base text-white">Demographic Add-ons (+1% Extra)</h5>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              An extra <strong className="text-amber-300">+1% interest subsidy</strong> is granted to units owned by <strong className="text-white">Women entrepreneurs</strong>, <strong className="text-white">Youth under 35 years</strong>, or <strong className="text-white">SC/ST entrepreneurs</strong>.
            </p>
          </div>

          <div className="bg-[#0A1A30]/80 rounded-2xl p-6 border border-emerald-500/30">
            <div className="flex items-center gap-2.5 mb-3 text-emerald-400">
              <Sparkles size={20} />
              <h5 className="font-bold text-base text-white">Thrust Sector Bonus (50% / 45% Ceiling)</h5>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              For manufacturing <strong className="text-white">Drones, Robots, Toys, Footwear, or Sports Goods</strong>, the combined ceiling automatically increases to <strong className="text-emerald-300">50% in Category A</strong> and <strong className="text-emerald-300">45% in Category B</strong> across all enterprise scales.
            </p>
          </div>
        </div>

        {/* 4. CGTMSE Fee Reimbursement & Other Benefits */}
        <div className="relative z-10 mb-12">
          <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2.5">
            <Star size={20} className="text-amber-400 fill-amber-400" /> Additional Policy Benefits
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0A1A30]/80 rounded-2xl p-6 border border-white/15 shadow-md">
              <p className="text-xs font-black text-amber-400 uppercase tracking-wider mb-2">CGTMSE Guarantee Waiver</p>
              <p className="text-3xl font-extrabold text-emerald-400 mb-1">100% <span className="text-xs text-slate-300 font-medium">Reimbursement</span></p>
              <p className="text-xs text-slate-300">Full waiver on annual credit guarantee fees for 5 years on collateral-free loans up to ₹2 Crores.</p>
            </div>

            <div className="bg-[#0A1A30]/80 rounded-2xl p-6 border border-white/15 shadow-md">
              <p className="text-xs font-black text-amber-400 uppercase tracking-wider mb-2">Rent Assistance Subsidy</p>
              <div className="space-y-1 text-xs text-slate-200 font-semibold mb-2">
                <p>Male Entrepreneur: <span className="text-amber-300 font-bold">65% of Rent</span></p>
                <p>Women Entrepreneur: <span className="text-amber-300 font-bold">75% of Rent</span></p>
              </div>
              <span className="text-[10px] text-slate-400 block font-medium">(Max Limit: ₹3 Lakhs Per Annum)</span>
            </div>

            <div className="bg-[#0A1A30]/80 rounded-2xl p-6 border border-white/15 shadow-md">
              <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">Power Connection Support</p>
              <p className="text-3xl font-extrabold text-white mb-1">35% <span className="text-xs text-slate-300 font-medium">Reimbursement</span></p>
              <span className="text-[10px] text-slate-400 block font-medium">(Max Limit: ₹5 Lakhs)</span>
            </div>
          </div>
        </div>

        {/* 5. Machinery Conditions & Official Portal */}
        <div className="bg-[#0A1A30]/90 rounded-2xl p-6 border border-white/15 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h5 className="text-sm font-bold uppercase tracking-widest text-[#E2C16B]">Machinery & Operational Conditions</h5>
            <div className="flex items-start gap-2 text-xs text-slate-300">
              <CheckCircle2 size={15} className="text-amber-400 flex-shrink-0 mt-0.5" />
              <span>Only <strong className="text-white">brand-new plant & machinery</strong> qualify (Second-hand domestic excluded; imported second-hand accepted if 1st time imported).</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-300">
              <CheckCircle2 size={15} className="text-amber-400 flex-shrink-0 mt-0.5" />
              <span>Plant must remain in active production for at least <strong className="text-white">10 years</strong>.</span>
            </div>
          </div>
          <button
            onClick={() => goHomeAndScroll("contact")}
            className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0B1F3A] font-black text-xs uppercase tracking-wider rounded-xl shadow-2xl transition-all active:scale-95 whitespace-nowrap"
          >
            Apply Under Policy Scheme
          </button>
        </div>

      </div>
    </div>
  );
}

function SolarLoanSubsidySection({ goHomeAndScroll }) {
  return (
    <div className="mb-20">
      <div className="bg-[#0B1F3A] rounded-[2.5rem] sm:rounded-[3rem] p-6 sm:p-12 text-white border-2 border-[#E2C16B]/40 shadow-[0_30px_80px_rgba(11,31,58,0.25)] relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: `radial-gradient(#E2C16B 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-400/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500" />

        {/* Header */}
        <div className="text-center mb-12 relative z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            <Sun size={15} /> Green Energy & Commercial Solar Financing
          </div>
          <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 drop-shadow-lg">
            Commercial Solar Loan Schemes
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Commercial & Industrial Solar Financing Frameworks in Gujarat.
          </p>
        </div>

        {/* Commercial & Industrial Solar (Business Loans) */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30 shadow-md">
              <Briefcase size={20} />
            </div>
            <div>
              <h4 className="text-xl sm:text-2xl font-bold text-white">Commercial & Industrial Solar (Business Loans)</h4>
              <p className="text-xs text-blue-300 font-bold">Active Framework: SIDBI Green Finance (STAR / ARISE Schemes)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0A1A30]/80 rounded-2xl p-6 border border-blue-500/30">
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2">Concessional Credit Term Loans</span>
              <p className="text-xl font-bold text-white mb-2">Low-Interest 5-to-7-Year Repayment</p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Commercial rooftop solar plants unlock low-interest concessional term loans from SIDBI with extended 5-to-7-year repayment lifecycles without requiring heavy capital outlay.
              </p>
            </div>

            <div className="bg-[#0A1A30]/80 rounded-2xl p-6 border border-emerald-500/30">
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-2">Tax Savings & Depreciation</span>
              <p className="text-3xl font-extrabold text-emerald-400 mb-1">40% <span className="text-xs text-slate-300 font-medium">Accelerated Depreciation</span></p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Integrate rooftop solar into your industrial asset balance sheet to claim a massive <strong className="text-white">40% Accelerated Depreciation tax offset</strong> in the very first year!
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left relative z-10">
          <div>
            <p className="font-display italic text-amber-300 font-bold text-xl">"Switch to Clean Solar Energy & Reduce Operating Costs"</p>
            <p className="text-xs text-slate-300 mt-1">Mandani Associate assists with commercial solar loan processing.</p>
          </div>
          <button
            onClick={() => goHomeAndScroll("contact")}
            className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0B1F3A] font-black text-xs uppercase tracking-wider rounded-xl shadow-2xl transition-all active:scale-95 whitespace-nowrap"
          >
            Apply Commercial Solar Loan
          </button>
        </div>

      </div>
    </div>
  );
}

function SubsidySection({ startApplication, goHomeAndScroll }) {
  return (
    <section id="subsidy" className="py-20 bg-slate-50/80 relative overflow-hidden border-y border-slate-100">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0B1F3A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.2em] text-amber-600 bg-amber-50 uppercase mb-3 border border-amber-200/50">
            Government Schemes & Benefits
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 max-w-3xl leading-[1.15]" style={{ color: NAVY }}>
            Maximize Your Savings with <span className="text-amber-600">Govt. Loan Subsidies</span>
          </h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl leading-relaxed">
            Our expert consultants in Surat guide you through official subsidy applications, ensuring you claim maximum government benefits & interest rebates.
          </p>
          <div className="h-1.5 w-16 bg-amber-500 rounded-full mt-4" />
        </div>

        {/* Industrial Policy 2026 Section */}
        <ViksitGujaratPolicySection goHomeAndScroll={goHomeAndScroll} />

        {/* Solar Energy Subsidy Section */}
        <SolarLoanSubsidySection goHomeAndScroll={goHomeAndScroll} />

        {/* Free Consultation CTA Banner */}
        <div className="bg-gradient-to-r from-[#0B1F3A] to-[#122A4D] rounded-[2.5rem] p-8 sm:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10 mt-12">
          <div className="text-center md:text-left max-w-xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-2">100% Free Subsidy Guidance</span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2">Need help claiming government loan subsidies?</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Talk to our Gujarat loan & subsidy specialists to review your eligibility and documentation before applying.
            </p>
          </div>
          <button
            onClick={() => goHomeAndScroll("contact")}
            className="px-8 py-4 bg-[#E2C16B] text-[#0B1F3A] rounded-2xl font-bold text-sm hover:bg-white transition-all shadow-xl whitespace-nowrap flex items-center gap-2 active:scale-95"
          >
            Claim Your Subsidy Benefits <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function SubsidyView({ navTo, startApplication, goHomeAndScroll }) {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-36 bg-[#0B1F3A]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80"
            alt="Subsidy Background"
            className="w-full h-full object-cover"
            style={{ opacity: 0.9 }}
          />
          <div className="absolute inset-0 bg-[#0B1F3A]/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/80 via-transparent to-[#0B1F3A]/80" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/50 transition-all hover:bg-white/45">
            <button onClick={() => navTo("home")} className="text-[11px] font-bold text-white hover:text-white transition-colors uppercase tracking-widest">Home</button>
            <span className="text-[11px] font-bold text-white/50">/</span>
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Govt. Subsidies</span>
          </div>

          <h1 className="font-display text-white text-5xl sm:text-7xl font-bold mb-8 leading-tight">
            Government Loan Subsidies
          </h1>

          <p className="text-white text-lg sm:text-xl max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
            Maximize your savings with official government subsidy schemes in Surat & Gujarat — PMAY, MSME Capital Subsidy, PMEGP & Interest Rebates.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <PrimaryButton onClick={() => goHomeAndScroll("contact")} className="!px-10 !py-3 shadow-xl shadow-amber-500/20">
              Check Subsidy Eligibility
            </PrimaryButton>
            <button
              onClick={() => goHomeAndScroll("contact")}
              className="inline-flex items-center gap-2 px-10 py-3 rounded-xl font-bold border-2 border-white/50 text-white hover:bg-white/5 transition-all active:scale-95"
            >
              Consult an Expert
            </button>
          </div>
        </div>
      </section>

      {/* Main Subsidy Content */}
      <SubsidySection startApplication={startApplication} goHomeAndScroll={goHomeAndScroll} />
    </div>
  );
}

function EMITeaserStrip({ navTo }) {
  return (
    <section className="py-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-900" />
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/10 to-transparent" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="bg-white/5 backdrop-blur-lg rounded-[2rem] border border-white/10 p-6 sm:p-10">
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase tracking-widest">
                <Calculator size={12} /> Tools & Calculators
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4 max-w-2xl leading-tight">
                Plan Your Finances With Confidence Using Our <span className="text-amber-400">Interactive Tools</span>
              </h3>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
                Take the guesswork out of borrowing. Calculate your monthly commitments,
                understand interest components, and make informed decisions instantly.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <ScrollReveal direction="right" delay={0.1}>
                <button
                  onClick={() => navTo("emi")}
                  className="inline-flex items-center justify-center gap-3 px-8 py-2.5 rounded-2xl font-bold text-xs sm:text-sm text-slate-900 bg-amber-400 hover:bg-amber-300 transition-all shadow-xl shadow-amber-500/20"
                >
                  Launch EMI Calculator <ChevronRight size={18} />
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection({ goHomeAndScroll }) {
  const highlights = [
    { title: "Expert Guidance", desc: "Decades of collective experience in Indian banking." },
    { title: "Quick Processing", desc: "Get your files sanctioned with minimum turnaround time." },
    { title: "Lowest Rates", desc: "We compare 30+ lenders to find you the best market rates." }
  ];

  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-32 relative">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-50 rounded-full blur-3xl opacity-50 -z-10" />

      <div className="grid lg:grid-cols-2 gap-20 items-center">
        {/* Left column: Visuals */}
        <ScrollReveal direction="left">
          <div className="relative">
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(11,31,58,0.15)] transform -rotate-2 hover:rotate-0 transition-transform duration-700">
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80"
              alt="MANDANI ASSOCIATE Consultants"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>

          {/* Experience Badge */}
          <div className="absolute -bottom-10 -right-10 z-20 bg-[#0B1F3A] rounded-[2rem] p-10 shadow-2xl animate-bounce-subtle">
            <div className="text-amber-400 text-5xl font-bold mb-2">10+</div>
            <div className="text-white/90 text-xs font-bold uppercase tracking-widest leading-tight">
              Years of Excellence<br />In Financial Services
            </div>
          </div>

          {/* Partner Badge */}
          <div className="absolute -top-6 -left-6 z-20 bg-white rounded-2xl p-6 shadow-xl border border-slate-50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <Landmark size={24} />
            </div>
            <div>
              <div className="text-xl font-bold text-slate-900 leading-none">30+</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Bank Partners</div>
            </div>
          </div>
        </div>
         </ScrollReveal>
        {/* Right column: Content */}
        <ScrollReveal direction="right">
        <div>
          <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.2em] text-amber-600 bg-amber-50 uppercase mb-8">
            Why Partner With Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-10" style={{ color: NAVY }}>
            Experienced Advisors for Your <span className="text-amber-600 italic">Financial Growth</span>
          </h2>

          <div className="space-y-10 mb-12">
            {highlights.map((h, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0B1F3A] group-hover:text-white transition-all duration-300">
                  <Check size={20} className="text-amber-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{h.title}</h3>
                  <p className="text-slate-500 leading-relaxed max-w-md">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-5">
            <ScrollReveal direction="left" delay={0.2}>
              <PrimaryButton onClick={() => goHomeAndScroll("contact")} className="!px-10 !py-3 shadow-xl shadow-amber-500/20">
                Book A Free Session
              </PrimaryButton>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.2}>
              <GhostButton onClick={() => goHomeAndScroll("loans")} className="!px-10 !py-3">
                Explore Our Services
              </GhostButton>
            </ScrollReveal>
          </div>
        </div>
          </ScrollReveal>

      </div>
    </section>
  );
}

function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    {
      n: "01",
      title: "Application & Eligibility Check",
      text: "Our experts conduct a thorough assessment of your financial profile and requirement to determine your eligibility across multiple lenders.",
      img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
      floatingIcon: FileText,
      floatingText: "The first step is to submit a loan application along with key financial documents such as income statements and KYC papers.",
    },
    {
      n: "02",
      title: "Loan Structuring & Documentation",
      text: "Our team assists in preparing and verifying all necessary documentation, ensuring compliance with lender requirements. This includes financial projections, collateral details (if required), and legal paperwork to ensure a smooth approval process.",
      img: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=800&q=80",
      floatingIcon: FileCheck,
      floatingText: "Once eligibility is confirmed, we help structure your loan by selecting the most suitable type, tenure, and repayment plan.",
    },
    {
      n: "03",
      title: "Bank Evaluation & Approval",
      text: "Our consultants actively engage with banks to negotiate competitive interest rates, flexible repayment terms, and faster processing. We provide necessary clarifications to lenders, reducing approval delays and increasing the chances of securing the best deal.",
      img: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=800&q=80",
      floatingIcon: Landmark,
      floatingText: "The lender carefully reviews your application, evaluates financial risks, and conducts due diligence before granting approval.",
    },
    {
      n: "04",
      title: "Loan Disbursement",
      text: "We ensure that the funds are transferred without unnecessary delays, allowing you to utilize them for business expansion, working capital, or personal financial goals. Our team continues to support you post-disbursement with financial planning and repayment guidance.",
      img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80",
      floatingIcon: IndianRupee,
      floatingText: "Once approved, the final agreement is signed, and the loan amount is disbursed to your account as per the agreed terms.",
    },
  ];

  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStep(Number(entry.target.getAttribute('data-index')));
          }
        });
      },
      { threshold: 0.5, rootMargin: "-10% 0px -10% 0px" }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-white/75 relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-24">
          <div className="inline-block px-6 py-2 rounded-full border border-slate-200 text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase mb-6">
            Our Process
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0B1F3A] tracking-tight uppercase">
            Our Roadmap to Your Financial Success
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-32 relative">
          {/* Left Side: Scrolling Content */}
          <div className="w-full lg:w-1/2 lg:pr-16">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} direction={i % 2 === 0 ? "left" : "right"} delay={0.1}>
                <div
                  ref={el => (stepRefs.current[i] = el)}
                  data-index={i}
                  className="min-h-[60vh] flex flex-col justify-center py-20"
                >
                  <div className="relative">
                    <div className="absolute -top-24 -left-8 text-[15rem] font-black text-slate-100/60 select-none leading-none -z-10">
                      {s.n}
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-8 relative text-left uppercase">
                      <span className="inline-block w-12 h-1 bg-amber-500 absolute -bottom-3 left-0" />
                      {s.title}
                    </h3>
                    <p className="text-slate-500 text-lg leading-relaxed max-w-lg text-left">
                      {s.text}
                    </p>
                  </div>

                  {/* Mobile Image (visible only on small screens) */}
                  <div className="lg:hidden mt-12 relative">
                    <div className="rounded-[2.5rem] overflow-hidden shadow-xl">
                      <img src={s.img} alt={s.title} className="w-full aspect-video object-cover" />
                    </div>
                    <div className="mt-6 bg-slate-50 rounded-2xl p-6 border border-slate-100 text-left">
                      <p className="text-sm text-slate-600 leading-relaxed font-medium text-left">
                        {s.floatingText}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Right Side: Sticky Image container */}
          <div className="hidden lg:block w-1/2 sticky top-44 h-[70vh] self-start">
            <div className="relative h-full w-full">
              {/* Image Layer with Clip */}
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] bg-slate-100 border border-slate-100/50">
                {steps.map((s, i) => (
                  <img
                    key={s.n}
                    src={s.img}
                    alt={s.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      activeStep === i ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>

              {/* Floating Card Layer - Outside Clip */}
              {steps.map((s, i) => (
                <div
                  key={s.n + '-card'}
                  className={`absolute bottom-12 -left-12 w-80 transition-all duration-700 ease-in-out ${
                    activeStep === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 pointer-events-none'
                  }`}
                >
                  <div className="bg-white/35 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-white/20 text-left">
                    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 text-slate-800 border border-slate-100">
                      <s.floatingIcon size={32} />
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-bold">
                      {s.floatingText}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        @keyframes bounceSubtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-subtle {
          animation: bounceSubtle 3s ease-in-out infinite;
        }
        @media print {
          body, html, #root {
            margin: 0 !important;
            padding: 0 !important;
            height: auto !important;
            overflow: visible !important;
          }
          header, footer, .print\\:hidden {
            display: none !important;
          }
          main {
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <SectionEyebrow>Testimonials</SectionEyebrow>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>What Our Customers Say</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS.map(t => (
          <div key={t.name} className="p-7 rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill={TEAL} color={TEAL} />)}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">"{t.text}"</p>
            <div className="font-semibold text-sm" style={{ color: NAVY }}>{t.name}</div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-slate-400 mt-8">Individual experiences may vary. MANDANI ASSOCIATE does not guarantee approval or specific outcomes.</p>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="font-display text-3xl sm:text-4xl font-bold" style={{ color: NAVY }}>Common Questions</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FAQS.slice(0, 6).map((f, i) => (
            <ScrollReveal key={i} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.05}>
              <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-300/85 shadow-xl shadow-slate-200/20 hover:border-amber-500/30 hover:bg-white hover:shadow-2xl transition-all duration-300 h-full">
                <h3 className="text-lg font-bold mb-4" style={{ color: "#1D4E89" }}>{f.q}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.a}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "Surat",
    loanType: "",
    message: "",
    termsAccepted: false,
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.termsAccepted) {
      alert("Please accept Terms & Conditions and Privacy Policy.");
      return;
    }

    if (!formData.fullName.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!formData.phone.trim()) {
      alert("Please enter your phone number.");
      return;
    }

    if (!formData.loanType) {
      alert("Please select a loan type.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from("loan_requests")
        .insert([
          {
            full_name: formData.fullName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            city: formData.city,
            loan_type: formData.loanType,
            message: formData.message.trim(),
            terms_accepted: formData.termsAccepted,
          },
        ]);

      if (error) {
        console.error("Supabase error:", error);
      }

      // Direct WhatsApp Message Redirect
      const whatsappMessage = `*New Loan Enquiry - MANDANI ASSOCIATE*%0A%0A` +
        `*Name:* ${encodeURIComponent(formData.fullName.trim())}%0A` +
        `*Phone:* ${encodeURIComponent(formData.phone.trim())}%0A` +
        `*Email:* ${encodeURIComponent(formData.email.trim())}%0A` +
        `*City:* ${encodeURIComponent(formData.city)}%0A` +
        `*Loan Type:* ${encodeURIComponent(formData.loanType)}%0A` +
        `*Message:* ${encodeURIComponent(formData.message.trim() || "N/A")}`;

      const whatsappUrl = `https://wa.me/916352243073?text=${whatsappMessage}`;

      // Open WhatsApp Directly
      window.open(whatsappUrl, "_blank");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        city: "Surat",
        loanType: "",
        message: "",
        termsAccepted: false,
      });

    } catch (error) {
      console.error("Unexpected error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const iconInputCls = "w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-sm text-slate-700 outline-none transition-all focus:border-amber-500 focus:ring-4 focus:ring-amber-500/5 bg-white";

  return (
    <section id="contact" className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 bg-white overflow-hidden">
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
        {/* Left Column */}
        <ScrollReveal direction="left">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.15] mb-4" style={{ color: NAVY }}>
              Contact Us Today, Get<br />
              In Touch With <span style={{ color: TEAL }}>Expert</span>
            </h2>
            <p className="text-slate-500 text-base mb-8 leading-relaxed max-w-md">
              Free loan consultation in Surat — speak with our advisors and get the right bank offer without extra consultancy charges.
            </p>

            <div className="space-y-5 mb-10">
              {/* Call Us */}
              <div className="bg-white rounded-2xl p-5 border-2 border-slate-200/60 shadow-xl flex items-start gap-4 transition-all hover:border-amber-500/30">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(14,154,135,0.1)" }}>
                  <Phone size={18} style={{ color: TEAL }} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</div>
                  <div className="text-base font-bold text-slate-700 leading-tight">+91 99790 43073</div>
                  <div className="text-base font-bold text-slate-700">+91 6352243073</div>
                </div>
              </div>

              {/* Our Office */}
              <div className="bg-white rounded-2xl p-5 border-2 border-slate-200/60 shadow-xl flex items-start gap-4 transition-all hover:border-amber-500/30">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(14,154,135,0.1)" }}>
                  <MapPin size={18} style={{ color: TEAL }} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Our Office</div>
                  <div className="text-sm font-medium text-slate-700 mb-1">
                    <span className="font-bold">Surat —</span> D-2008, 2nd Floor, Central Bazar, Minibazar, Varachha Main Road, Surat-395006.
                  </div>
                  <a href="https://www.google.com/maps/search/?api=1&query=D-2008%2C+2nd+Floor%2C+Central+Bazar%2C+Minibazar%2C+Varachha+Main+Road%2C+Surat-395006" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-amber-600 uppercase tracking-wider hover:underline">View full address</a>
                </div>
              </div>

              {/* Follow Us */}
              <div className="bg-white rounded-2xl p-5 border-2 border-slate-200/60 shadow-xl flex items-center gap-4 justify-between transition-all hover:border-amber-500/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(14,154,135,0.1)" }}>
                    <MessageCircle size={18} style={{ color: TEAL }} />
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Follow Us</div>
                </div>
                <div className="flex gap-2">
                  <a href="tel:+919979043073" className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm text-blue-600 hover:scale-110 transition-transform border border-slate-100"><Phone size={16} /></a>
                  <a href="https://www.facebook.com/share/1DNBYgpQWb/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm text-[#1877F2] hover:scale-110 transition-transform border border-slate-100"><Facebook size={16} fill="currentColor" /></a>
                  <a href="https://www.instagram.com/mandani_associate/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm text-pink-600 hover:scale-110 transition-transform border border-slate-100"><Instagram size={16} /></a>
                  <a href="https://wa.me/919979043073" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm text-green-600 hover:scale-110 transition-transform border border-slate-100"><MessageCircle size={16} fill="currentColor" /></a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Column: Form */}
        <ScrollReveal direction="right">
          <div className="relative group">
            <div className="absolute -top-1 left-0 right-0 h-1.5 bg-amber-500 rounded-t-3xl z-10" />
            <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl p-6 sm:p-10 relative">
              <div className="mb-8">
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.2em] mb-2 block">Contact Form</span>
                <h3 className="font-display text-2xl font-semibold mb-2" style={{ color: NAVY }}>Get A Flexible Schedule</h3>
                <p className="text-slate-500 text-sm">Share your details and we'll call you back with the best loan options in Surat.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      required
                      className={iconInputCls}
                      placeholder="Full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      required
                      type="email"
                      className={iconInputCls}
                      placeholder="Email address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      required
                      className={iconInputCls}
                      placeholder="Phone (10 digits)"
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })}
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <select
                      className={iconInputCls + " appearance-none"}
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    >
                      <option value="Surat">Surat</option>
                      <option value="Ahmedabad">Ahmedabad</option>
                      <option value="Vadodara">Vadodara</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Other">Other</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>

                <div className="relative">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <select
                    className={iconInputCls + " appearance-none"}
                    value={formData.loanType}
                    onChange={(e) => setFormData({ ...formData, loanType: e.target.value })}
                  >
                    <option value="">Select loan type</option>
                    <option value="Personal Loan">Personal Loan</option>
                    <option value="Home Loan">Home Loan</option>
                    <option value="Business Loan">Business Loan</option>
                    <option value="Mortgage Loan">Mortgage Loan</option>
                    <option value="Car Loan">Car Loan</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>

                <div className="relative">
                  <textarea
                    rows={4}
                    className="w-full rounded-xl border border-slate-200 p-4 text-sm text-slate-700 outline-none transition-all focus:border-amber-500 focus:ring-4 focus:ring-amber-500/5 bg-white"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.termsAccepted}
                    onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                    className="mt-1.5 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                  />
                  <span className="text-xs text-slate-400 leading-relaxed">
                    I agree to the <button type="button" className="text-teal-600 hover:underline">Terms & Conditions</button> and <button type="button" className="text-teal-600 hover:underline">Privacy Policy</button> of MANDANI ASSOCIATE.
                  </span>
                </label>

                <PrimaryButton type="submit" full disabled={loading} className="!py-4 shadow-xl shadow-amber-600/20 group">
                  <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  {loading ? "Sending..." : "Send Request"}
                </PrimaryButton>

                <div className="text-center">
                  <p className="text-[10px] text-slate-300">This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</p>
                </div>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ---------------------------- EMI CALCULATOR -------------------------------- */
/* ---------------------------- PDF PRINT COMPONENT --------------------------- */
function PrintableReport({ amt, rate, years, emi, totalPayment, totalInterest, startDate, fullSchedule }) {
  const [startYear, startMonth] = startDate.split("-").map(Number);
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const lastYear = fullSchedule[fullSchedule.length - 1];
  const lastMonth = lastYear?.months[lastYear.months.length - 1];

  const fmtPDF = (n) => "Rs. " + Math.round(n || 0).toLocaleString("en-IN");

  return (
    <div className="hidden print:block p-10 bg-white min-h-screen text-slate-900 font-sans relative">
      <div className="relative z-10 text-left">
        {/* PDF Header */}
        <div className="flex justify-between items-end border-b-4 border-[#3F51B5] pb-6 mb-8 text-[#3F51B5]">
          <h1 className="text-3xl font-bold">Loan Amortization Schedule</h1>
          <p className="text-sm font-semibold tracking-wider">MANDANI ASSOCIATE</p>
        </div>

        {/* LOAN DETAILS */}
        <div className="mb-10">
          <h2 className="text-[14px] font-black text-[#3F51B5] uppercase tracking-[0.2em] mb-4">Loan Details</h2>
          <div className="grid grid-cols-2 border-y-2 border-slate-200 py-6 gap-y-4">
            <DetailRow label="Loan Type" value="Home Loan" />
            <DetailRow label="Principal Amount" value={fmtPDF(amt)} />
            <DetailRow label="Annual Interest Rate" value={rate + "%"} />
            <DetailRow label="Loan Tenure" value={`${years} Yr (${years * 12} Months)`} />
            <DetailRow label="Start Month" value={`${monthNames[startMonth - 1]} ${startYear}`} />
            <DetailRow label="Monthly EMI" value={fmtPDF(emi)} />
          </div>
        </div>

        {/* PAYMENT SUMMARY */}
        <div className="mb-10">
          <h2 className="text-[14px] font-black text-[#3F51B5] uppercase tracking-[0.2em] mb-4">Payment Summary</h2>
          <div className="grid grid-cols-2 border-y-2 border-slate-200 py-6 gap-y-4">
            <DetailRow label="Total Amount Payable" value={fmtPDF(totalPayment)} />
            <DetailRow label="Total Interest Payable" value={fmtPDF(totalInterest)} />
            <DetailRow label="Total Principal" value={fmtPDF(amt)} />
            <DetailRow label="Interest to Principal" value={((totalInterest / (amt || 1)) * 100).toFixed(1) + "%"} />
            <DetailRow label="Loan Paid Off By" value={lastMonth?.month || "N/A"} />
            <DetailRow label="No. of EMIs" value={years * 12} />
          </div>
        </div>

        {/* YEAR-WISE SUMMARY */}
        <div style={{ pageBreakBefore: 'always' }}>
          <h2 className="text-[14px] font-black text-[#3F51B5] uppercase tracking-[0.2em] mb-4">Year-wise Summary</h2>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#3F51B5] text-white">
                <th className="py-3 px-4 text-left font-bold uppercase tracking-wider">Year</th>
                <th className="py-3 px-4 text-right font-bold uppercase tracking-wider">Principal</th>
                <th className="py-3 px-4 text-right font-bold uppercase tracking-wider">Interest</th>
                <th className="py-3 px-4 text-right font-bold uppercase tracking-wider">Total Payment</th>
                <th className="py-3 px-4 text-right font-bold uppercase tracking-wider">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 border-b border-slate-200">
              {fullSchedule.map((row) => (
                <tr key={row.year}>
                  <td className="py-3 px-4 font-bold text-slate-700">{row.year}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{fmtPDF(row.yearlyPrincipal)}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{fmtPDF(row.yearlyInterest)}</td>
                  <td className="py-3 px-4 text-right text-slate-600 font-semibold">{fmtPDF(row.yearlyTotal)}</td>
                  <td className="py-3 px-4 text-right text-slate-900 font-black">{fmtPDF(row.remainingBalance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Contact Us Detail - Shown on Last Page */}
        <div className="mt-16 pt-8 border-t border-slate-100">
          <h2 className="text-[14px] font-black text-[#3F51B5] uppercase tracking-[0.2em] mb-6">Contact Us</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center text-[#3F51B5]">
                <Phone size={16} />
              </div>
              <span className="text-sm font-bold text-slate-700">+91 99790 43073 , +91 6352243073</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center text-[#3F51B5]">
                <Mail size={16} />
              </div>
              <span className="text-sm font-bold text-slate-700">loan.mandaniassociate@gmail.com</span>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center text-[#3F51B5] mt-0.5">
                <MapPin size={16} />
              </div>
              <span className="text-sm font-bold text-slate-700 max-w-lg">
                D-2008, 2nd Floor, Central Bazar, Minibazar, Varachha Main Road, Surat-395006.
              </span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-50 text-center">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.3em]">Generated by MANDANI ASSOCIATE</p>
          <p className="text-[10px] text-slate-300 mt-1">Surat's Trusted Financial Advisors</p>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between px-6">
      <span className="text-slate-500 font-medium">{label}</span>
      <span className="font-bold text-slate-800">{value}</span>
    </div>
  );
}

function EMICalculatorView({ navTo, startApplication, goHomeAndScroll }) {
  const [amt, setAmt] = useState(1000000);
  const [rate, setRate] = useState(10.5);
  const [years, setYears] = useState(5);
  const [startDate, setStartDate] = useState(new Date().toISOString().substring(0, 7));
  const [expandedYear, setExpandedYear] = useState(null);

  const emi = calcEMI(amt, rate, years);
  const totalPayment = emi * years * 12;
  const totalInterest = totalPayment - amt;
  const data = [{ name: "Principal", value: Math.round(amt) }, { name: "Interest", value: Math.round(totalInterest) }];

  const fullSchedule = useMemo(() => {
    let balance = amt;
    const monthlyRate = rate / 12 / 100;
    const yearsArray = [];

    const [startYear, startMonth] = startDate.split("-").map(Number);
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];

    let currentYear = startYear;
    let currentMonthIdx = startMonth - 1; // 0-11

    while (balance > 0.01) {
      const year = currentYear;
      const monthsInYear = [];
      let yearlyPrincipal = 0;
      let yearlyInterest = 0;

      for (let m = currentMonthIdx; m < 12; m++) {
        if (balance <= 0.01) break;

        const interest = balance * monthlyRate;
        const principal = Math.min(emi - interest, balance);

        monthsInYear.push({
          month: `${monthNames[m]} ${year}`,
          emi: principal + interest,
          principal,
          interest,
          balance: Math.max(0, balance - principal)
        });

        yearlyInterest += interest;
        yearlyPrincipal += principal;
        balance -= principal;
      }

      if (monthsInYear.length > 0) {
        yearsArray.push({
          year,
          months: monthsInYear,
          yearlyPrincipal,
          yearlyInterest,
          yearlyTotal: yearlyPrincipal + yearlyInterest,
          remainingBalance: balance < 0.01 ? 0 : balance
        });
      }
      currentYear++;
      currentMonthIdx = 0;
      if (yearsArray.length > years + 2) break;
    }
    return yearsArray;
  }, [amt, rate, years, emi, startDate]);

  return (
    <div className="bg-white">
      <PrintableReport
        amt={amt} rate={rate} years={years} emi={emi}
        totalPayment={totalPayment} totalInterest={totalInterest}
        startDate={startDate} fullSchedule={fullSchedule}
      />
      <div className="print:hidden bg-slate-50/40">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 lg:py-36 bg-[#0B1F3A]">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?auto=format&fit=crop&w=1600&q=80"
              alt="Calculator Background"
              className="w-full h-full object-cover"
              style={{ opacity: 1.0 }}
            />
            <div className="absolute inset-0 bg-[#0B1F3A]/35" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/80 via-transparent to-[#0B1F3A]/80" />
          </div>

          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/50 transition-all hover:bg-white/45">
              <button onClick={() => navTo("home")} className="text-[11px] font-bold text-white hover:text-white transition-colors uppercase tracking-widest">Home</button>
              <span className="text-[11px] font-bold text-white/50">/</span>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Loan Calculator</span>
            </div>

            <h1 className="font-display text-white text-5xl sm:text-7xl font-bold mb-8 leading-tight">
              Loan EMI Calculator
            </h1>

            <p className="text-white text-lg sm:text-xl max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
              Estimate monthly EMI, total interest, and repayment schedule for home, personal, business, education, car, and mortgage loans — with expert guidance.
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              <PrimaryButton onClick={() => goHomeAndScroll("contact")} className="!px-10 !py-3 shadow-xl shadow-amber-500/20">
                Free consultation
              </PrimaryButton>
              <button
                onClick={() => goHomeAndScroll("loans")}
                className="inline-flex items-center gap-2 px-10 py-3 rounded-xl font-bold border-2 border-white/50 text-white hover:bg-white/5 transition-all active:scale-95"
              >
                Our loan services
              </button>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12 -mt-8 relative z-20">
          {/* Floating Actions Menu */}
          <div className="fixed right-4 top-[45%] -translate-y-1/2 z-[60] flex flex-col gap-2">
            <button
              onClick={() => window.print()}
              className="w-8 h-8 rounded-lg bg-[#0B1F3A] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all group relative"
            >
              <FileText size={16} />
              <div className="absolute right-full mr-3 px-2 py-1 rounded-md bg-[#0B1F3A] text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest">
                Download PDF
              </div>
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("repayment-table");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="w-8 h-8 rounded-lg bg-[#0B1F3A] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all group relative"
            >
              <BarChart3 size={16} />
              <div className="absolute right-full mr-3 px-2 py-1 rounded-md bg-[#0B1F3A] text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest">
                Summary Table
              </div>
            </button>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 mb-24">
            {/* Calculator Card */}
            <ScrollReveal direction="left">
            <div className="bg-white rounded-[2rem] border-2 border-slate-100 shadow-[0_40px_80px_-20px_rgba(11,31,58,0.12)] p-6 sm:p-10 h-full flex flex-col justify-between">
              <div className="space-y-8">
                <SliderRow label="Loan Amount" value={amt} setValue={setAmt} min={50000} max={100000000} step={50000} format={fmtINR} />

                <div className="grid sm:grid-cols-2 gap-12">
                   <SliderRow label="Interest Rate (per annum)" value={rate} setValue={setRate} min={5} max={24} step={0.1} format={v => v.toFixed(1) + "%"} />
                   <div className="flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                         <span className="text-sm sm:text-base font-bold text-slate-700">Schedule Start Month</span>
                      </div>
                      <div className="relative group">
                        <input
                          type="month"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="w-full h-[46px] px-5 rounded-xl border border-slate-100 bg-slate-50/50 font-black text-slate-600 outline-none focus:ring-4 focus:ring-amber-500/10 transition-all appearance-none"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-focus-within:text-amber-500 transition-colors">
                          <Clock size={18} />
                        </div>
                      </div>
                   </div>
                </div>

                <SliderRow label="Loan Tenure" value={years} setValue={setYears} min={1} max={30} step={1} format={v => v + " years"} />
              </div>

              {/* Calculation Summary at Lower Side of Calculator */}
              <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-[#0B1F3A] to-[#122A4D] text-white shadow-xl border border-white/10">
                <div className="grid grid-cols-3 gap-2 divide-x divide-white/10 text-center">
                  <div className="px-1">
                    <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-1">Monthly EMI</p>
                    <p className="font-display text-base sm:text-2xl font-extrabold text-white tracking-tight">{fmtINR(emi)}</p>
                  </div>
                  <div className="px-1">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Total Interest</p>
                    <p className="font-display text-sm sm:text-lg font-bold text-amber-300 tracking-tight">{fmtINR(totalInterest)}</p>
                  </div>
                  <div className="px-1">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Total Payable</p>
                    <p className="font-display text-sm sm:text-lg font-bold text-white tracking-tight">{fmtINR(totalPayment)}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <PrimaryButton className="!py-4 !px-10 !text-base !rounded-2xl shadow-xl shadow-amber-500/20 active:scale-[0.98] transition-transform" onClick={() => startApplication("EMI Calculator")}>
                  Apply for This Loan Now
                </PrimaryButton>
              </div>
            </div>
            </ScrollReveal>

            {/* Analysis Card */}
            <ScrollReveal direction="right">
            <div className="bg-white rounded-[2rem] border-2 border-slate-100 shadow-[0_40px_80px_-20px_rgba(11,31,58,0.08)] p-6 sm:p-10 flex flex-col items-center h-full relative group">

              <div className="w-full text-center mb-8">
                <h3 className="text-2xl font-display font-bold text-[#0B1F3A] mb-2">Analysis Breakdown</h3>
                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Principal vs Interest Component</p>
              </div>

              <div className="flex-1 w-full flex items-center justify-center min-h-[300px]">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart style={{ outline: 'none' }}>
                    <Pie
                      data={data}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={8}
                      stroke="none"
                      activeShape={false}
                      isAnimationActive={true}
                    >
                      <Cell fill="#0B1F3A" stroke="none" className="hover:opacity-80 transition-opacity cursor-pointer outline-none" />
                      <Cell fill="#E2C16B" stroke="none" className="hover:opacity-80 transition-opacity cursor-pointer outline-none" />
                    </Pie>
                    <RTooltip
                      contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', fontWeight: 'bold', outline: 'none' }}
                      itemStyle={{ outline: 'none' }}
                      formatter={v => fmtINR(v)}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="w-full grid grid-cols-2 gap-5 mt-12">
                <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 text-center hover:bg-white hover:shadow-xl transition-all duration-300">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-[#0B1F3A]" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Principal</span>
                  </div>
                  <p className="text-xl font-bold text-[#0B1F3A]">{((amt / totalPayment) * 100).toFixed(1)}%</p>
                </div>
                <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 text-center hover:bg-white hover:shadow-xl transition-all duration-300">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-[#E2C16B]" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interest</span>
                  </div>
                  <p className="text-xl font-bold text-amber-600">{((totalInterest / totalPayment) * 100).toFixed(1)}%</p>
                </div>
              </div>
            </div>
            </ScrollReveal>
          </div>

          {/* Stats Bar */}
          <ScrollReveal direction="up" delay={0.2}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-24">
              <StatBox label="Monthly EMI" value={fmtINR(emi)} highlight />
              <StatBox label="Total Interest" value={fmtINR(totalInterest)} />
              <StatBox label="Total Payable" value={fmtINR(totalPayment)} />
            </div>
          </ScrollReveal>

          {/* Repayment Schedule Section (Month-Wise Accordion) */}
          <div id="monthly-schedule" className="mb-24 p-6 sm:p-10 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-2xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-600 text-xs font-bold uppercase tracking-widest mb-3">
                <Clock size={14} /> Schedule Breakdown
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0B1F3A] mb-3">Month-Wise Repayment Schedule</h2>
              <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base">
                Click on any year to view the detailed month-by-month breakdown of principal and interest deductions.
              </p>
            </div>

            <div className="space-y-4">
              {fullSchedule.map((yearData) => {
                const isExpanded = expandedYear === yearData.year;
                return (
                  <div
                    key={yearData.year}
                    className="bg-slate-50/70 rounded-2xl border border-slate-200/80 overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setExpandedYear(isExpanded ? null : yearData.year)}
                      className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 sm:p-7 bg-white hover:bg-slate-50 transition-colors gap-4 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#0B1F3A] text-[#E2C16B] font-display font-bold text-lg flex items-center justify-center shadow-md">
                          {yearData.year}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-[#0B1F3A]">Year {yearData.year}</h3>
                          <p className="text-xs text-slate-400 font-medium">{yearData.months.length} Monthly Installments</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-6 sm:gap-8 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                        <div className="text-left sm:text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Principal</p>
                          <p className="text-sm font-bold text-slate-800">{fmtINR(yearData.yearlyPrincipal)}</p>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interest</p>
                          <p className="text-sm font-bold text-amber-600">{fmtINR(yearData.yearlyInterest)}</p>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Balance</p>
                          <p className="text-sm font-bold text-[#0B1F3A]">{fmtINR(yearData.remainingBalance)}</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 transition-transform">
                          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </div>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200/80 overflow-x-auto">
                        <table className="w-full text-xs sm:text-sm text-left border-collapse min-w-[600px]">
                          <thead>
                            <tr className="border-b border-slate-200 text-slate-400 font-black uppercase tracking-wider text-[10px]">
                              <th className="py-3 px-4">Month</th>
                              <th className="py-3 px-4 text-right">EMI Paid</th>
                              <th className="py-3 px-4 text-right">Principal</th>
                              <th className="py-3 px-4 text-right">Interest</th>
                              <th className="py-3 px-4 text-right">Remaining Balance</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/60 font-medium text-slate-700">
                            {yearData.months.map((m, idx) => (
                              <tr key={idx} className="hover:bg-white transition-colors">
                                <td className="py-3 px-4 font-bold text-[#0B1F3A]">{m.month}</td>
                                <td className="py-3 px-4 text-right font-semibold text-slate-900">{fmtINR(m.emi)}</td>
                                <td className="py-3 px-4 text-right text-emerald-600 font-bold">{fmtINR(m.principal)}</td>
                                <td className="py-3 px-4 text-right text-amber-600 font-bold">{fmtINR(m.interest)}</td>
                                <td className="py-3 px-4 text-right font-black text-[#0B1F3A]">{fmtINR(m.balance)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Year-wise Summary Section (Static Table) */}
          <div id="repayment-table" className="bg-[#0B1F3A] rounded-[2.5rem] p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-2">Year-wise Summary</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-white/10 text-white/50">
                    <th className="px-6 py-6 text-left text-xs font-black uppercase tracking-[0.2em]">Year</th>
                    <th className="px-6 py-6 text-right text-xs font-black uppercase tracking-[0.2em]">Principal</th>
                    <th className="px-6 py-6 text-right text-xs font-black uppercase tracking-[0.2em]">Interest</th>
                    <th className="px-6 py-6 text-right text-xs font-black uppercase tracking-[0.2em]">Total Payment</th>
                    <th className="px-6 py-6 text-right text-xs font-black uppercase tracking-[0.2em]">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {fullSchedule.map((row) => (
                    <tr key={row.year} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-6 font-bold text-white text-lg">{row.year}</td>
                      <td className="px-6 py-6 text-right font-medium text-slate-300">{fmtINR(row.yearlyPrincipal)}</td>
                      <td className="px-6 py-6 text-right font-medium text-slate-300">{fmtINR(row.yearlyInterest)}</td>
                      <td className="px-6 py-6 text-right font-bold text-white">{fmtINR(row.yearlyTotal)}</td>
                      <td className="px-6 py-6 text-right font-bold text-amber-400">{fmtINR(row.remainingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function SliderRow({ label, value, setValue, min, max, step, format }) {
  const sliderRef = useRef(null);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      // If the mouse is over the slider, we prevent page scroll and adjust the value
      if (Math.abs(e.deltaY) < 2) return;
      e.preventDefault();

      // Increased speed multiplier (5x) for faster adjustments
      const speedMultiplier = 5;
      const delta = e.deltaY > 0 ? -step * speedMultiplier : step * speedMultiplier;

      setValue(prev => {
        const newValue = Math.min(Math.max(prev + delta, min), max);
        return newValue;
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [min, max, step, setValue]);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm sm:text-base font-bold text-slate-800">{label}</span>
        <input
          type="text"
          value={value}
          onChange={e => {
            const v = Number(e.target.value.replace(/[^\d.]/g, ""));
            if (!isNaN(v)) setValue(v);
          }}
          className="w-28 sm:w-32 text-right text-sm sm:text-base font-black rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-amber-600 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all opacity-100"
        />
      </div>
      <div className="relative px-1">
        <input
          ref={sliderRef}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={e => setValue(Number(e.target.value))}
          className="w-full cursor-pointer"
        />
        <div className="flex justify-between text-[10px] font-black text-slate-500 mt-4 uppercase tracking-[0.15em]">
          <span>{format(min)}</span>
          <span>{format(max)}</span>
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value, highlight }) {
  return (
    <div className={`rounded-2xl p-5 text-center border-2 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 ${highlight ? 'bg-[#0B1F3A] border-[#0B1F3A]' : 'bg-white border-slate-100'}`}>
      <div className={`text-[10px] mb-1.5 font-black uppercase tracking-[0.2em] ${highlight ? "text-amber-400" : "text-slate-400"}`}>{label}</div>
      <div className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${highlight ? "text-white" : "text-[#0B1F3A]"}`}>{value}</div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-500">
      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} /> {label}
    </div>
  );
}

/* ---------------------------- ELIGIBILITY CHECKER --------------------------- */
function EligibilityView({ navTo, startApplication, goHomeAndScroll }) {
  const [form, setForm] = useState({
    name: "", mobile: "", email: "", employment: "Salaried", income: "", age: "", city: "Surat",
    amount: "", loanType: LOAN_CATEGORIES[0].name, existingEmi: "", creditScore: ""
  });
  const [result, setResult] = useState(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const income = Number(form.income) || 0;
    const existingEmi = Number(form.existingEmi) || 0;
    const requested = Number(form.amount) || 0;
    const disposable = Math.max(income * 0.5 - existingEmi, 0);
    const eligibleAmount = disposable * 60; // rough multiplier over an assumed 5-year tenor, indicative only
    let status = "Below Estimated Eligibility";
    if (requested <= eligibleAmount) status = "Likely Eligible";
    else if (requested <= eligibleAmount * 1.4) status = "Needs Review";
    setResult({ eligibleAmount, status, emiCapacity: disposable });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-36 bg-[#0B1F3A]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1454165833767-027ffea70250?auto=format&fit=crop&w=1600&q=80"
            alt="Eligibility Check"
            className="w-full h-full object-cover"
            style={{ opacity: 1.0 }}
          />
          <div className="absolute inset-0 bg-[#0B1F3A]/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/80 via-transparent to-[#0B1F3A]/80" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/50 transition-all hover:bg-white/45">
            <button onClick={() => navTo("home")} className="text-[11px] font-bold text-white hover:text-white transition-colors uppercase tracking-widest">Home</button>
            <span className="text-[11px] font-bold text-white/50">/</span>
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Eligibility Check</span>
          </div>

          <h1 className="font-display text-white text-5xl sm:text-7xl font-bold mb-8 leading-tight">
            Loan Eligibility Checker
          </h1>

          <p className="text-white text-lg sm:text-xl max-w-4xl mx-auto mb-12 leading-relaxed font-medium">
            Answer a few quick questions to see an indicative eligibility estimate and find the best loan terms in Surat.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <PrimaryButton onClick={() => {
              const el = document.getElementById("eligibility-form");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }} className="!px-10 !py-3 shadow-xl shadow-amber-500/20">
              Check now
            </PrimaryButton>
            <button
              onClick={() => goHomeAndScroll("contact")}
              className="inline-flex items-center gap-2 px-10 py-3 rounded-xl font-bold border-2 border-white/50 text-white hover:bg-white/5 transition-all"
            >
              Expert guidance
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section id="eligibility-form" className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 -mt-12 relative z-20">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12">
          <form onSubmit={submit} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_40px_80px_-20px_rgba(11,31,58,0.12)] p-8 sm:p-12 grid sm:grid-cols-2 gap-8">
            <Field label="Full Name"><input required className={inputCls} placeholder="As per records" value={form.name} onChange={e => set("name", e.target.value)} /></Field>
            <Field label="Mobile Number"><input required className={inputCls} placeholder="10-digit number" value={form.mobile} onChange={e => set("mobile", e.target.value)} /></Field>
            <Field label="Email"><input required type="email" className={inputCls} placeholder="example@mail.com" value={form.email} onChange={e => set("email", e.target.value)} /></Field>
            <Field label="Employment Type">
              <select className={inputCls} value={form.employment} onChange={e => set("employment", e.target.value)}>
                <option>Salaried</option><option>Self Employed</option><option>Business Owner</option><option>Student</option>
              </select>
            </Field>
            <Field label="Monthly Income (₹)"><input required type="number" className={inputCls} placeholder="Net take-home" value={form.income} onChange={e => set("income", e.target.value)} /></Field>
            <Field label="Age"><input required type="number" className={inputCls} placeholder="Years" value={form.age} onChange={e => set("age", e.target.value)} /></Field>
            <Field label="City"><input required className={inputCls} value={form.city} readOnly /></Field>
            <Field label="Required Loan Amount (₹)"><input required type="number" className={inputCls} placeholder="₹" value={form.amount} onChange={e => set("amount", e.target.value)} /></Field>
            <Field label="Loan Type">
              <select className={inputCls} value={form.loanType} onChange={e => set("loanType", e.target.value)}>
                {LOAN_CATEGORIES.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Existing EMI (₹, if any)"><input type="number" className={inputCls} placeholder="₹" value={form.existingEmi} onChange={e => set("existingEmi", e.target.value)} /></Field>
            <div className="sm:col-span-2 mt-4">
              <PrimaryButton type="submit" full className="!py-5 !text-lg !rounded-2xl shadow-xl shadow-amber-500/20">
                Check Eligibility
              </PrimaryButton>
            </div>
          </form>

          <div className="flex flex-col gap-8">
            {result ? (
              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_40px_80px_-20px_rgba(11,31,58,0.12)] p-8 sm:p-12 fade-up h-fit">
                <h3 className="font-display text-2xl font-bold mb-6 text-slate-900">Eligibility Result</h3>
                <div className="mb-8"><Badge status={result.status === "Likely Eligible" ? "Approved" : result.status === "Needs Review" ? "Under Review" : "Rejected"} /></div>

                <div className="grid gap-6 mb-10">
                  <div className="p-6 rounded-3xl bg-slate-900 text-white">
                    <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Est. Eligible Amount</p>
                    <p className="font-display text-4xl font-bold">{fmtINR(result.eligibleAmount)}</p>
                  </div>
                  <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 text-slate-900">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Est. EMI Capacity</p>
                    <p className="font-display text-3xl font-bold">{fmtINR(result.emiCapacity)}<span className="text-sm font-medium text-slate-400">/mo</span></p>
                  </div>
                </div>

                <PrimaryButton full onClick={() => startApplication(form.loanType)} className="!py-4 shadow-lg shadow-amber-500/20">
                  Proceed to Application <ArrowRight size={18} />
                </PrimaryButton>

                <div className="mt-8">
                  <DisclaimerNote compact>
                    Results are indicative. Final approval and terms are subject to lender verification.
                  </DisclaimerNote>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200 p-12 text-center flex-1 flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm mb-6 text-slate-300">
                  <Calculator size={40} />
                </div>
                <h4 className="text-xl font-bold text-slate-700 mb-2">Result Pending</h4>
                <p className="text-sm text-slate-400 max-w-xs leading-relaxed">Fill in the form on the left to see your estimated loan eligibility instantly.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ APPLICATION FORM ---------------------------- */
function ApplyView({ prefill, addApplication, navTo }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", dob: "", mobile: "", email: "", address: "", city: "", state: "", pincode: "",
    employment: "Salaried", company: "", income: "", experience: "", existingLoans: "",
    loanType: prefill || LOAN_CATEGORIES[0].name, amount: "", tenure: "", purpose: "",
    consent: false,
  });
  const [docs, setDocs] = useState(Object.fromEntries(REQUIRED_DOCS.map(d => [d.key, null])));
  const [uploading, setUploading] = useState({});
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleFileUpload = async (key, file) => {
    if (!file) return;

    setUploading(prev => ({ ...prev, [key]: true }));

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = fileName;

      const { error: uploadError } = await supabase.storage
        .from('loan_documents')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('loan_documents')
        .getPublicUrl(filePath);

      setDocs(prev => ({ ...prev, [key]: publicUrl }));
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Upload failed: ' + (error.message || 'Unknown error'));
    } finally {
      setUploading(prev => ({ ...prev, [key]: false }));
    }
  };

  const stepLabels = ["Personal Details", "Employment Details", "Loan Details", "Documents", "Review & Submit"];

  const canNext = () => {
    if (step === 1) return form.name && form.dob && form.mobile && form.email && form.city;
    if (step === 2) return form.income;
    if (step === 3) return form.amount && form.tenure;
    if (step === 4) return true;
    return true;
  };

  const submit = async () => {
    setLoading(true);
    const appId = refNumber();

    try {
      const { error } = await supabase
        .from("loan_applications")
        .insert([{
          id: appId,
          full_name: form.name,
          dob: form.dob || null,
          mobile: form.mobile,
          email: form.email,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          employment_type: form.employment,
          company_name: form.company,
          monthly_income: Number(form.income) || 0,
          experience_years: Number(form.experience) || 0,
          existing_loans: form.existingLoans,
          loan_type: form.loanType,
          loan_amount: Number(form.amount) || 0,
          tenure_years: Number(form.tenure) || 0,
          purpose: form.purpose,
          docs: docs,
        }]);

      if (error) {
        console.error("Supabase error:", error);
        alert("Submission failed: " + error.message);
        return;
      }

      const app = {
        id: appId, name: form.name, mobile: form.mobile, loanType: form.loanType,
        amount: Number(form.amount) || 0, status: "Submitted", consultant: "Unassigned",
        date: new Date().toISOString().slice(0, 10),
      };
      addApplication(app);
      setSubmitted(app);

    } catch (err) {
      console.error(err);
      alert("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <PageShell eyebrow="Application" title="" subtitle="">
        <div className="max-w-lg mx-auto text-center bg-white rounded-2xl border border-slate-100 shadow-sm p-10 fade-up">
          <CheckCircle2 size={48} style={{ color: TEAL }} className="mx-auto mb-5" />
          <h2 className="font-display text-2xl font-semibold mb-6" style={{ color: NAVY }}>Application Submitted Successfully</h2>
          <div className="flex gap-3 justify-center">
            <PrimaryButton onClick={() => navTo("home")}>Back to Home</PrimaryButton>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell eyebrow="Application" title="Loan Application Form" subtitle="Complete the steps below to submit your loan enquiry.">
      <div className="max-w-3xl mx-auto">
        {/* Progress */}
        <div className="flex items-center mb-10">
          {stepLabels.map((label, i) => {
            const n = i + 1;
            const active = n === step, done = n < step;
            return (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold"
                    style={{ backgroundColor: done ? TEAL : active ? NAVY : "#E2E8F0", color: (done || active) ? "white" : "#94A3B8" }}>
                    {done ? <Check size={15} /> : n}
                  </div>
                  <span className="text-[10px] text-slate-400 text-center hidden sm:block w-20">{label}</span>
                </div>
                {n < stepLabels.length && <div className="flex-1 h-0.5 mx-1" style={{ backgroundColor: n < step ? TEAL : "#E2E8F0" }} />}
              </React.Fragment>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7">
          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name"><input className={inputCls} value={form.name} onChange={e => set("name", e.target.value)} /></Field>
              <Field label="Date of Birth"><input type="date" className={inputCls} value={form.dob} onChange={e => set("dob", e.target.value)} /></Field>
              <Field label="Mobile Number"><input className={inputCls} value={form.mobile} onChange={e => set("mobile", e.target.value)} /></Field>
              <Field label="Email"><input type="email" className={inputCls} value={form.email} onChange={e => set("email", e.target.value)} /></Field>
              <div className="sm:col-span-2"><Field label="Address"><input className={inputCls} value={form.address} onChange={e => set("address", e.target.value)} /></Field></div>
              <Field label="City"><input className={inputCls} value={form.city} onChange={e => set("city", e.target.value)} /></Field>
              <Field label="State"><input className={inputCls} value={form.state} onChange={e => set("state", e.target.value)} /></Field>
              <Field label="Pincode"><input className={inputCls} value={form.pincode} onChange={e => set("pincode", e.target.value)} /></Field>
            </div>
          )}
          {step === 2 && (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Employment Type">
                <select className={inputCls} value={form.employment} onChange={e => set("employment", e.target.value)}>
                  <option>Salaried</option><option>Self Employed</option><option>Business Owner</option><option>Student</option>
                </select>
              </Field>
              <Field label="Company / Business Name"><input className={inputCls} value={form.company} onChange={e => set("company", e.target.value)} /></Field>
              <Field label="Monthly Income (₹)"><input type="number" className={inputCls} value={form.income} onChange={e => set("income", e.target.value)} /></Field>
              <Field label="Work Experience (years)"><input type="number" className={inputCls} value={form.experience} onChange={e => set("experience", e.target.value)} /></Field>
              <div className="sm:col-span-2"><Field label="Existing Loans (if any)"><input className={inputCls} value={form.existingLoans} onChange={e => set("existingLoans", e.target.value)} /></Field></div>
            </div>
          )}
          {step === 3 && (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Loan Type">
                <select className={inputCls} value={form.loanType} onChange={e => set("loanType", e.target.value)}>
                  {LOAN_CATEGORIES.map(c => <option key={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Required Amount (₹)"><input type="number" className={inputCls} value={form.amount} onChange={e => set("amount", e.target.value)} /></Field>
              <Field label="Preferred Tenure (years)"><input type="number" className={inputCls} value={form.tenure} onChange={e => set("tenure", e.target.value)} /></Field>
              <div className="sm:col-span-2"><Field label="Purpose of Loan"><textarea rows={3} className={inputCls} value={form.purpose} onChange={e => set("purpose", e.target.value)} /></Field></div>
            </div>
          )}
          {step === 4 && (
            <div className="grid sm:grid-cols-2 gap-4">
              {REQUIRED_DOCS.map(d => (
                <div key={d.key} className="border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold" style={{ color: NAVY }}>{d.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{docs[d.key] ? docs[d.key] : "Not uploaded"}</div>
                  </div>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border"
                    style={{ borderColor: docs[d.key] ? TEAL : "#CBD5E1", color: docs[d.key] ? TEAL_DARK : "#475569" }}>
                    {uploading[d.key] ? (
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current" />
                    ) : docs[d.key] ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <UploadCloud size={14} />
                    )}
                    {uploading[d.key] ? "Uploading..." : docs[d.key] ? "Uploaded" : "Upload"}
                    <input
                      type="file"
                      className="hidden"
                      onChange={e => handleFileUpload(d.key, e.target.files[0])}
                      disabled={uploading[d.key]}
                    />
                  </label>
                </div>
              ))}
              <p className="sm:col-span-2 text-xs text-slate-400 mt-1">Business documents may be requested additionally where applicable.</p>
            </div>
          )}
          {step === 5 && (
            <div>
              <h3 className="font-semibold mb-4" style={{ color: NAVY }}>Review Your Application</h3>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm mb-6">
                <ReviewRow label="Name" value={form.name} />
                <ReviewRow label="Date of Birth" value={form.dob} />
                <ReviewRow label="Mobile" value={form.mobile} />
                <ReviewRow label="Email" value={form.email} />
                <ReviewRow label="City" value={form.city} />
                <ReviewRow label="Employment" value={form.employment} />
                <ReviewRow label="Monthly Income" value={form.income && fmtINR(form.income)} />
                <ReviewRow label="Loan Type" value={form.loanType} />
                <ReviewRow label="Required Amount" value={form.amount && fmtINR(form.amount)} />
                <ReviewRow label="Tenure" value={form.tenure && `${form.tenure} years`} />
                <ReviewRow label="Documents Uploaded" value={`${Object.values(docs).filter(Boolean).length}/${REQUIRED_DOCS.length}`} />
              </div>
              <label className="flex items-start gap-3 mb-6 cursor-pointer">
                <input type="checkbox" checked={form.consent} onChange={e => set("consent", e.target.checked)} className="mt-1" />
                <span className="text-xs text-slate-500">I confirm that the information provided by me is accurate and I consent to being contacted regarding my loan enquiry.</span>
              </label>
              <DisclaimerNote compact>Submitting this application does not guarantee loan approval. Final decisions rest with the lender.</DisclaimerNote>
            </div>
          )}

          <div className="flex items-center justify-between mt-8">
            {step > 1 ? (
              <GhostButton onClick={() => setStep(s => s - 1)}><ArrowLeft size={15} /> Back</GhostButton>
            ) : <span />}
            {step < 5 ? (
              <PrimaryButton onClick={() => canNext() && setStep(s => s + 1)}>Next <ArrowRight size={15} /></PrimaryButton>
            ) : (
              <PrimaryButton onClick={submit} disabled={loading || !form.consent}>
                {loading ? "Submitting..." : "Submit Application"}
              </PrimaryButton>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function ReviewRow({ label, value }) {
  return (
    <div className="flex justify-between border-b border-dashed border-slate-100 py-2">
      <span className="text-slate-400">{label}</span>
      <span className="font-medium text-slate-700">{value || "—"}</span>
    </div>
  );
}

/* ---------------------------------- ABOUT ------------------------------------ */
function AboutView({ navTo, goHomeAndScroll }) {
  const highlights = [
    { title: "Strategic Analysis", desc: "We perform a deep-dive into your financial profile to match you with the right lender." },
    { title: "Lender Negotiations", desc: "Leveraging our 30+ bank partnerships to secure you lower rates and better terms." },
    { title: "Compliance Assurance", desc: "Our team ensures all documentation meets stringent banking standards for first-time success." }
  ];

  const whyUsItems = [
    {
      title: "Long experience",
      icon: Clock3,
      text: "We know this industry well and are aware of the know-hows that speed up approvals."
    },
    {
      title: "Proven consulting track record",
      icon: BarChart3,
      text: "We have successfully delivered more than 5,000+ loan services across Surat and Gujarat."
    },
    {
      title: "We value your time",
      icon: Users,
      text: "Frequent bank visits for documentation and rate negotiation are handled with minimal hassle."
    },
    {
      title: "Faster loan approvals",
      icon: CheckCircle2,
      text: "Complete files at login save pendency clearance time and extra bank visits."
    },
    {
      title: "Free consulting",
      icon: HeartHandshake,
      text: "Free profile analysis with the best suitable loan offers from 30+ lenders."
    },
    {
      title: "Strong lender negotiation",
      icon: Users,
      text: "We negotiate sanction amount & rate of interest with banks on your behalf."
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-36 bg-[#0B1F3A]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1700&q=90"
            alt="About MANDANI Associate"
            className="w-full h-full object-cover"
            style={{ opacity: 0.95 }}
          />
          <div className="absolute inset-0 bg-[#0B1F3A]/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/80 via-transparent to-[#0B1F3A]/80" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/50 transition-all hover:bg-white/45">
            <button onClick={() => navTo("home")} className="text-[11px] font-bold text-white hover:text-white transition-colors uppercase tracking-widest">Home</button>
            <span className="text-[11px] font-bold text-white/50">/</span>
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">About Us</span>
          </div>

          <h1 className="font-display text-white text-4xl sm:text-6xl font-bold mb-8 leading-tight">
            Our Legacy in <span className="text-amber-400">Finance</span>
          </h1>

          <p className="text-white text-lg sm:text-xl max-w-4xl mx-auto mb-12 leading-relaxed font-medium">
            Discover how Mandani Associate has been transforming the borrowing experience for thousands of clients across Gujarat.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <PrimaryButton onClick={() => goHomeAndScroll("contact")} className="!px-10 !py-3 shadow-xl shadow-amber-500/20">
              Speak with a partner
            </PrimaryButton>
          </div>
        </div>
      </section>

      {/* Main Detailed Content Section - Based on Screenshots */}
      <section className="bg-[#FAF9F6] py-16 sm:py-24">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
          <ScrollReveal direction="up">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-amber-500" />
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-amber-600">About Mandani Associate</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B1F3A] mb-10 sm:mb-16 leading-[1.15]">
              Surat's Trusted Finance<br className="hidden sm:block" /> Loan Consultancy
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-10">
            <ScrollReveal direction="left" delay={0.1}>
              <div className="space-y-6 sm:space-y-10 text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
                <p>
                  Finance loan chahiye? Hum banaye ise aasan – that line is not a slogan, it is how we actually work. Every enquiry that reaches us gets the same treatment: we listen to what the money is for, read your papers honestly, and tell you plainly what is possible today and what is not. No jargon, no running around, no false hope.
                </p>
                <p>
                  Mandani Associate is a finance and loan consultancy based in Surat, helping salaried families, shop owners, traders and factory owners across Gujarat arrange the right loan at the right interest rate. We are not a bank – we are your loan partner. One free eligibility check with us is compared across 30+ banks and NBFCs, so you see every offer available for your profile instead of accepting the first one you are shown.
                </p>
                <p>
                  Most people in Surat lose money on a loan not because they were refused, but because they applied at the wrong lender. A home loan that costs 7% at one bank can cost 9.5% at another for the exact same applicant. Over a 20-year tenure that difference is lakhs of rupees. Our job is to read your income profile, CIBIL score and documents first, then place your file with the lender most likely to approve it at the lowest rate — before a single rejection touches your credit report.
                </p>
                <p>
                  We handle the complete range of finance loan services in Surat: home loan, personal loan, car loan, business loan, loan against property, factory loan, machinery loan and term loan, along with balance transfer and top-up on your existing EMIs. Alongside loans we also provide money transfer, credit card assistance and bill payment services at our office, so one visit covers most of your everyday financial work.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <div className="space-y-6 sm:space-y-10 text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
                <p>
                  Everything starts with just two documents — your Aadhaar Card and PAN Card. Walk into our office in Varachha, Surat, or send them on WhatsApp, and your loan process begins within 15–20 minutes. There are no hidden charges, no file-opening surprises and no promises we cannot keep. If a loan is not right for you at this moment, we will tell you that honestly and explain exactly what to fix so it gets approved next time.
                </p>
                <p>
                  A word on interest rates, because this is where most confusion starts. The rate you are quoted is not a fixed number printed on a board — it moves with your CIBIL score, your income stability, the tenure you pick and whether the loan is secured against property. Two people walking into the same bank on the same day can be offered rates two percent apart. Knowing which lender rewards which kind of profile is the whole job, and it is the reason a consultant who compares thirty options will usually beat a customer who applies at one.
                </p>
                <p>
                  The other thing worth understanding is how repeated applications hurt you. Every time a bank pulls your credit report for a fresh loan enquiry, it leaves a hard mark. Four or five of those in a short span makes the next lender nervous, even if your income is perfectly good. This is why we check eligibility before anything is submitted anywhere. One well-placed application protects your score far better than five hopeful ones.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-[1100px] mx-auto px-6 lg:px-10 py-20 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.2em] text-amber-600 bg-amber-50 uppercase mb-8">
                Our Philosophy
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] mb-10" style={{ color: NAVY }}>
                Architecting Your <span className="text-amber-600 italic">Financial Roadmap</span>
              </h2>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed">
                Mandani Associate was founded on the principle of transparency. We realized that navigating the complexities of modern banking shouldn't be a burden for business owners and families. Our approach combines traditional values with modern data-driven strategies.
              </p>

              <div className="space-y-8">
                {highlights.map((h, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0B1F3A] group-hover:text-white transition-all duration-300">
                      <CheckCircle2 size={24} className="text-amber-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{h.title}</h3>
                      <p className="text-slate-500 leading-relaxed max-w-md text-sm">{h.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="relative">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(11,31,58,0.15)] transform -rotate-2 hover:rotate-0 transition-transform duration-700">
                <img
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80"
                  alt="Financial Strategy Session"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
              {/* Experience Badge */}
              <div className="absolute -bottom-10 -right-10 z-20 bg-[#0B1F3A] rounded-[2rem] p-10 shadow-2xl animate-bounce-subtle hidden sm:block">
                <div className="text-amber-400 text-5xl font-bold mb-2">5k+</div>
                <div className="text-white/90 text-xs font-bold uppercase tracking-widest leading-tight">
                  Families & Businesses<br />Empowered Since 2016
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us Grid Section */}
      <section className="max-w-[1050px] mx-auto px-6 lg:px-10 py-20 bg-white">
          <ScrollReveal direction="up">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.2em] text-amber-600 bg-amber-50 uppercase mb-4">
            WHY CHOOSE US
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold mb-6 max-w-4xl mx-auto leading-tight text-[#0B1F3A]">
            Complete Solutions, <span className="text-amber-600">Zero Complications</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-3xl mx-auto">
            From initial consultation to final disbursement, we handle every detail so you can focus on what matters most.
          </p>
        </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyUsItems.map((item, idx) => {
            const Icon = item.icon;
            return (
                 <ScrollReveal direction={idx % 2 === 0 ? "left" : "right"} delay={idx * 0.08}>
              <div key={idx} className="p-10 rounded-[2rem] bg-white/45 backdrop-blur-sm border-2 border-slate-200/60 transition-all duration-300 hover:bg-white hover:shadow-xl hover:shadow-navy-900/5 group text-left shadow-lg">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300 border border-slate-100">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#0B1F3A] mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {item.text}
                </p>
              </div>
                </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-20">
          <DisclaimerNote>
            We help customers understand loan options and navigate the application process. We do not guarantee loan approval or specific interest rates as final decisions are made by the respective financial institutions.
          </DisclaimerNote>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------- DOCUMENTS ----------------------------------- */
function DocumentsView({ navTo, goHomeAndScroll, setSelectedLoanId }) {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-36 bg-[#0B1F3A]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80"
            alt="Documents Background"
            className="w-full h-full object-cover"
            style={{ opacity: 1.0 }}
          />
          <div className="absolute inset-0 bg-[#0B1F3A]/25" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/70 via-transparent to-[#0B1F3A]/70" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/50 transition-all hover:bg-white/45">
            <button onClick={() => navTo("home")} className="text-[11px] font-bold text-white hover:text-white transition-colors uppercase tracking-widest">Home</button>
            <span className="text-[11px] font-bold text-white/50">/</span>
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Documents</span>
          </div>

          <h1 className="font-display text-white text-5xl sm:text-7xl font-bold mb-8 leading-tight">
            Documents You May Need
          </h1>

          <p className="text-white text-lg sm:text-xl max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
            Requirements vary by loan type and lender — here's a general guide to help you prepare your file for a fast approval in Surat.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <PrimaryButton onClick={() => navTo("apply")} className="!px-10 !py-3 shadow-xl shadow-amber-500/20">
              Start your application
            </PrimaryButton>
            <button
              onClick={() => goHomeAndScroll("contact")}
              className="inline-flex items-center gap-2 px-10 py-3 rounded-xl font-bold border-2 border-white/50 text-white hover:bg-white/5 transition-all active:scale-95"
            >
              Ask a consultant
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 -mt-12 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {LOAN_CATEGORIES.filter(loan => loan.id !== 'business' && loan.id !== 'education').map((loan, idx) => {
              return (
                <ScrollReveal key={loan.id} direction={idx % 2 === 0 ? "left" : "right"} delay={idx * 0.05}>
                  <div className="bg-white/55 backdrop-blur-sm rounded-[2.5rem] border-2 border-slate-200/60 transition-all duration-500 overflow-hidden flex flex-col shadow-lg hover:shadow-2xl hover:border-amber-500/30 group">
                    <div className="p-8 flex-grow">
                      <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-500">
                        <loan.icon size={28} />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B1F3A] mb-3">{loan.name}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        Find the complete list of required documents and specific eligibility criteria for {loan.name.toLowerCase()} in Surat.
                      </p>
                    </div>

                    <button
                      onClick={() => { setSelectedLoanId(loan.id); navTo("loan-details"); }}
                      className="w-full py-5 text-sm font-bold transition-all flex items-center justify-center gap-2 bg-slate-50 text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white border-t border-slate-100"
                    >
                      View Requirements & Eligibility <ChevronRight size={18} />
                    </button>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="space-y-10">
            <DisclaimerNote>
              Note: The above list is indicative. Depending on the lending partner and your specific profile, additional documents like business ownership proof, property papers, or guarantor details may be requested.
            </DisclaimerNote>

            <div className="p-10 rounded-[2.5rem] bg-slate-50/80 backdrop-blur-sm border-2 border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-8 shadow-xl">
              <div className="text-center sm:text-left">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Still confused about paperwork?</h3>
                <p className="text-slate-500">Our Surat consultants handle the documentation for you to ensure a high success rate.</p>
              </div>
              <PrimaryButton onClick={() => goHomeAndScroll("contact")} className="!rounded-2xl">
                Get Expert Help
              </PrimaryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ CUSTOMER DASHBOARD ----------------------------- */
function DashboardView({ applications, navTo }) {
  const [tab, setTab] = useState("overview");
  const menu = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "applications", label: "My Applications", icon: FileText },
    { id: "documents", label: "Documents", icon: UploadCloud },
    { id: "offers", label: "Loan Offers", icon: Wallet },
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "support", label: "Support", icon: HelpCircle },
  ];

  const myApps = applications.slice(0, 3);

  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12 grid lg:grid-cols-[240px_1fr] gap-8">
      <aside className="bg-white rounded-2xl border border-slate-100 p-4 h-fit">
        <div className="px-3 py-3 mb-2">
          <div className="text-xs text-slate-400">Welcome back</div>
          <div className="font-display font-semibold" style={{ color: NAVY }}>Aditi Sharma</div>
        </div>
        {menu.map(m => {
          const Icon = m.icon; const active = tab === m.id;
          return (
            <button key={m.id} onClick={() => setTab(m.id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-1 transition-colors"
              style={{ backgroundColor: active ? "rgba(14,154,135,0.1)" : "transparent", color: active ? TEAL_DARK : "#475569" }}>
              <Icon size={16} /> {m.label}
            </button>
          );
        })}
        <button onClick={() => navTo("home")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-500 mt-3 border-t border-slate-100 pt-4">
          <LogOut size={16} /> Logout
        </button>
      </aside>

      <div>
        <h1 className="font-display text-2xl font-semibold mb-6" style={{ color: NAVY }}>Welcome, Aditi Sharma</h1>

        {tab === "overview" && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              <DashCard label="Active Applications" value="2" icon={FileText} />
              <DashCard label="Documents" value="8/10" icon={UploadCloud} />
              <DashCard label="Application Status" value="Under Review" icon={Clock3} small />
              <DashCard label="Next Action" value="Upload bank statement" icon={AlertTriangle} small />
            </div>
            <h3 className="font-semibold mb-3" style={{ color: NAVY }}>Recent Applications</h3>
            <ApplicationsTable apps={myApps} />
          </>
        )}
        {tab === "applications" && <ApplicationsTable apps={applications} />}
        {tab !== "overview" && tab !== "applications" && (
          <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center text-sm text-slate-400">
            {menu.find(m => m.id === tab)?.label} content will appear here once connected to your account.
          </div>
        )}
      </div>
    </section>
  );
}

function DashCard({ label, value, icon: Icon, small }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5">
      <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: "rgba(11,31,58,0.06)" }}>
        <Icon size={16} style={{ color: NAVY }} />
      </div>
      <div className={`font-display font-semibold ${small ? "text-base" : "text-2xl"}`} style={{ color: NAVY }}>{value}</div>
      <div className="text-xs text-slate-400 mt-1">{label}</div>
    </div>
  );
}

function ApplicationsTable({ apps }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-100">
      <table className="w-full text-sm min-w-[600px]">
        <thead><tr style={{ backgroundColor: MIST }}>
          {["Application ID", "Loan Type", "Amount", "Status", "Date"].map(h => (
            <th key={h} className="p-3.5 text-left text-xs font-semibold text-slate-500">{h}</th>
          ))}
        </tr></thead>
        <tbody>
          {apps.map(a => (
            <tr key={a.id} className="border-t border-slate-100">
              <td className="p-3.5 font-medium" style={{ color: NAVY }}>{a.id}</td>
              <td className="p-3.5 text-slate-500">{a.loanType}</td>
              <td className="p-3.5 text-slate-500">{fmtINR(a.amount)}</td>
              <td className="p-3.5"><Badge status={a.status} /></td>
              <td className="p-3.5 text-slate-400">{a.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* -------------------------------- ADMIN DASHBOARD ------------------------------ */
function AdminView({ applications, updateApplicationStatus }) {
  const [tab, setTab] = useState("dashboard");
  const tabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "applications", label: "Applications" },
    { id: "customers", label: "Customers" },
    { id: "documents", label: "Documents" },
    { id: "consultants", label: "Consultants" },
    { id: "products", label: "Loan Products" },
    { id: "reports", label: "Reports" },
  ];

  const counts = useMemo(() => {
    const c = { Total: applications.length, "New": 0, "Under Review": 0, Approved: 0, Rejected: 0, Disbursed: 0, "Pending Documents": 0 };
    applications.forEach(a => {
      if (a.status === "Submitted") c["New"]++;
      if (a.status === "Under Review" || a.status === "Documents Under Review" || a.status === "Eligibility Verification" || a.status === "Lender Review") c["Under Review"]++;
      if (a.status === "Approved") c.Approved++;
      if (a.status === "Rejected") c.Rejected++;
      if (a.status === "Disbursed") c.Disbursed++;
      if (a.status === "Documents Required") c["Pending Documents"]++;
    });
    return c;
  }, [applications]);

  const monthly = [
    { month: "Mar", applications: 42 }, { month: "Apr", applications: 55 }, { month: "May", applications: 61 },
    { month: "Jun", applications: 48 }, { month: "Jul", applications: 70 }, { month: "Aug", applications: 58 + applications.length },
  ];

  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold" style={{ color: NAVY }}>Admin Panel</h1>
          <p className="text-sm text-slate-400">Internal view — demo data only.</p>
        </div>
      </div>

      <div className="flex gap-2 mb-8 border-b border-slate-100 overflow-x-auto">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="px-4 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 -mb-px"
            style={{ borderColor: tab === t.id ? TEAL : "transparent", color: tab === t.id ? NAVY : "#94A3B8" }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "dashboard" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Object.entries(counts).map(([label, value]) => (
            <div key={label} className="bg-white rounded-2xl border border-slate-100 p-5">
              <div className="font-display text-2xl font-semibold" style={{ color: NAVY }}>{value}</div>
              <div className="text-xs text-slate-400 mt-1">{label} Applications</div>
            </div>
          ))}
        </div>
      )}

      {tab === "applications" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full text-sm min-w-[820px]">
            <thead><tr style={{ backgroundColor: NAVY }}>
              {["ID", "Applicant", "Loan Type", "Amount", "Consultant", "Status", "Update"].map(h => (
                <th key={h} className="p-3.5 text-left text-xs font-semibold text-white">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {applications.map((a, i) => (
                <tr key={a.id} style={{ backgroundColor: i % 2 ? "white" : MIST }}>
                  <td className="p-3.5 font-medium" style={{ color: NAVY }}>{a.id}</td>
                  <td className="p-3.5 text-slate-500">{a.name}</td>
                  <td className="p-3.5 text-slate-500">{a.loanType}</td>
                  <td className="p-3.5 text-slate-500">{fmtINR(a.amount)}</td>
                  <td className="p-3.5 text-slate-500">{a.consultant}</td>
                  <td className="p-3.5"><Badge status={a.status} /></td>
                  <td className="p-3.5">
                    <select className="text-xs border border-slate-200 rounded-lg px-2 py-1.5" value={a.status}
                      onChange={e => updateApplicationStatus(a.id, e.target.value)}>
                      {["Submitted", "Under Review", "Documents Required", "Approved", "Rejected", "Disbursed"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "customers" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full text-sm min-w-[600px]">
            <thead><tr style={{ backgroundColor: MIST }}>
              {["Name", "Mobile", "Applications", "Last Activity"].map(h => <th key={h} className="p-3.5 text-left text-xs font-semibold text-slate-500">{h}</th>)}
            </tr></thead>
            <tbody>
              {applications.map(a => (
                <tr key={a.id} className="border-t border-slate-100">
                  <td className="p-3.5 font-medium" style={{ color: NAVY }}>{a.name}</td>
                  <td className="p-3.5 text-slate-500">{a.mobile}</td>
                  <td className="p-3.5 text-slate-500">1</td>
                  <td className="p-3.5 text-slate-400">{a.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "documents" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {applications.map(a => (
            <div key={a.id} className="bg-white rounded-2xl border border-slate-100 p-5">
              <div className="font-semibold text-sm mb-1" style={{ color: NAVY }}>{a.id}</div>
              <div className="text-xs text-slate-400 mb-3">{a.name}</div>
              <div className="flex flex-wrap gap-1.5">
                {REQUIRED_DOCS.slice(0, 4).map(d => (
                  <span key={d.key} className="text-[10px] px-2 py-1 rounded-full" style={{ backgroundColor: MIST, color: "#475569" }}>{d.label}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "consultants" && (
        <div className="grid sm:grid-cols-3 gap-4">
          {[{ name: "S. Rao", load: 6 }, { name: "A. Nair", load: 4 }, { name: "K. Verma", load: 9 }].map(c => (
            <div key={c.name} className="bg-white rounded-2xl border border-slate-100 p-5">
              <div className="font-semibold text-sm" style={{ color: NAVY }}>{c.name}</div>
              <div className="text-xs text-slate-400 mt-1">{c.load} active applications</div>
            </div>
          ))}
        </div>
      )}

      {tab === "products" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full text-sm min-w-[760px]">
            <thead><tr style={{ backgroundColor: MIST }}>
              {["Loan Type", "Indicative Rate", "Max Amount", "Tenure", "Processing Fee"].map(h => <th key={h} className="p-3.5 text-left text-xs font-semibold text-slate-500">{h}</th>)}
            </tr></thead>
            <tbody>
              {LOAN_CATEGORIES.map(c => (
                <tr key={c.id} className="border-t border-slate-100">
                  <td className="p-3.5 font-medium" style={{ color: NAVY }}>{c.name}</td>
                  <td className="p-3.5 text-slate-500">{c.rate}</td>
                  <td className="p-3.5 text-slate-500">Varies by lender</td>
                  <td className="p-3.5 text-slate-500">Varies by lender</td>
                  <td className="p-3.5 text-slate-500">Up to 2.5%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "reports" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <h3 className="font-semibold mb-4 text-sm" style={{ color: NAVY }}>Applications per Month</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} />
                <RTooltip /><Bar dataKey="applications" fill={TEAL} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <h3 className="font-semibold mb-4 text-sm" style={{ color: NAVY }}>Loan Type Distribution</h3>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={LOAN_CATEGORIES.map((c, i) => ({ name: c.name, value: [30, 25, 15, 10, 12, 8][i] }))} dataKey="value" nameKey="name" outerRadius={90}>
                  {LOAN_CATEGORIES.map((c, i) => <Cell key={c.id} fill={[NAVY, TEAL, "#4B7BAF", "#6BC2B0", "#2A4A78", "#89D2C2"][i]} />)}
                </Pie>
                <RTooltip /><Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </section>
  );
}

/* --------------------------------- CIBIL -------------------------------------- */
function CibilScoreView({ navTo, startApplication, goHomeAndScroll }) {
  const [form, setForm] = useState({ name: "", mobile: "", email: "", pan: "", consent: false });
  const [checking, setChecking] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const check = async (e) => {
    e.preventDefault();

    if (!form.consent) {
      alert("Please authorize the CIBIL check.");
      return;
    }

    setChecking(true);

    try {
      const { data, error } = await supabase
        .from("cibil_requests")
        .insert({
          full_name: form.name,
          mobile: form.mobile,
          email: form.email,
          pan: form.pan.toUpperCase(),
          consent: form.consent,
          status: "pending",
        });

      if (error) {
        console.error("Supabase CIBIL error:", error);
        alert("Submission failed: " + error.message);
        return;
      }

      console.log("CIBIL request submitted:", data);
      alert("CIBIL request submitted successfully!");
      setSubmitted(true);

    } catch (error) {
      console.error("Unexpected error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div>
      {/* Hero Section with High Visibility Background */}
      <section className="relative overflow-hidden py-24 lg:py-36 bg-[#0B1F3A]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80"
            alt="Credit Analysis Background"
            className="w-full h-full object-cover"
            style={{ opacity: 1.0 }}
          />
          <div className="absolute inset-0 bg-[#0B1F3A]/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/90 via-transparent to-[#0B1F3A]/90" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/50 transition-all hover:bg-white/45">
            <button onClick={() => navTo("home")} className="text-[11px] font-bold text-white hover:text-white transition-colors uppercase tracking-widest">Home</button>
            <span className="text-[11px] font-bold text-white/50">/</span>
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Check CIBIL</span>
          </div>
          <h1 className="font-display text-white text-4xl sm:text-6xl font-semibold mb-6">Check Your CIBIL Score</h1>
          <p className="text-white text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
            Your CIBIL score decides loan approval, interest rate, and sanction amount.
            Understand where you stand — with free guidance from MANDANI ASSOCIATE.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton onClick={() => {
              const el = document.getElementById("check-form");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }} className="!rounded-full px-8 shadow-xl">Request free assistance</PrimaryButton>
            <button onClick={() => goHomeAndScroll("contact")} className="px-8 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/5 transition-colors backdrop-blur-sm">
              Speak to an advisor
            </button>
          </div>
        </div>
      </section>

      {/* Ranges and Assistance Section */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          {/* Left: Ranges */}
          <ScrollReveal direction="left">
          <div>
            <div className="mb-10">
              <span className="inline-block px-3 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase mb-4" style={{ backgroundColor: "rgba(184,132,46,0.1)", color: TEAL_DARK }}>Score Guide</span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-4" style={{ color: NAVY }}>CIBIL score ranges explained</h2>
              <p className="text-slate-500">Where you fall on the scale affects how lenders view your application.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { range: "300 – 549", label: "POOR", color: "#EF4444", text: "High rejection risk. Lenders may decline or ask for stronger security." },
                { range: "550 – 649", label: "FAIR", color: "#F59E0B", text: "Limited options. Approval possible with higher interest or lower amount." },
                { range: "650 – 749", label: "GOOD", color: "#3B82F6", text: "Most lenders consider you. Reasonable rates and faster processing." },
                { range: "750 – 900", label: "EXCELLENT", color: TEAL, text: "Best offers — lowest rates, highest sanction, and quick disbursal." },
              ].map(r => (
                <div key={r.label} className="bg-white/45 backdrop-blur-sm p-6 rounded-2xl border-2 border-slate-200/60 shadow-lg hover:shadow-xl transition-all">
                  <div className="text-xl font-bold mb-1" style={{ color: NAVY }}>{r.range}</div>
                  <div className="text-xs font-extrabold tracking-widest mb-3" style={{ color: r.color }}>{r.label}</div>
                  <p className="text-sm text-slate-500 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
          </ScrollReveal>

          {/* Right: Assistance Box */}
          <ScrollReveal direction="right">
          <div className="bg-white/55 backdrop-blur-xl rounded-3xl border-2 border-slate-200/60 shadow-2xl p-8 sm:p-10 sticky top-24">
            <div className="space-y-6">
              <Field label="Loan you are planning">
                <select className={inputCls}>
                  {LOAN_CATEGORIES.map(c => <option key={c.id}>{c.name}</option>)}
                </select>
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(184,132,46,0.08)" }}>
                    <CheckCircle2 size={14} style={{ color: TEAL }} />
                  </span>
                  <div className="text-[11px] leading-tight text-slate-500">
                    <strong className="block text-slate-700">Free consultation</strong> no charges for CIBIL guidance
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(59,130,246,0.08)" }}>
                    <Clock size={14} style={{ color: "#3B82F6" }} />
                  </span>
                  <div className="text-[11px] leading-tight text-slate-500">
                    <strong className="block text-slate-700">Quick callback</strong> within 24 working hours
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(15,23,42,0.08)" }}>
                    <Building2 size={14} style={{ color: NAVY }} />
                  </span>
                  <div className="text-[11px] leading-tight text-slate-500">
                    <strong className="block text-slate-700">30+ partners</strong> banks & NBFCs across India
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(184,132,46,0.08)" }}>
                    <Shield size={14} style={{ color: TEAL }} />
                  </span>
                  <div className="text-[11px] leading-tight text-slate-500">
                    <strong className="block text-slate-700">Confidential</strong> your details stay private & secure
                  </div>
                </div>
              </div>

              <PrimaryButton full className="!rounded-full !py-3 shadow-lg shadow-amber-500/20" onClick={() => {
                const el = document.getElementById("check-form");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}>
                Submit for CIBIL assistance
              </PrimaryButton>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Check Form Section */}
      <section id="check-form" className="bg-slate-50 py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            <div className="p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold mb-2" style={{ color: NAVY }}>Check Your Score Free</h2>
              <p className="text-slate-500 text-sm mb-8">Get your detailed credit report and expert advice.</p>

              {submitted ? (
                <div className="text-center py-10 fade-up">
                  <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} style={{ color: TEAL }} />
                  </div>
                  <h3 className="font-semibold text-xl mb-2" style={{ color: NAVY }}>Request Received!</h3>
                  <p className="text-sm text-slate-500 mb-8">Our expert team will analyze your profile and contact you with your CIBIL assessment shortly.</p>
                  <PrimaryButton full onClick={() => startApplication(null)}>Apply for Loan Now</PrimaryButton>
                  <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold text-slate-400 underline decoration-dotted">Check Another Profile</button>
                </div>
              ) : (
                <form onSubmit={check} className="space-y-5">
                  <Field label="Full Name"><input required className={inputCls} placeholder="As per PAN card" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></Field>
                  <Field label="Mobile Number"><input required className={inputCls} placeholder="10-digit number" value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} /></Field>
                  <Field label="Email Address"><input required type="email" className={inputCls} placeholder="example@mail.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></Field>
                  <Field label="PAN Card Number"><input required className={inputCls} placeholder="ABCDE1234F" value={form.pan} onChange={e => setForm({...form, pan: e.target.value})} /></Field>
                  <label className="flex items-start gap-3 cursor-pointer py-2">
                    <input type="checkbox" required checked={form.consent} onChange={e => setForm({...form, consent: e.target.checked})} className="mt-1" />
                    <span className="text-xs text-slate-500 leading-relaxed">
                      I authorize MANDANI ASSOCIATE to pull my credit report and contact me regarding my loan eligibility.
                    </span>
                  </label>
                  <PrimaryButton type="submit" full className={checking ? "opacity-70" : ""}>
                    {checking ? "Checking Score..." : "Get My CIBIL Score"}
                  </PrimaryButton>
                </form>
              )}
            </div>
            <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
              <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
                <Shield size={13} className="text-amber-600" /> Your data is 100% secure and encrypted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Factors Section */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 border-t border-slate-100">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SectionEyebrow>Score Factors</SectionEyebrow>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>What affects your CIBIL score?</h2>
          <p className="text-slate-500 mt-4 text-sm">Understanding these key factors can help you manage and improve your credit health effectively.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Clock3, title: "Repayment history", text: "On-time EMIs and credit card payments build trust. Missed or delayed payments lower your score." },
            { icon: Wallet, title: "Credit utilisation", text: "Using too much of your credit limit regularly can signal financial stress to lenders." },
            { icon: Search, title: "Hard enquiries", text: "Too many loan applications in a short period can temporarily reduce your score." },
            { icon: Layers, title: "Credit mix", text: "A healthy mix of secured (home, LAP) and unsecured (personal) credit shows balanced borrowing." },
            { icon: Hourglass, title: "Credit age", text: "Longer credit history with consistent repayment strengthens your profile over time." },
            { icon: FileText, title: "Outstanding dues", text: "Unsettled defaults, write-offs, or overdue accounts stay on your report and hurt approvals." },
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="p-8 rounded-2xl border-2 border-slate-200/60 bg-white/45 backdrop-blur-sm hover:border-amber-500/30 transition-colors group shadow-lg">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors" style={{ backgroundColor: "rgba(11,31,58,0.04)" }}>
                  <Icon size={22} style={{ color: NAVY }} className="group-hover:text-amber-600 transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-3" style={{ color: NAVY }}>{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/55 backdrop-blur-sm p-8 rounded-2xl border-2 border-slate-200/60 shadow-xl">
              <TrendingUp className="mb-4" style={{ color: TEAL }} />
              <h3 className="font-semibold mb-2" style={{ color: NAVY }}>Improve Your Score</h3>
              <p className="text-sm text-slate-500">Get personalized tips from our experts on how to boost your credit score over time.</p>
            </div>
            <div className="bg-white/55 backdrop-blur-sm p-8 rounded-2xl border-2 border-slate-200/60 shadow-xl">
              <Shield className="mb-4" style={{ color: TEAL }} />
              <h3 className="font-semibold mb-2" style={{ color: NAVY }}>Sanction Amount</h3>
              <p className="text-sm text-slate-500">A better CIBIL score helps you secure higher loan amounts for your needs.</p>
            </div>
            <div className="bg-white/55 backdrop-blur-sm p-8 rounded-2xl border-2 border-slate-200/60 shadow-xl">
              <Briefcase className="mb-4" style={{ color: TEAL }} />
              <h3 className="font-semibold mb-2" style={{ color: NAVY }}>Loan Optimization</h3>
              <p className="text-sm text-slate-500">We help you choose lenders that favor your specific credit profile to ensure approval.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* --------------------------------- LEGAL -------------------------------------- */
function LegalView({ type, setType }) {
  const content = LEGAL_CONTENT[type];
  return (
    <PageShell eyebrow="Legal" title={content.title} subtitle="">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap gap-2 mb-8">
          {Object.entries(LEGAL_CONTENT).map(([k, v]) => (
            <button key={k} onClick={() => setType(k)}
              className="px-4 py-2 rounded-full text-xs font-semibold border"
              style={{ borderColor: type === k ? TEAL : "#E2E8F0", color: type === k ? TEAL_DARK : "#64748B", backgroundColor: type === k ? "rgba(14,154,135,0.08)" : "white" }}>
              {v.title}
            </button>
          ))}
        </div>
        <p className="text-slate-500 leading-relaxed">{content.body}</p>
      </div>
    </PageShell>
  );
}

/* -------------------------------- Page shell ----------------------------------- */
function PageShell({ eyebrow, title, subtitle, children }) {
  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14">
      {(title || eyebrow) && (
        <div className="text-center max-w-2xl mx-auto mb-12">
          {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
          {title && <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-3" style={{ color: NAVY }}>{title}</h1>}
          {subtitle && <p className="text-slate-500">{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  );
}

/* ---------------------------------- Footer -------------------------------------- */
function Footer({ navTo, goHomeAndScroll, setLegalType }) {
  const openLegal = (type) => { setLegalType(type); navTo("legal"); };
  return (
    <footer style={{ backgroundColor: NAVY }} className="text-slate-300 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.7fr_1.8fr] gap-12">
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center border border-white/10 shadow-2xl p-1">
              <img
                src="/mandanilogo.png"
                alt="Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hidden flex-col items-center justify-center text-[#B8842E]">
                 <HomeIcon size={24} strokeWidth={2.5} />
                 <div className="text-[5px] font-black">MA</div>
              </div>
            </div>
            <div className="text-left">
              <span className="block font-display font-bold text-2xl tracking-tight leading-none" style={{ color: GOLD_LIGHT }}>MANDANI</span>
              <span className="block text-[10px] font-black tracking-[0.25em] uppercase mt-1 text-white">Associate</span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mb-8 max-w-xs leading-relaxed">Loans Made Simple. Your trusted partner in financial growth and stable future.</p>
          <div className="flex gap-4">
            {[
              { icon: Phone, href: "tel:+919979043073" },
              { icon: MessageCircle, href: "https://wa.me/919979043073" },
              { icon: Instagram, href: "https://www.instagram.com/mandani_associate/" },
              { icon: Facebook, href: "https://www.facebook.com/share/1DNBYgpQWb/" }
            ].map((social, i) => (
              <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#E2C16B] hover:text-[#0B1F3A] hover:border-[#E2C16B] transition-all duration-300">
                <social.icon size={18} fill={social.icon === Phone || social.icon === Instagram ? "none" : "currentColor"} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Services" items={[...LOAN_CATEGORIES.map(c => c.name), "Subsidy"]} onClick={(it) => {
          if (it === "Subsidy") navTo("subsidy");
          else goHomeAndScroll("loans");
        }} />

        <FooterCol title="Company" items={["About Us", "Contact", "CIBIL", "Careers", "FAQs"]} onClick={(it) => {
          if (it === "About Us") navTo("about");
          else if (it === "Contact") goHomeAndScroll("contact");
          else if (it === "CIBIL") navTo("cibil");
          else if (it === "FAQs") goHomeAndScroll("contact");
        }} />

        <FooterCol title="Legal" items={["Privacy Policy", "Terms & Conditions", "Disclaimer", "Cookie Policy"]} onClick={(it) => {
          const map = { "Privacy Policy": "privacy", "Terms & Conditions": "terms", "Disclaimer": "disclaimer", "Cookie Policy": "cookie" };
          openLegal(map[it]);
        }} />

        <div>
          <h4 className="font-bold text-sm mb-8 uppercase tracking-widest" style={{ color: GOLD_LIGHT }}>Contact Us</h4>
          <ul className="space-y-6">
            <li className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-900 shadow-xl shadow-amber-500/10" style={{ backgroundColor: GOLD_LIGHT }}>
                <Phone size={14} />
              </div>
              <div className="text-sm font-medium">
                <a href="tel:+919979043073" className="hover:text-amber-400 transition-colors">+91 99790 43073</a> ,
                <a href="tel:+916352243073" className="hover:text-amber-400 transition-colors ml-1">+91 6352243073</a>
              </div>
            </li>
            <li className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-900 shadow-xl shadow-amber-500/10" style={{ backgroundColor: GOLD_LIGHT }}>
                <Mail size={14} />
              </div>
              <a href="mailto:loan.mandaniassociate@gmail.com" className="text-sm font-medium hover:text-amber-400 transition-colors">loan.mandaniassociate@gmail.com</a>
            </li>
            <li className="flex items-start gap-4 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-900 shadow-xl shadow-amber-500/10 mt-1" style={{ backgroundColor: GOLD_LIGHT }}>
                <MapPin size={14} />
              </div>
              <a href="https://www.google.com/maps/search/?api=1&query=D-2008%2C+2nd+Floor%2C+Central+Bazar%2C+Minibazar%2C+Varachha+Main+Road%2C+Surat-395006" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-amber-400 transition-colors leading-relaxed">
                D-2008, 2nd Floor, Central Bazar, Minibazar, Varachha Main Road, Surat-395006.
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <span>© 2026 MANDANI ASSOCIATE. All Rights Reserved.</span>
          <div className="flex items-center gap-6">
            <button onClick={() => openLegal("consent")} className="hover:text-white transition-colors">Consent Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items, onClick }) {
  return (
    <div>
      <h4 className="font-bold text-sm mb-8 uppercase tracking-widest" style={{ color: GOLD_LIGHT }}>{title}</h4>
      <ul className="space-y-4">
        {items.map(it => (
          <li key={it}>
            <button onClick={() => onClick(it)} className="text-sm text-slate-400 hover:text-white hover:translate-x-1 transition-all text-left">
              {it}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LoanDetailsView({ loanId, navTo }) {
  const loan = LOAN_CATEGORIES.find(l => l.id === loanId);
  if (!loan) return (
    <div className="bg-slate-50 min-h-screen py-32 px-6 text-center">
      <div className="max-w-md mx-auto bg-white p-12 rounded-[2.5rem] shadow-xl border border-slate-100">
        <AlertTriangle size={48} className="mx-auto text-amber-500 mb-6" />
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Loan Not Found</h2>
        <p className="text-slate-500 mb-8">The loan category you are looking for does not exist or has been removed.</p>
        <PrimaryButton onClick={() => navTo('home')} full>Back to Homepage</PrimaryButton>
      </div>
    </div>
  );

  // Machinery docs
  const machineryDocs = [
    "PAN Card", "Aadhaar Card", "Passport-size Photos",
    "Last 3 Years’ ITR and Audit Reports (if applicable)",
    "GST Certificate", "Udyam Aadhaar",
    "Savings Bank Account Statement (Last 1 year / up to today)",
    "Current Bank Account Statement (Last 1 year / up to today)",
    "ITR ID & Password", "GST ID & Password", "Rent Agreement or sale Deed",
    "House Electricity Bill and Property Tax Bill",
    "If any other loan is currently running: Sanction Letter and Loan Statement (from the date the loan was taken up to today)",
    "Business Photo with the Board and Stock Photo",
    "Machine Quotation"
  ];

  // CC / OD, Business & LAP Docs
  const ccOdDocs = [
    "Adhar Card", "Pan Card", "Udhyam Registration Certificate", "GST Registration & Returns", "12-Month Current/Business Bank Account Statement", "Rent Agreement or sale Deed",
    "All current loan statements with sanction latter", "Current address light bill/vera bill"
  ];

  // Home loan profiles
  const homeSalaried = [
    "Adhar Card", "Pan Card", "Form no 16 (for the last 2 years)", "12 month credited sallary statement",
    "Satakhat (Agreement for Sale)", "6 months sallary slip", "All current loan statements with sanction latter",
    "Current adress light bill/vera bill"
  ];
  const homeBusiness = [
    "Adhar Card", "Pan Card", "Udhyam Registration Certificate", "GST Registration & Returns", "12-Month Current/Business Bank Account Statement", "Satakhat (Agreement for Sale)",
    "All current loan statements with sanction latter", "Current address light bill/vera bill"
  ];

  const defaultDocs = [
    "PAN Card & Aadhaar",
    loan.id === 'personal' ? "GST Registration Proof" : "Latest 3 Months Salary Slips",
    loan.id === 'personal' ? "12 Months Bank Statement" : "6 Months Bank Statement",
    "Address Proof (Utility Bill)",
    "2 Passport Photos",
    loan.id === 'business' || loan.id === 'personal' ? "Business Proof (GST/MSME)" : "Last 2 Years ITR",
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 print:py-0 print:px-0 print:bg-white print:min-h-0">
      <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 print:shadow-none print:border-none print:rounded-none print:w-full print:max-w-none print:m-0">
        {/* Header */}
        <div className="bg-[#0B1F3A] p-8 md:p-12 text-white relative overflow-hidden print:bg-white print:text-[#0B1F3A] print:border-b-4 print:border-amber-500 print:p-4 print:mb-4">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl print:hidden" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center p-1 shadow-2xl print:shadow-none print:border print:border-slate-200">
                  <img src="/mandanilogo.png" className="w-full h-full object-contain" alt="Logo" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight font-display">MANDANI ASSOCIATE</h1>
                  <p className="text-[10px] font-black tracking-[0.3em] opacity-70 uppercase">Surat's Trusted Loan Experts</p>
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-2">{loan.name}</h2>
              <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-[0.2em] text-[10px] print:text-amber-600">
                 <div className="w-10 h-0.5 bg-amber-500/30 print:bg-amber-600" /> Complete Requirement Checklist
              </div>
            </div>
            <button
              onClick={() => window.print()}
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-bold text-sm backdrop-blur-md transition-all flex items-center gap-3 border border-white/20 print:hidden shadow-xl"
            >
              <FileText size={20} /> Download PDF / Print
            </button>
          </div>
        </div>

        <div className="p-8 md:p-16 space-y-16 print:p-8 print:space-y-4">
          {/* Documents Section */}
          <div>
            <div className="flex items-center gap-4 mb-10 print:mb-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm print:border print:border-amber-100">
                <FileCheck size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#0B1F3A]">Required Documentation</h3>
            </div>

            {loan.id === 'home' || loan.id === 'lap' ? (
              <div className="grid md:grid-cols-2 gap-12 print:gap-8">
                <DocList title="Salaried Profile" items={homeSalaried} />
                <DocList title="Business Profile" items={homeBusiness} />
              </div>
            ) : ['machinery', 'business', 'personal'].includes(loan.id) ? (
              <DocList items={loan.id === 'machinery' ? machineryDocs : ccOdDocs} />
            ) : (
              <ul className="grid sm:grid-cols-2 gap-4 print:gap-2">
                {defaultDocs.map((doc, i) => (
                  <DocItem key={i} text={doc} index={i + 1} />
                ))}
              </ul>
            )}
          </div>

          {/* Eligibility Section */}
          <div className="pt-16 border-t border-slate-100 print:pt-4">
            <div className="flex items-center gap-4 mb-10 print:mb-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm print:border print:border-blue-100">
                <Shield size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#0B1F3A]">Eligibility Criteria</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 print:gap-3">
              {loan.eligibility.map((criteria, i) => (
                <div key={i} className="flex items-center gap-5 p-5 rounded-[1.5rem] border-2 border-slate-50 bg-slate-50/30 hover:border-blue-100 transition-all print:p-3 print:border-none print:bg-white print:gap-3 print:break-inside-avoid">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] print:shadow-none print:bg-slate-300" />
                  <span className="text-slate-700 font-bold print:text-sm">{criteria}</span>
                </div>
              ))}
            </div>

            <div className="mt-16 p-10 rounded-[3rem] bg-[#0B1F3A] text-white relative overflow-hidden group print:hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full translate-x-1/3 -translate-y-1/3 blur-3xl" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="text-center md:text-left">
                  <h4 className="text-2xl font-bold mb-3">Expert Document Verification</h4>
                  <p className="text-slate-300 text-sm max-w-md">Don't let missing paperwork delay your approval. Our Surat team pre-checks your file to ensure a 98% sanction success rate.</p>
                </div>
                <button
                   onClick={() => navTo('apply')}
                   className="px-10 py-4 bg-amber-500 text-[#0B1F3A] rounded-2xl font-black shadow-2xl hover:bg-amber-400 transition-all flex items-center gap-3 whitespace-nowrap active:scale-95"
                >
                  Apply with Confidence <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 p-10 text-center bg-slate-50/50 print:bg-white print:border-t-2 print:border-slate-200 print:p-6">
          <p className="text-xs text-slate-400 font-bold leading-relaxed mb-6 print:text-slate-500 print:mb-4">
            Disclaimer: This is an indicative checklist. Final document requirements may vary based on the specific lending partner's internal policies and your individual financial profile assessment.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-[11px] font-black text-slate-500 uppercase tracking-widest print:text-slate-900 print:gap-4">
            <div className="flex items-center gap-2"><MapPin size={14} className="text-amber-500" /> Surat, Gujarat</div>
            <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-200 print:hidden" />
            <div className="flex items-center gap-2"><Phone size={14} className="text-amber-500" /> +91 99790 43073</div>
            <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-200 print:hidden" />
            <div className="flex items-center gap-2"><Mail size={14} className="text-amber-500" /> Mandani Associate</div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-10 flex justify-between items-center text-slate-400 px-4 print:hidden">
        <button onClick={() => navTo('documents')} className="flex items-center gap-3 hover:text-[#0B1F3A] transition-all font-black text-xs uppercase tracking-widest group">
          <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-[#0B1F3A] group-hover:text-white transition-colors">
            <ArrowLeft size={14} />
          </div>
          Back to all documents
        </button>
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Document ID: MA-REF-{loan.id.toUpperCase()}</p>
      </div>
    </div>
  );
}

function DocList({ title, items }) {
  return (
    <div className="space-y-6 print:space-y-3">
      {title && (
        <div className="flex items-center gap-3 mb-6 print:mb-4">
           <div className="w-1.5 h-6 bg-amber-500 rounded-full print:w-1" />
           <h4 className="text-sm font-black text-[#0B1F3A] uppercase tracking-widest">{title}</h4>
        </div>
      )}
      <ul className="space-y-3 print:space-y-1.5">
        {items.map((it, i) => (
          <DocItem key={i} text={it} index={i + 1} />
        ))}
      </ul>
    </div>
  );
}

function DocItem({ text, index }) {
  return (
    <li className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:bg-white hover:border-amber-200 transition-all print:bg-white print:p-1 print:border-none print:rounded-none print:break-inside-avoid">
      <div className="mt-0.5 w-6 h-6 rounded-lg bg-[#0B1F3A] text-white flex items-center justify-center flex-shrink-0 text-[10px] font-bold shadow-lg print:shadow-none print:bg-slate-100 print:text-slate-900 print:w-5 print:h-5 print:rounded print:border print:border-slate-200">
        {index}
      </div>
      <span className="text-slate-700 text-sm font-bold leading-snug print:text-slate-900 print:font-medium">{text}</span>
    </li>
  );
}


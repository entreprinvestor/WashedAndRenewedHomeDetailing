import React, { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Send, 
  X, 
  Shield, 
  MapPin, 
  Check, 
  Phone, 
  Play, 
  Volume2, 
  Maximize, 
  Key, 
  Users, 
  Home, 
  DollarSign, 
  MessageSquare,
  Facebook,
  Instagram,
  Compass,
  FileText,
  ChevronDown,
  Menu,
  UserCheck,
  UserPlus,
  Mic,
  VolumeX,
  PhoneOff
} from "lucide-react";
import Logo from "./components/Logo";

// Images from assets directory
const HERO_IMAGE = "/src/assets/images/New Hero Section.png";
const FOUNDER_IMAGE = "/src/assets/images/colby_strickland_1780784435007.png";
const CHAT_COLBY_IMAGE = "/src/assets/images/Customer Service.png";
const CUSTOMER_SERVICE_ICON = "/src/assets/images/Customer Service Icon.png";
const FOOTER_IMAGE = "/src/assets/images/Updated Icons.svg";

// Generated high-quality section images
const ROOF_IMAGE = "/src/assets/images/roof_wash_shingles_1780785694104.png";
const HOUSE_IMAGE = "/src/assets/images/house_wash_brick_1780785705936.png";
const WINDOW_IMAGE = "/src/assets/images/Window Wash.png";
const DRIVEWAY_IMAGE = "/src/assets/images/driveway_pressure_wash_1780785727639.png";
const DECK_IMAGE = "/src/assets/images/patio_deck_wash_1780785744131.png";
const FENCE_IMAGE = "/src/assets/images/fence_wooden_wash_1780785755289.png";

// Client group images
const OWNERS_IMAGE = "/src/assets/images/happy_family_porch_1780785766799.png";
const REALTORS_IMAGE = "/src/assets/images/Realtor.png";
const MANAGERS_IMAGE = "/src/assets/images/property_management_desk_1780785792346.png";
const INVESTORS_IMAGE = "/src/assets/images/Real Estate Investor.png";

// Service options for the interactive helper
const SERVICES = [
  "Roof Detail",
  "House Wash",
  "Driveway Detail",
  "Walkway Detail",
  "Curb Detail",
  "Patio Detail",
  "Porch Detail",
  "Deck Detail",
  "Fence Detail",
];

// Custom highly polished SVG Components replicating the requested icons perfectly in high resolution
const CustomGoogleIcon = () => (
  <svg viewBox="0 0 64 64" className="h-[42px] w-auto select-none transition-transform duration-200 hover:scale-[1.05]" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Clean circular outline matches line weights of Facebook/Instagram frame wrappers */}
    <circle cx="32" cy="32" r="27" stroke="white" strokeWidth="5.5" fill="none" />
    {/* Bold clean Google letter G logo representation, beautifully centered within */}
    <path d="M41.5 32c0 5.6-4.1 9.5-9.5 9.5-5.2 0-9.5-4.3-9.5-9.5s4.3-9.5 9.5-9.5c2.5 0 4.6.9 6.2 2.3l-2.4 2.4c-1-.9-2.3-1.5-3.8-1.5-3.2 0-6 2.7-6 6.3s2.8 6.3 6 6.3c3.6 0 5-2.5 5.2-3.8H32v-3.2h8.5c.1.5.1 1 .1 1.7z" fill="white" />
  </svg>
);

const CustomYouTubeIcon = () => (
  <svg viewBox="0 0 96 64" className="h-[42px] w-auto select-none transition-transform duration-200 hover:scale-[1.05]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="96" height="64" rx="14" fill="white" />
    <path d="M39 20V44L59 32L39 20Z" fill="#2e4ba4" />
  </svg>
);

const CustomInstagramIcon = () => (
  <svg viewBox="0 0 64 64" className="h-[42px] w-auto select-none transition-transform duration-200 hover:scale-[1.05]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2.5" y="2.5" width="59" height="59" rx="16" stroke="white" strokeWidth="5.5" />
    <circle cx="32" cy="32" r="12" stroke="white" strokeWidth="5.5" />
    <circle cx="45" cy="19" r="3.5" fill="white" />
  </svg>
);

const CustomTikTokIcon = () => (
  <svg viewBox="0 0 64 64" className="h-[42px] w-auto select-none transition-transform duration-200 hover:scale-[1.05]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2.5" y="2.5" width="59" height="59" rx="16" stroke="white" strokeWidth="5.5" />
    <path d="M35 17v20a4 4 0 1 1-4-4h1v-4h-1a8 8 0 1 0 8 8V23.5c2 1.2 4.4 1.7 5.6 1.7v-4c-2.4 0-4.4-1.2-5.6-3.6z" fill="white" />
  </svg>
);

const CustomFacebookIcon = () => (
  <svg viewBox="0 0 64 64" className="h-[42px] w-auto select-none transition-transform duration-200 hover:scale-[1.05]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2.5" y="2.5" width="59" height="59" rx="16" stroke="white" strokeWidth="5.5" />
    <path d="M38 18h-5c-3 0-5 2-5 5v5h-4v5h4v15h6V33h5l1-5h-6v-4c0-1.2.8-2 2-2h4v-4z" fill="white" />
  </svg>
);

const CustomHomeIcon = () => (
  <svg viewBox="0 0 64 64" className="h-[42px] w-auto select-none transition-transform duration-200 hover:scale-[1.05]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="16.5" width="5.5" height="10" fill="white" />
    <path d="M32 11.5L8 31.5H13.5V51.5H50.5V31.5H56L32 11.5Z" fill="white" />
  </svg>
);

const CustomLinkedInIcon = () => (
  <svg viewBox="0 0 64 64" className="h-[42px] w-auto select-none transition-transform duration-200 hover:scale-[1.05]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="16" fill="white" />
    <path d="M22 23.5a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM16 29h6v18.5h-6V29zm9 0h5.5v2.5h.1C31.5 29.5 34 28 38 28c8 0 9.5 5 9.5 11.5V47.5h-6V38c0-2.3-.5-5.3-3.5-5.3-3 0-3.5 2.5-3.5 5.3v9.5h-6V29z" fill="#2e4ba4" />
  </svg>
);

// Highly refined, interactive side-by-side sliding before-after comparison widget
const BeforeAfterSlider = ({ 
  beforeImg, 
  afterImg, 
  title, 
  desc, 
  beforeFilter 
}: { 
  beforeImg: string; 
  afterImg: string; 
  title: string; 
  desc: string; 
  beforeFilter: React.CSSProperties;
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    handlePointerMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handlePointerMove(e.touches[0].clientX);
    }
  };

  return (
    <div className="flex flex-col space-y-4 bg-white p-4 sm:p-6 rounded-none border border-neutral-200/50 shadow-md">
      <div className="flex justify-between items-start gap-4">
        <div className="space-y-1">
          <h4 className="font-sans font-semibold text-neutral-900 text-sm sm:text-base tracking-wide uppercase">{title}</h4>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm leading-relaxed">{desc}</p>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono font-bold tracking-widest text-[#2E4BA4] uppercase shrink-0 py-0.5 px-2 bg-[#2E4BA4]/5 border border-[#2E4BA4]/20 select-none">
          <span>↕ SLIDE</span>
        </div>
      </div>
      
      {/* Comparative Slider Wrapper */}
      <div 
        ref={containerRef}
        onMouseMove={onMouseMove}
        onTouchMove={onTouchMove}
        className="relative w-full aspect-[16/10] overflow-hidden select-none cursor-ew-resize rounded-none shadow-md border border-neutral-200"
      >
        {/* AFTER IMAGE (Base - underneath) */}
        <img 
          src={afterImg} 
          alt={`${title} - After`} 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute right-4 bottom-4 bg-[#2E4BA4] text-white text-[9px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 z-20 shadow-xs select-none">
          AFTER
        </div>

        {/* BEFORE IMAGE (Overlay - clipped) */}
        <div 
          className="absolute inset-0 overflow-hidden pointer-events-none border-r border-white/60 z-10"
          style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
        >
          <img 
            src={beforeImg} 
            alt={`${title} - Before`} 
            referrerPolicy="no-referrer"
            style={beforeFilter}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute left-4 bottom-4 bg-[#b91c1c] text-white text-[9px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 z-20 shadow-xs select-none">
            BEFORE
          </div>
        </div>

        {/* Sliding Handle Slider Bar */}
        <div 
          className="absolute inset-y-0 w-[2px] bg-white cursor-ew-resize shadow-[0_0_8px_rgba(0,0,0,0.5)] z-25 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-[#2E4BA4] flex items-center justify-center font-bold text-sm shadow-[0_4px_12px_rgba(0,0,0,0.25)] border border-[#2E4BA4]/20 select-none">
            ↔
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [userMessage, setUserMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ sender: "bot" | "user"; text: string; time: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [quoteStep, setQuoteStep] = useState(0); // 0 = none, 1 = name, 2 = phone, 3 = address, 4 = service, 5 = success
  const [quoteData, setQuoteData] = useState({ name: "", phone: "", address: "", service: "" });
  
  // Voice & Text Assistant state variables
  const [chatMode, setChatMode] = useState<"init" | "text" | "voice">("init");
  const [isGreetingTypingComplete, setIsGreetingTypingComplete] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState("Connecting...");
  const [voiceStatus, setVoiceStatus] = useState("Connecting...");
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  // Navigation / Router state for /our-results showcase
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
    };
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollToSection = (elementId: string) => {
    if (window.location.pathname !== "/") {
      navigateTo("/");
      setTimeout(() => {
        const el = document.getElementById(elementId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    } else {
      const el = document.getElementById(elementId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // YouTube / Video player state simulators
  const [houseVideoPlaying, setHouseVideoPlaying] = useState(false);
  const [drivewayVideoPlaying, setDrivewayVideoPlaying] = useState(false);

  // Client-side authentication simulator
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(() => localStorage.getItem("washed_renewed_user"));
  const [authMode, setAuthMode] = useState<"signup" | "login" | "gatekeeper">("gatekeeper");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "", company: "" });
  const [authError, setAuthError] = useState("");

  // Testimonials rotating slider state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      name: "Sarah M.",
      role: "Houston Homeowner",
      text: "Washed & Renewed completely transformed our shingles and siding! The dark algae stains were entirely gone in hours. Meticulous attention to detail!",
      initials: "SM",
      color: "from-[#2e4ba4] to-[#7492db]"
    },
    {
      name: "Marcus G.",
      role: "Elite Houston Realtor",
      text: "I consult Colby Strickland for every single listing. Their softwash exterior detailing immediately elevates curb appeal, driving higher buyer offers!",
      initials: "MG",
      color: "from-sky-500 to-blue-600"
    },
    {
      name: "Jennifer D.",
      role: "Property Manager",
      text: "We hired them to renew our entire 42-unit townhouse pathways and roofs. Professional, fully licensed, and cost-effective. Meticulous results!",
      initials: "JD",
      color: "from-blue-600 to-indigo-700"
    },
    {
      name: "David K.",
      role: "Real Estate Investor",
      text: "The walkways and concrete driveway on my latest rehab flip look completely brand new. Absolute top-tier service on a highly accelerated timeline!",
      initials: "DK",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  // Initial bot message when chat is opened
  const toggleChat = () => {
    const opening = !isChatOpen;
    setIsChatOpen(opening);
    if (opening && chatHistory.length === 0) {
      setIsTyping(true);
      setIsGreetingTypingComplete(false);
      setTimeout(async () => {
        setIsTyping(false);
        const segments = [
          "Hi there!\u00A0\u00A0",
          "I'm Colby, founder of Washed & Renewed Home Detailing!\u00A0\u00A0",
          "Welcome to our virtual customer care center!\u00A0\u00A0",
          "To get started today, would you prefer communicating with us through chat, or would you rather speak with us directly to our AI voice agent?"
        ];

        setChatHistory([
          {
            sender: "bot",
            text: "",
            time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
          },
        ]);
        setChatMode("init");

        let currentText = "";
        const delay = 220; // Balanced typing speed = 220ms

        for (let s = 0; s < segments.length; s++) {
          // If it's a structural punctuation segment, insert it directly to preserve the non-breaking spaces
          if (segments[s].endsWith("\u00A0\u00A0")) {
            const plainText = segments[s].replace("\u00A0\u00A0", "");
            const words = plainText.split(" ");
            for (let i = 0; i < words.length; i++) {
              if (words[i] !== "") {
                const space = (i === words.length - 1 ? "" : " ");
                currentText += words[i] + space;
                setChatHistory((prev) => {
                  if (prev.length === 0) return prev;
                  const updated = [...prev];
                  updated[0] = {
                    ...updated[0],
                    text: currentText
                  };
                  return updated;
                });
                await new Promise((resolve) => setTimeout(resolve, delay));
              }
            }
            currentText += "\u00A0\u00A0"; // Forces the clean, visible space block before the next sentence starts typing
            setChatHistory((prev) => {
              if (prev.length === 0) return prev;
              const updated = [...prev];
              updated[0] = {
                ...updated[0],
                text: currentText
              };
              return updated;
            });
          } else {
            const words = segments[s].split(" ");
            for (let i = 0; i < words.length; i++) {
              if (words[i] !== "") {
                currentText += words[i] + " ";
                setChatHistory((prev) => {
                  if (prev.length === 0) return prev;
                  const updated = [...prev];
                  updated[0] = {
                    ...updated[0],
                    text: currentText
                  };
                  return updated;
                });
                await new Promise((resolve) => setTimeout(resolve, delay));
              }
            }
          }
        }
        setIsGreetingTypingComplete(true);
      }, 1000);
    }
  };

  const handleSelectChatMode = (mode: "text" | "voice") => {
    const timeString = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    if (mode === "text") {
      setChatMode("text");
      setChatHistory((p) => [...p, { sender: "user", text: "💬 Chat via Text", time: timeString }]);
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setChatHistory((p) => [
          ...p,
          {
            sender: "bot",
            text: "Excellent choice! Let's chat here via text. How can I help you renew your property's shine today? Or would you like to start an Instant Estimate? ✨",
            time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
          }
        ]);
      }, 1000);
    } else {
      setChatMode("voice");
      setChatHistory((p) => [...p, { sender: "user", text: "🗣️ Speak with Voice Agent", time: timeString }]);
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setVoiceStatus("Connected Live");
        setVoiceTranscript("Hi there! I'm Colby. I can hear you perfectly. What can we wash and renew for you today? Siding, roof, concrete driveways?");
      }, 1000);
    }
  };

  // Chat message submission
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!userMessage.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const currentMsg = userMessage.trim();
    
    // Add user message to history
    setChatHistory((p) => [...p, { sender: "user", text: currentMsg, time: timeString }]);
    setUserMessage("");

    // Simulate Colby typing
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let replyText = "Thank you for reaching out! We would be delighted to wash and renew your residential surfaces. You can also directly call me at (713) 555-0199 for an instant booking!";
      
      const query = currentMsg.toLowerCase();
      if (query.includes("quote") || query.includes("price") || query.includes("cost") || query.includes("estimate") || query.includes("discount") || query.includes("book")) {
        replyText = "I'd love to organize a free, zero-obligation custom estimate for your home (including your 10% first booked appointment discount!). Click the 'Instant Estimate' button below to start our quick request form right here in our chat.";
      } else if (query.includes("mold") || query.includes("algae") || query.includes("mildew") || query.includes("clean") || query.includes("service")) {
        replyText = "We specialize in removing stubborn mold, mildew, and black algae from roofs, siding, driveways, decks, and fences. We utilize professional soft-washing and heat-regulated pressure systems to protect and renew your surface completely.";
      } else if (query.includes("houston") || query.includes("location") || query.includes("where")) {
        replyText = "Washed & Renewed is proudly based in the city of Houston, Texas! We service the entire Greater Houston area including Katy, Sugar Land, Spring, Pearland, Cypress, and surrounding neighborhoods.";
      } else if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
        replyText = "Greetings! Hope you're having a wonderful day. Let me know if you have any questions about exterior cleaning, or if you'd like to draft up a detailing quote!";
      }

      setChatHistory((p) => [...p, { sender: "bot", text: replyText, time: timeString }]);
    }, 1200);
  };

  // Fast interaction quick-replies
  const triggerQuickReply = (text: string, response: string) => {
    const timeString = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    setChatHistory((p) => [...p, { sender: "user", text, time: timeString }]);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setChatHistory((p) => [...p, { sender: "bot", text: response, time: timeString }]);
    }, 1000);
  };

  const startInstantQuote = () => {
    setQuoteStep(1);
    setIsChatOpen(true);
    const timeString = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    setChatHistory((p) => [...p, { sender: "bot", text: "Excellent! Let's build your free custom estimate. First, what is your name?", time: timeString }]);
  };

  const handleQuoteInput = (text: string) => {
    const timeString = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    setChatHistory((p) => [...p, { sender: "user", text, time: timeString }]);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      if (quoteStep === 1) {
        setQuoteData((p) => ({ ...p, name: text }));
        setQuoteStep(2);
        setChatHistory((p) => [...p, { sender: "bot", text: `Nice to meet you, ${text}! What is the best phone number to reach you or send your quote summary to?`, time: timeString }]);
      } else if (quoteStep === 2) {
        setQuoteData((p) => ({ ...p, phone: text }));
        setQuoteStep(3);
        setChatHistory((p) => [...p, { sender: "bot", text: "Got it. Perfect. What is the street address of the home we will be detailing?", time: timeString }]);
      } else if (quoteStep === 3) {
        setQuoteData((p) => ({ ...p, address: text }));
        setQuoteStep(4);
        setChatHistory((p) => [
          ...p,
          { sender: "bot", text: "Thank you! Finally, select which services you are interested in today:", time: timeString }
        ]);
      }
    }, 800);
  };

  const selectQuoteService = (service: string) => {
    const timeString = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    setChatHistory((p) => [...p, { sender: "user", text: `I need ${service}`, time: timeString }]);
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setQuoteData((p) => ({ ...p, service }));
      setQuoteStep(5);
      setChatHistory((p) => [
        ...p,
        {
          sender: "bot",
          text: `🎉 All set! Thank you, ${quoteData.name}. I have received your request to detail the property at ${quoteData.address} for ${service}.\n\nOur team is drafting up your customizable estimate now (including your 10% Let's Talk promo!), and we'll reach out to you shortly at ${quoteData.phone}!`,
          time: timeString
        }
      ]);
    }, 1000);
  };

  return (
    <div className="relative w-full min-h-screen bg-white text-neutral-800 selection:bg-blue-100 selection:text-blue-900 scroll-smooth font-sans" id="website-root">
      
      {/* PANEL 1: HERO SECTION - Exact User Uploaded Image Only */}
      <section 
        className="relative w-full h-[100svh] flex items-center justify-center bg-white border-b border-neutral-100"
        id="hero-section"
      >
        {/* Clean, utility-sized header navigation overlay container (compact borderless) */}
        <div 
          style={{ 
            display: "flex", 
            justifyContent: "flex-end", 
            alignItems: "flex-start", 
            paddingTop: "16px", 
            paddingBottom: "16px", 
            paddingRight: "16px", 
            boxSizing: "border-box",
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 30,
            pointerEvents: "none"
          }}
          className="bg-transparent border-none" 
          id="hero-header-overlay"
        >
          <div 
            className="pointer-events-auto flex items-center justify-end" 
            style={{ 
              gap: "16px", 
              height: "48px", 
              boxSizing: "border-box" 
            }}
            id="header-nav-inner-container"
          >
            
            {/* Desktop Navigation Layout - Visible 1024px and up */}
            <nav className="hidden lg:flex items-center" style={{ gap: "16px" }} id="desktop-nav-menu">
              
              {/* 1. HOME */}
              <a 
                onClick={() => handleScrollToSection("hero-section")}
                className="font-sans font-medium text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer select-none no-underline not-italic py-2"
              >
                HOME
              </a>

              {/* 2. ABOUT US */}
              <a 
                onClick={() => handleScrollToSection("meet-the-founder")}
                className="font-sans font-medium text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer select-none no-underline not-italic py-2"
                id="nav-about-us"
              >
                ABOUT US
              </a>

              {/* 3. OUR SERVICES */}
              <a 
                onClick={() => handleScrollToSection("services-parent-container")}
                className="font-sans font-medium text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer select-none no-underline not-italic py-2"
                id="nav-our-services"
              >
                OUR SERVICES
              </a>

              {/* 4. OUR CLIENTS */}
              <a 
                onClick={() => handleScrollToSection("clients-parent-container")}
                className="font-sans font-medium text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer select-none no-underline not-italic py-2"
                id="nav-our-clients"
              >
                OUR CLIENTS
              </a>

              {/* 5. OUR RESULTS */}
              <a 
                onClick={() => {
                  navigateTo("/our-results");
                }}
                className="font-sans font-medium text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer select-none no-underline not-italic py-2"
              >
                Our Results
              </a>

              {/* 6. PARTNERSHIP PROGRAMS */}
              <a 
                onClick={() => handleScrollToSection("clients-details")}
                className="font-sans font-medium text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer select-none no-underline not-italic py-2"
              >
                Partnership Programs
              </a>

              {/* 7. Dedicated Sleek Log In & Sign Up CTA Container */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", fontFamily: '"Montserrat", "Inter", sans-serif' }} id="header-auth-cta-container">
                <a 
                  href="/login" 
                  onClick={(e) => {
                    e.preventDefault();
                    setAuthMode("gatekeeper");
                    setIsAuthModalOpen(true);
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "12px 36px",
                    borderRadius: "50px",
                    backgroundColor: "#2E4BA4",
                    color: "#FFFFFF",
                    fontSize: "20px",
                    fontWeight: 300,
                    letterSpacing: "-0.03em",
                    textTransform: "uppercase",
                    boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                    cursor: "pointer",
                    transition: "all 0.2s ease-in-out",
                    border: "none",
                    whiteSpace: "nowrap",
                    textAlign: "center",
                    boxSizing: "border-box",
                    fontFamily: '"Montserrat", "Inter", sans-serif',
                    height: "48px"
                  }}
                  id="header-book-now-button"
                >
                  Book Now
                </a>
              </div>

            </nav>

            {/* Mobile Hamburger toggle (Below 1024px) */}
            <div className="lg:hidden flex items-center" id="mobile-nav-toggle-wrapper">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-black hover:text-[#2E4BA4] transition-colors focus:outline-none cursor-pointer"
                id="mobile-nav-toggle-btn"
                aria-label="Toggle Menu"
              >
                <Menu className="w-6 h-6 stroke-[2.5]" />
              </button>
            </div>

          </div>

          {/* Mobile Navigation Dropdown Drawer Container */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="absolute top-[65px] left-4 right-4 bg-white/95 backdrop-blur-md shadow-2xl border border-neutral-100 rounded-3xl z-50 flex flex-col p-6 space-y-4 lg:hidden pointer-events-auto"
                id="mobile-nav-drawer"
              >
                <a 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const el = document.getElementById("hero-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] font-medium uppercase font-sans transition-colors duration-200 cursor-pointer block no-underline not-italic py-2"
                >
                  HOME
                </a>
                
                {/* 2. ABOUT US */}
                <a 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const el = document.getElementById("meet-the-founder");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] font-medium uppercase font-sans transition-colors duration-200 cursor-pointer block no-underline not-italic py-2 border-t border-neutral-100 pt-3"
                >
                  ABOUT US
                </a>

                {/* 3. OUR SERVICES */}
                <a 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const el = document.getElementById("services-parent-container");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] font-medium uppercase font-sans transition-colors duration-200 cursor-pointer block no-underline not-italic py-2 border-t border-neutral-100 pt-3"
                >
                  OUR SERVICES
                </a>

                {/* 4. OUR CLIENTS */}
                <a 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const el = document.getElementById("clients-parent-container");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] font-medium uppercase font-sans transition-colors duration-200 cursor-pointer block no-underline not-italic py-2 border-t border-neutral-100 pt-3"
                >
                  OUR CLIENTS
                </a>

                {/* 5. OUR RESULTS */}
                <a 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigateTo("/our-results");
                  }}
                  className="text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] font-medium uppercase font-sans transition-colors duration-200 cursor-pointer block no-underline not-italic py-2 border-t border-neutral-100 pt-3"
                >
                  Our Results
                </a>

                {/* 6. PARTNERSHIP PROGRAMS */}
                <a 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const el = document.getElementById("clients-details");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-black hover:text-[#2E4BA4] text-xs tracking-[0.24em] font-medium uppercase font-sans transition-colors duration-200 cursor-pointer block no-underline not-italic py-2 border-t border-neutral-100 pt-3"
                >
                  Partnership Programs
                </a>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", margin: "16px auto 24px auto", fontFamily: '"Montserrat", "Inter", sans-serif' }} className="border-t border-neutral-100 pt-4 w-full">
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthMode("gatekeeper");
                      setIsAuthModalOpen(true);
                    }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "12px 36px",
                      borderRadius: "50px",
                      backgroundColor: "#2E4BA4",
                      color: "#FFFFFF",
                      fontSize: "20px",
                      fontWeight: 300,
                      letterSpacing: "-0.03em",
                      textTransform: "uppercase",
                      boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                      cursor: "pointer",
                      transition: "all 0.2s ease-in-out",
                      border: "none",
                      whiteSpace: "nowrap",
                      boxSizing: "border-box",
                    }}
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        <img
          src={HERO_IMAGE}
          alt="Washed and Renewed Home Detailing"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain pointer-events-none select-none max-w-7xl mx-auto px-4"
          id="hero-image-full"
        />
        
        {/* Elegant down scroll indicator */}
        <div 
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 cursor-pointer group z-10"
          onClick={() => {
            const el = document.getElementById("services-parent-container");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          id="scroll-instruction"
        >
          <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="text-neutral-400 group-hover:text-[#2e4ba4] transition-colors"
          >
            <ChevronDown className="w-5 h-5 stroke-[2.5]" />
          </motion.div>
        </div>
      </section>

      {/* MEET THE FOUNDER SECTION */}
      <section className="relative w-full bg-white pt-2 pb-16 md:pt-4 md:pb-24" id="meet-the-founder">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Cleanly Framed Professional Headshot in 3:4 aspect ratio */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[420px] aspect-[3/4] relative rounded-2xl overflow-hidden shadow-2xl border border-neutral-100 bg-neutral-50 flex items-center justify-center">
                <img
                  src="/src/assets/images/founder_headshot_1781886505752.jpg"
                  alt="Colby Strickland - Founder of Washed & Renewed Home Detailing"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Narrative elements */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 
                className="text-5xl md:text-6xl text-black mb-8 select-none"
                style={{
                  fontFamily: "'Breathing', sans-serif",
                  fontWeight: "normal",
                  textTransform: "none",
                  letterSpacing: "normal",
                }}
              >
                Meet the founder
              </h2>
              
              <div className="space-y-6 text-neutral-800 text-base md:text-lg leading-relaxed font-sans font-normal antialiased">
                <p className="italic text-neutral-600">
                  As your go-to residential exterior home detailing service...
                </p>
                
                <p>
                  Washed & Renewed Home Detailing serves as a dedicated soft wash / pressure wash company established in the beautiful city of Houston, Texas, while proudly servicing the Bryan, College Station, Navasota, and surrounding areas.
                </p>
                
                <p>
                  We specialize in removing mold, mildew, algae, streaks and stains from roofs, homes, windows, entranceway curbs, driveways, walkways, porches, patios, decks, and fences ...
                </p>
                
                <p>
                  And strive to become the go-to exterior home detailing service every homeowner, realtor, property manager, and real estate investor calls upon before appraising, listing, leasing, selling, or showing their properties.
                </p>
                
                <p className="font-semibold text-neutral-900 border-l-4 border-[#2E4AA4] pl-4 italic my-8 leading-snug">
                  "Whether your property suffers from mold, mildew, algae, streaks or stains, send us a message or give us a call; <span className="whitespace-nowrap">We'll wash and renew it all!</span>"
                </p>
                
                <div className="pt-6 font-bold tracking-wider text-black text-sm md:text-base border-t border-neutral-100 uppercase">
                  — COLBY STRICKLAND
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PANEL 3: OUR SERVICES */}
      <section className="relative w-full bg-white pb-0" id="services-parent-container">
        
        {/* Color Gradient Banner with 5 custom-designed cards replicating the screenshot exactly */}
        <div 
          className="w-full bg-gradient-to-r from-[#2E4BA4] to-white py-10 md:py-12 mb-0 shadow-[0_4px_30px_rgba(46,75,164,0.04)]"
          id="services-gradient-banner"
        >
          <div className="max-w-5xl mx-auto px-6 text-center">
            {/* Header mapped container to smoothly accept future <img> tags for custom transparent typography assets */}
            <div className="relative inline-flex items-center justify-center min-h-[60px] max-w-full" id="header-typography-services">
              {/* Future transparent typography image asset placeholder */}
              {/* <img src="" alt="Our Services Typography" className="max-h-24 w-auto hidden" /> */}
              <h2 className="font-handwriting text-5xl md:text-6xl text-white font-normal mb-2 tracking-wide select-none" style={{ fontFamily: "'Breathing', cursive" }}>
                our services
              </h2>
            </div>
            
            {/* Symmetrical Montserrat Subtitle, All-caps, medium weight, clean & corporate */}
            <p className="font-sans font-medium text-[#000000]/85 text-xs sm:text-sm tracking-[0.24em] uppercase mt-2 mb-8 select-none">
              COMMITTED TO RESTORING THE NATURAL BRILLIANCE OF YOUR HOME
            </p>
            
            {/* The 9 custom cards replicating the colors, custom hand-made SVGs and spacing */}
            <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2 sm:gap-3 mt-4 max-w-6xl mx-auto" id="services-glass-icons">
              {[
                { 
                  id: "service-roof-detail", 
                  title: "Roof Detail",
                  bgClass: "bg-[#2E4BA4] hover:bg-[#2E4BA4]/90 border border-white/10", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60%] h-[60%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <path d="M12 60 L50 25 L88 60" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M28 46 V30 H38 V39" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  ) 
                },
                { 
                  id: "service-house-wash", 
                  title: "House Wash",
                  bgClass: "bg-[#2E4BA4]/95 hover:bg-[#2E4BA4]/95 border border-white/15", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[65%] h-[65%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <path d="M15 52 L50 20 L85 52 V80 H55 V55 H35 V80 H15 Z" fill="white" />
                    </svg>
                  ) 
                },
                { 
                  id: "service-driveway-detail", 
                  title: "Driveway Detail",
                  bgClass: "bg-[#2E4BA4]/90 hover:bg-[#2E4BA4]/95 border border-white/20", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60%] h-[60%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <path d="M20 85 L35 15 H65 L80 85 Z" fill="white" />
                      <path d="M50 25 V75" stroke="#2E4BA4" strokeWidth="4" strokeDasharray="8 8" />
                    </svg>
                  ) 
                },
                { 
                  id: "service-walkway-detail", 
                  title: "Walkway Detail",
                  bgClass: "bg-[#2E4BA4]/85 hover:bg-[#2E4BA4]/95 border border-white/25", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="white" xmlns="http://www.w3.org/2000/svg" className="w-[60%] h-[60%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <circle cx="35" cy="25" r="12" fill="white" />
                      <circle cx="65" cy="45" r="14" fill="white" />
                      <circle cx="30" cy="70" r="16" fill="white" />
                    </svg>
                  ) 
                },
                { 
                  id: "service-curb-detail", 
                  title: "Curb Detail",
                  bgClass: "bg-[#2E4BA4]/80 hover:bg-[#2E4BA4]/95 border border-white/30", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60%] h-[60%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <rect x="15" y="60" width="70" height="20" fill="white" rx="2" />
                      <path d="M15 50 H85" stroke="white" strokeWidth="6" strokeLinecap="round" />
                      <circle cx="35" cy="35" r="5" fill="white" />
                      <circle cx="65" cy="35" r="5" fill="white" />
                    </svg>
                  ) 
                },
                { 
                  id: "service-patio-detail", 
                  title: "Patio Detail",
                  bgClass: "bg-[#2E4BA4]/75 hover:bg-[#2E4BA4]/85 border border-white/10", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60%] h-[60%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <path d="M50 15 V85" stroke="white" strokeWidth="6" strokeLinecap="round" />
                      <path d="M15 50 Q 50 15 85 50 Z" fill="white" />
                    </svg>
                  ) 
                },
                { 
                  id: "service-porch-detail", 
                  title: "Porch Detail",
                  bgClass: "bg-[#2E4BA4]/70 hover:bg-[#2E4BA4]/80 border border-white/15", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60%] h-[60%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <path d="M20 80 H80" stroke="white" strokeWidth="6" strokeLinecap="round" />
                      <path d="M30 80 V45 H70 V80" stroke="white" strokeWidth="6" strokeLinejoin="round" fill="none" />
                      <path d="M15 45 L50 20 L85 45 Z" fill="white" />
                    </svg>
                  ) 
                },
                { 
                  id: "service-deck-detail", 
                  title: "Deck Detail",
                  bgClass: "bg-[#2E4BA4]/65 hover:bg-[#2E4BA4]/75 border border-white/20", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60%] h-[60%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <rect x="15" y="15" width="70" height="12" fill="white" rx="1.5" />
                      <rect x="15" y="33" width="70" height="12" fill="white" rx="1.5" />
                      <rect x="15" y="51" width="70" height="12" fill="white" rx="1.5" />
                      <rect x="15" y="69" width="70" height="12" fill="white" rx="1.5" />
                      <path d="M25 21 C35 21 40 21 45 21" stroke="#2E4BA4" strokeWidth="2" strokeLinecap="round" />
                      <path d="M55 21 C65 21 70 21 75 21" stroke="#2E4BA4" strokeWidth="2" strokeLinecap="round" />
                      <path d="M20 39 Q35 39 50 39" stroke="#2E4BA4" strokeWidth="2" strokeLinecap="round" />
                      <path d="M30 57 Q45 57 60 57" stroke="#2E4BA4" strokeWidth="2" strokeLinecap="round" />
                      <path d="M40 75 Q55 75 70 75" stroke="#2E4BA4" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  ) 
                },
                { 
                  id: "service-fence-detail", 
                  title: "Fence Detail",
                  bgClass: "bg-[#2E4BA4]/60 hover:bg-[#2E4BA4]/70 border border-white/25", 
                  icon: (
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60%] h-[60%] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]">
                      <rect x="10" y="30" width="80" height="8" fill="white" />
                      <rect x="10" y="60" width="80" height="8" fill="white" />
                      <path d="M16 20 L22 12 L28 20 V85 H16 Z" fill="white" />
                      <path d="M39 20 L45 12 L51 20 V85 H39 Z" fill="white" />
                      <path d="M62 20 L68 12 L74 20 V85 H62 Z" fill="white" />
                    </svg>
                  ) 
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9, y: 25 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.7, type: "spring", stiffness: 120 }}
                  whileHover={{ y: -6, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    const el = document.getElementById(item.id);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`aspect-square w-full ${item.bgClass} rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-[0_12px_28px_rgba(0,0,0,0.1)] hover:shadow-[0_22px_45px_rgba(46,75,164,0.18)] cursor-pointer transition-all duration-300 group`}
                  title={`Scroll to our ${item.title} section`}
                >
                  {item.icon}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic alternating detailed list of services inside standard matching frames */}
        <div className="max-w-[1600px] mx-auto px-6 sm:px-12 md:px-16 lg:px-24 space-y-[7.5rem] py-[7.5rem]" id="services-details">
          
          {/* SERVICE 1: ROOF DETAIL (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-roof-detail">
            <div className="flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                ROOF DETAIL
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Does your roof suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our Roof Detail Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized Roof Detail Packages and Exclusive Membership Plans, the roof of your property will stay pristine year-round, making sure the very top of your home guarantees an exceptional first impression.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our Roof Detail Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
            <div className="flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <img
                  src={ROOF_IMAGE}
                  alt="Roof wash tiles detailing close up"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* SERVICE 2: HOUSE WASH (Image Left, Text Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-house-wash">
            <div className="order-2 lg:order-1 flex justify-center w-full">
              {/* interactive video player simulator */}
              <div className="relative w-full aspect-[16/9] bg-slate-900 overflow-hidden rounded-none shadow-xl hover:shadow-2xl transition-all duration-300 group">
                {!houseVideoPlaying ? (
                  <div className="absolute inset-0 z-10 flex flex-col justify-between p-4 cursor-pointer" onClick={() => setHouseVideoPlaying(true)}>
                    <div className="flex justify-between items-center text-white text-xs font-semibold drop-shadow-md">
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-[#2E4BA4] text-[9px] flex items-center justify-center font-black">WR</span>
                        <span>Washed & Renewed House Wash HD</span>
                      </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-black/60 group-hover:bg-[#2E4BA4]/90 text-white flex items-center justify-center shadow-lg transition-all transform group-hover:scale-110">
                      <Play className="w-7 h-7 fill-white translate-x-0.5" />
                    </div>
                    <div className="text-white/85 text-[10px] uppercase font-bold tracking-widest bg-black/35 backdrop-blur-xs px-2.5 py-1 rounded-md self-start">
                      Click to watch
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 z-10 bg-slate-950 flex flex-col justify-between p-4">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setHouseVideoPlaying(false); }}
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-black text-white hover:scale-115 transition-all z-20 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                      <motion.div 
                        animate={{ x: ["-100%", "100%"], opacity: [0, 0.8, 0] }}
                        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                        className="absolute inset-y-0 w-32 bg-sky-200/40 blur-lg skew-x-12"
                      />
                      <span className="text-white text-xs font-semibold uppercase tracking-widest text-center px-6 bg-[#2E4BA4] py-2 rounded-full shadow-lg">
                        🌊 Real-time Soft Washing Simulation Active
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-[11px] font-mono z-15 bg-black/60 px-3 py-1.5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-3.5 h-3.5 text-blue-400" />
                        <span>0:14 / 2:30 Live demonstration</span>
                      </div>
                      <Maximize className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                  </div>
                )}
                <img
                  src={HOUSE_IMAGE}
                  alt="House soft wash dynamic split"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-all duration-700 ${houseVideoPlaying ? 'brightness-50 scale-102 blur-xs' : 'group-hover:scale-101'}`}
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0 font-weight-600">
                HOUSE WASH
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Does your home suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our House Wash Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized House Wash Packages and Exclusive Membership Plans, the house of your property will stay pristine year-round, making sure the exterior view guarantees an exceptional first impression.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our House Wash Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
          </div>

          {/* SERVICE 3: DRIVEWAY DETAIL (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-driveway-detail">
            <div className="flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                DRIVEWAY DETAIL
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Does your driveway suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our Driveway Detail Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized Driveway Packages and Exclusive Membership Plans, your driveway will stay pristine year-round, ensuring your estate maintains a flawless, commanding presence in your neighborhood.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our Driveway Detail Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
            <div className="flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] bg-zinc-50 border border-zinc-200/50 flex flex-col items-center justify-center p-6 text-center select-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <svg className="w-10 h-10 text-neutral-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-neutral-400 text-xs font-sans tracking-wide">Driveway Detail Image Slot</span>
                <span className="text-neutral-400/70 text-[10px] font-sans mt-1">Ready for Manual Asset Upload</span>
                <img src="" alt="" className="hidden" />
              </div>
            </div>
          </div>

          {"\n"}          {/* SERVICE 4: WALKWAY DETAIL (Image Left, Text Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-walkway-detail">
            <div className="order-2 lg:order-1 flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] bg-zinc-50 border border-zinc-200/50 flex flex-col items-center justify-center p-6 text-center select-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <svg className="w-10 h-10 text-neutral-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-neutral-400 text-xs font-sans tracking-wide">Walkway Detail Image Slot</span>
                <span className="text-neutral-400/70 text-[10px] font-sans mt-1">Ready for Manual Asset Upload</span>
                <img src="" alt="" className="hidden" />
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                WALKWAY DETAIL
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Do your walkways suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our Walkway Detail Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized Walkway Packages and Exclusive Membership Plans, the walkways of your property will stay pristine year-round, making sure paths traveled guarantee an exceptional first impression.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our Walkway Detail Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
          </div>

          {"\n"}          {/* SERVICE 5: CURB DETAIL (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-curb-detail">
            <div className="flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                CURB DETAIL
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Do your curbs suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our Curb Detail Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized Curb Packages and Exclusive Membership Plans, the curbs surrounding your property will stay pristine year-round, making sure the framing of your property guarantees an exceptional first impression.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our Curb Detail Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
            <div className="flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] bg-zinc-50 border border-zinc-200/50 flex flex-col items-center justify-center p-6 text-center select-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <svg className="w-10 h-10 text-neutral-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-neutral-400 text-xs font-sans tracking-wide">Curb Detail Image Slot</span>
                <span className="text-neutral-400/70 text-[10px] font-sans mt-1">Ready for Manual Asset Upload</span>
                <img src="" alt="" className="hidden" />
              </div>
            </div>
          </div>

          {/* SERVICE 6: PATIO DETAIL (Image Left, Text Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-patio-detail">
            <div className="order-2 lg:order-1 flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] bg-zinc-50 border border-zinc-200/50 flex flex-col items-center justify-center p-6 text-center select-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <svg className="w-10 h-10 text-neutral-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-neutral-400 text-xs font-sans tracking-wide">Patio Detail Image Slot</span>
                <span className="text-neutral-400/70 text-[10px] font-sans mt-1">Ready for Manual Asset Upload</span>
                <img src="" alt="" className="hidden" />
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                PATIO DETAIL
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Does your patio suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our Patio Detail Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized Patio Packages and Exclusive Membership Plans, the patio of your property will stay pristine year-round, making sure outdoor living spaces guarantee an exceptional first impression.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our Patio Detail Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
          </div>

          {"\n"}          {/* SERVICE 7: PORCH DETAIL (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-porch-detail">
            <div className="flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                PORCH DETAIL
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Does your porch suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our Porch Detail Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized Porch Packages and Exclusive Membership Plans, the porch of your property will stay pristine year-round, making sure home entryways guarantee an exceptional first impression.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our Porch Detail Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
            <div className="flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] bg-zinc-50 border border-zinc-200/50 flex flex-col items-center justify-center p-6 text-center select-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <svg className="w-10 h-10 text-neutral-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-neutral-400 text-xs font-sans tracking-wide">Porch Detail Image Slot</span>
                <span className="text-neutral-400/70 text-[10px] font-sans mt-1">Ready for Manual Asset Upload</span>
                <img src="" alt="" className="hidden" />
              </div>
            </div>
          </div>

          {"\n"}          {/* SERVICE 8: DECK DETAIL (Image Left, Text Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-deck-detail">
            <div className="order-2 lg:order-1 flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] bg-zinc-50 border border-zinc-200/50 flex flex-col items-center justify-center p-6 text-center select-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <svg className="w-10 h-10 text-neutral-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-neutral-400 text-xs font-sans tracking-wide">Deck Detail Image Slot</span>
                <span className="text-neutral-400/70 text-[10px] font-sans mt-1">Ready for Manual Asset Upload</span>
                <img src="" alt="" className="hidden" />
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                DECK DETAIL
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Does your deck suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our Deck Detail Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized Deck Packages and Exclusive Membership Plans, the deck of your property will stay pristine year-round, making sure outdoor entertainment areas guarantee an exceptional first impression.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our Deck Detail Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
          </div>

          {"\n"}          {/* SERVICE 9: FENCE DETAIL (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="service-fence-detail">
            <div className="flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                FENCE DETAIL
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Does your fence suffer from mold, mildew, algae, streaks, or stains?
              </p>
              <p className="text-left w-full mt-4">
                If so, our Fence Detail Packages are the perfect solution for you!
              </p>
              <p className="text-left w-full mt-4">
                With our specialized Fence Packages and Exclusive Membership Plans, the fences surrounding your property will stay pristine year-round, making sure perimeter boundaries guarantee an exceptional first impression.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                Interested in learning more about our Fence Detail Packages?
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal text-left w-full mt-4">
                Send us a message or give us a call; We'll wash and renew it all!
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                View Options
              </motion.button>
            </div>
            <div className="flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] bg-zinc-50 border border-zinc-200/50 flex flex-col items-center justify-center p-6 text-center select-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <svg className="w-10 h-10 text-neutral-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-neutral-400 text-xs font-sans tracking-wide">Fence Detail Image Slot</span>
                <span className="text-neutral-400/70 text-[10px] font-sans mt-1">Ready for Manual Asset Upload</span>
                <img src="" alt="" className="hidden" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PANEL 4: OUR CLIENTS */}
      <section className="relative w-full bg-white pb-0" id="clients-parent-container">
        
        {/* Same beautiful royal gradient banner */}
        <div 
          className="w-full bg-gradient-to-r from-[#2E4BA4] to-white py-10 md:py-12 mb-0 shadow-[0_4px_30px_rgba(46,75,164,0.04)]"
          id="clients-gradient-banner"
        >
          <div className="max-w-5xl mx-auto px-6 text-center">
            {/* Header mapped container to smoothly accept future <img> tags for custom transparent typography assets */}
            <div className="relative inline-flex items-center justify-center min-h-[60px] max-w-full" id="header-typography-who-we-serve">
              {/* Future transparent typography image asset placeholder */}
              {/* <img src="" alt="Who We Serve Typography" className="max-h-24 w-auto hidden" /> */}
              <h2 className="font-handwriting text-5xl md:text-6xl text-white font-normal mb-2 tracking-wide select-none" style={{ fontFamily: "'Breathing', cursive" }}>
                our clients
              </h2>
            </div>
            
            {/* Elegant Montserrat Subtitle, All-caps, medium weight, clean & corporate */}
            <p className="font-sans font-medium text-[#000000]/85 text-xs sm:text-sm tracking-[0.24em] uppercase mt-2 mb-8 select-none">
              COMMITTED TO SERVING HOUSTON'S RESIDENTIAL COMMUNITIES
            </p>
            
            {/* 4 glassmorphic card icons corresponding precisely to client lists layout in image 2 */}
            <div className="grid grid-cols-4 gap-3 sm:gap-5 md:gap-7 mt-4 max-w-3xl mx-auto" id="clients-glass-icons">
              {[
                { id: "client-home-owners", label: "Home Owners", bgClass: "bg-[#2E4BA4] hover:bg-[#2E4BA4]/90 border border-white/10", icon: <Key className="w-1/2 h-1/2 text-white" /> },
                { id: "client-realtors", label: "Realtors", bgClass: "bg-[#2E4BA4]/80 hover:bg-[#2E4BA4]/90 border border-white/15", icon: <MapPin className="w-1/2 h-1/2 text-white" /> },
                { id: "client-property-managers", label: "Property Managers", bgClass: "bg-[#2E4BA4]/60 hover:bg-[#2E4BA4]/70 border border-white/20", icon: <Users className="w-1/2 h-1/2 text-white" /> },
                { id: "client-investors", label: "Real Estate Investors", bgClass: "bg-[#2E4BA4]/40 hover:bg-[#2E4BA4]/50 border border-white/25", icon: <DollarSign className="w-1/2 h-1/2 text-white" /> },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9, y: 25 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.7, type: "spring", stiffness: 120 }}
                  whileHover={{ y: -6, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    const el = document.getElementById(item.id);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`aspect-square w-full ${item.bgClass} rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-[0_12px_28px_rgba(0,0,0,0.1)] hover:shadow-[0_22px_45px_rgba(46,75,164,0.18)] cursor-pointer transition-all duration-300 group`}
                  title={`Scroll to our ${item.label} section`}
                >
                  {item.icon}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic alternating detailed list of clients */}
        <div className="max-w-[1600px] mx-auto px-6 sm:px-12 md:px-16 lg:px-24 space-y-[7.5rem] py-[7.5rem]" id="clients-details">
          
          {/* CLIENT 1: HOME OWNERS (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="client-home-owners">
            <div className="flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                HOME OWNERS
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Home owners listing properties benefit from maximized curb appeal to drive premium valuation and accelerate transaction closing speeds.
              </p>
              <p className="text-left w-full mt-4">
                An exceptional exterior presentation significantly influences buyer interest and creates a powerful, high-value first impression from the moment of arrival at the property.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                To explore customized residential detailing and maintenance packages:
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal whitespace-nowrap sm:whitespace-normal text-left w-full mt-4">
                Send us a message or give us a call; we'll wash and renew it all.
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                PROGRAMS
              </motion.button>
            </div>
            <div className="flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <img
                  src={OWNERS_IMAGE}
                  alt="Happy family on spacious pristine porch steps"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* CLIENT 2: REALTORS (Image Left, Text Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="client-realtors">
            <div className="order-2 lg:order-1 flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <img
                  src={REALTORS_IMAGE}
                  alt="Realtor keys with house tag in front of high-end glass lobby"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                REALTORS
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Real estate agents aiming to showcase listing properties at optimal market positions leverage professional detailing to accelerate residential home sales.
              </p>
              <p className="text-left w-full mt-4">
                Pristine siding, detailed driveways, and sparkling exterior windows serve as vital marketing assets that elevate listing media quality and buyer walkthrough success.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                To establish a reliable professional partner for premier property detailing:
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal whitespace-nowrap sm:whitespace-normal text-left w-full mt-4">
                Send us a message or give us a call; we'll wash and renew it all.
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                PROGRAMS
              </motion.button>
            </div>
          </div>

          {/* CLIENT 3: PROPERTY MANAGERS (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="client-property-managers">
            <div className="flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                PROPERTY MANAGERS
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Property managers requiring high-standard, dependable exterior cleaning rely on detailed service coordination for multi-unit and single-family properties.
              </p>
              <p className="text-left w-full mt-4">
                Consistent clean facades and walkways maintain community standards, support resident retention, and protect historical asset values over time.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                To coordinate ongoing exterior maintenance contracts:
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal whitespace-nowrap sm:whitespace-normal text-left w-full mt-4">
                Send us a message or give us a call; we'll wash and renew it all.
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                PROGRAMS
              </motion.button>
            </div>
            <div className="flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <img
                  src={MANAGERS_IMAGE}
                  alt="Property manager project planning desk"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* CLIENT 4: REAL ESTATE INVESTORS (Image Left, Text Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[5rem] lg:items-stretch items-center" id="client-investors">
            <div className="order-2 lg:order-1 flex justify-center w-full">
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <img
                  src={INVESTORS_IMAGE}
                  alt="Real estate business suit cufflink luxury"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col text-neutral-600 font-sans text-[15px] sm:text-[16px] leading-[1.8] tracking-wide w-full max-w-[42rem] mx-auto items-start justify-start h-auto py-0 text-left">
              <h3 className="font-sans font-semibold text-left w-full text-lg sm:text-xl md:text-[22px] text-[#2E4BA4] tracking-[0.04em] uppercase select-none mt-0 pt-0 shrink-0">
                REAL ESTATE INVESTORS
              </h3>
              <p className="text-neutral-800 text-left w-full mt-4">
                Real estate investors intent on maximizing return on investment seek time-efficient exterior cleaning subcontracts for portfolios and fix-and-flip properties.
              </p>
              <p className="text-left w-full mt-4">
                Cost-effective, high-impact exterior cleaning directly supports property appreciation, rental yield potential, and listing profitability metrics.
              </p>
              <p className="text-neutral-700 font-medium font-sans text-left w-full mt-4">
                To align project schedules with professional power washing services:
              </p>
              <p className="text-neutral-700 tracking-[0.01em] md:tracking-normal whitespace-nowrap sm:whitespace-normal text-left w-full mt-4">
                Send us a message or give us a call; we'll wash and renew it all.
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  toggleChat();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                className="mt-4 shrink-0"
              >
                PROGRAMS
              </motion.button>
            </div>
          </div>

        </div>
      </section>

      {/* PANEL 5: CLIENT TESTIMONIALS */}
      <section className="relative w-full bg-[#FAFAFA] py-0 overflow-hidden" id="testimonials-section">
        
        {/* Testimonials Royal to White Banner - Full Width Edge to Edge */}
        <div 
          className="w-full bg-gradient-to-r from-[#2E4BA4] to-white py-[2.5rem] shadow-[0_4px_30px_rgba(46,75,164,0.04)]"
          id="testimonials-banner"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-center">
            {/* Header mapped container to smoothly accept future <img> tags for custom transparent typography assets */}
            <div className="relative inline-flex items-center justify-center min-h-[60px] max-w-full" id="header-typography-testimonials">
              {/* Future transparent typography image asset placeholder */}
              {/* <img src="" alt="Testimonials Typography" className="max-h-24 w-auto hidden" /> */}
              <h2 className="font-handwriting text-5xl md:text-6xl text-white font-normal mb-2 tracking-wide select-none" style={{ fontFamily: "'Breathing', cursive" }}>
                testimonials
              </h2>
            </div>
            
            {/* Symmetrical Montserrat Subtitle, All-caps, medium weight, clean & corporate */}
            <p className="font-sans font-medium text-[#000000]/85 text-xs sm:text-sm tracking-[0.24em] uppercase mt-2 mb-6 select-none">
              HERE'S WHAT A FEW OF OUR RECENT CLIENTS HAVE TO SAY
            </p>
 
            {/* Testimonial Cards Slider Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6" id="testimonials-cards-grid">
              {[
                { 
                  name: "Sarah Jenkins &bull; Home Owner", 
                  text: '"Colby Strickland and his team wiped away years of dark algae in hours. Truly Houston\'s best exterior detailer."',
                  initials: "SJ",
                  color: "from-sky-400 to-blue-500"
                },
                { 
                  name: "Michael Miller &bull; Realtor", 
                  text: '"The soft house wash and spotless crystal window wash instantly boosts curb appeal and increases final closing times."',
                  initials: "MM",
                  color: "from-emerald-400 to-teal-600"
                },
                { 
                  name: "Devon Reynolds &bull; Investor", 
                  text: '"Outstanding concrete pressure wash! The entranceway curbs, driveway, and patios of my flip look as clean as a freshly poured foundation. Will hire for every future listing!"',
                  initials: "DR",
                  color: "from-indigo-400 to-[#2E4BA4]"
                },
                { 
                  name: "Amara Wu &bull; Property Manager", 
                  text: '"Extremely detail-oriented certified service. They softwashed our cedar fencing and decks back to their natural brilliant wood grains. Truly a premium experience in Houston!"',
                  initials: "AW",
                  color: "from-purple-400 to-pink-500"
                },
              ].map((client, cid) => (
                <motion.div
                  key={cid}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: cid * 0.1, duration: 0.7 }}
                  className="bg-white rounded-2xl p-6 shadow-[0_12px_35px_-12px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] border border-neutral-100 flex flex-col items-center text-center gap-4 group hover:shadow-[0_18px_45px_-10px_rgba(30,41,59,0.1)] transition-all duration-300"
                >
                  {/* Clean rounded circular vector profile avatar represent professional style */}
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-tr ${client.color} text-white flex items-center justify-center font-bold font-sans text-base shadow-inner select-none`}>
                    {client.initials}
                  </div>
                  <div className="space-y-2 flex-1 flex flex-col justify-between">
                    <p className="font-sans text-xs sm:text-sm text-neutral-600 italic leading-relaxed py-2">
                       {client.text}
                    </p>
                    <h4 className="font-sans font-bold text-[10px] sm:text-xs text-[#2E4BA4] uppercase tracking-widest mt-2 block" dangerouslySetInnerHTML={{ __html: client.name }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PANEL 6: LET'S TALK / CTA SCHEDULER SECTION */}
      {/* Space above the Let's Talk word preserves identical spacing */}
      <section className="relative w-full bg-white pt-6 pb-8 text-center" id="lets-talk-section">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header mapped container to smoothly accept future <img> tags for custom transparent typography assets */}
          <div className="relative inline-flex items-center justify-center min-h-[40px] max-w-full mb-1" id="header-typography-lets-talk">
            {/* Future transparent typography image asset placeholder */}
            {/* <img src="" alt="Let's Talk Typography" className="max-h-16 w-auto hidden" /> */}
            <h2 className="font-handwriting text-5xl md:text-6xl text-black font-normal mb-1 tracking-wide select-none" style={{ fontFamily: "'Breathing', cursive" }}>
              Let's talk
            </h2>
          </div>

          <div className="mb-4" id="lets-talk-announcement">
            {/* Single text block matching exact font weight, size, letter spacing and uppercase constraint */}
            <h2 className="font-sans select-none text-center" style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "0.08em", color: "#2E4BA4", textTransform: "uppercase", lineHeight: "1.15", fontFamily: '"Montserrat", "Inter", sans-serif' }}>
              CONTACT US BELOW TO SCHEDULE A CALL,<br />
              RECEIVE A FREE ESTIMATE &amp; GET<br />
              10% OFF ON YOUR FIRST BOOKED APPOINTMENT
            </h2>
          </div>

          {/* Book us button directly opening support live chat with instant form */}
          {/* Sizing, colors, shadows and spacing match the provided constraints precisely */}
          <div className="flex flex-col items-center" id="footer-auth-cta-container">
            <div id="book-now-button-wrapper" style={{ display: "flex", justifyContent: "center", margin: "12px 0 0 0" }}>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.85)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setAuthMode("gatekeeper");
                  setIsAuthModalOpen(true);
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRadius: "50px",
                  backgroundColor: "#2E4BA4",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  boxShadow: "0px 10px 28px rgba(45, 73, 255, 0.65)",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  border: "none",
                  outline: "none",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                  fontFamily: '"Montserrat", "Inter", sans-serif',
                  height: "48px"
                }}
                id="book-now-button"
              >
                CONTACT NOW!
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* PANEL 7: FOOTER BANNER */}
      <footer 
        className="w-full bg-gradient-to-r from-[#2E4BA4] to-white relative overflow-hidden"
        style={{ height: "calc(100vw * (236.25 / 638.25) - 150px)", minHeight: "240px" }}
        id="social-footer-container"
      >
        <div className="absolute inset-x-0 bottom-0 pb-[12px]" id="footer-image-wrapper">
          <img
            src={FOOTER_IMAGE}
            alt="Washed and Renewed Footer"
            referrerPolicy="no-referrer"
            className="w-full h-auto select-none pointer-events-none"
            id="footer-image-full"
          />
        </div>
      </footer>

      {/* FIXED CUSTOMER SUPPORT INSTANT MESSAGE WIDGET (Facebook Messenger Style) */}
      <div className="fixed bottom-[20px] right-[20px] z-50 flex flex-col items-end gap-4" id="chat-widget-wrapper">
        
        {/* Floating Chat Drawer Window */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 35, x: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 25, x: 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              className="w-[90vw] sm:w-[380px] h-[500px] bg-white rounded-3xl shadow-[0_24px_50px_-16px_rgba(15,23,42,0.18),0_0_1px_rgba(0,0,0,0.08)] border border-neutral-100 flex flex-col overflow-hidden"
              id="support-chat-box"
            >
              {/* Header block with company branding */}
              <div className="bg-[#2e4ba4] px-5 py-4 text-white flex items-center justify-between shadow-md relative z-10" id="chat-header">
                <div className="flex items-center gap-3.5">
                  {/* Miniature Avatar */}
                  <div className="relative w-14 h-14 rounded-full border-2 border-white/30 overflow-hidden bg-white aspect-square flex-shrink-0 shadow-lg transition-transform duration-300 hover:scale-105">
                    <img
                      src={CHAT_COLBY_IMAGE}
                      alt="Colby"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover scale-[1.05]"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-sm sm:text-base tracking-wide leading-none text-white flex items-center gap-1.5">
                      Colby Strickland
                      <Sparkles className="w-3.5 h-3.5 text-sky-200 fill-sky-200" />
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-sky-100 mt-1 uppercase tracking-widest font-black">
                      Founder, Live Support
                    </p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/15 transition-all text-white/80 hover:text-white cursor-pointer"
                  aria-label="Close Chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Message Scrollport OR Immersive Voice Agent Screen */}
              {chatMode === "voice" ? (
                <div className="flex-1 bg-slate-900 text-white p-4 flex flex-col justify-between items-center relative overflow-hidden" id="voice-agent-container">
                  {/* Glowing background circles */}
                  <div className="absolute top-[-50px] w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
                  <div className="absolute bottom-[-50px] w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
                  
                  {/* Status header overlay */}
                  <div className="w-full flex justify-between items-center z-10 border-b border-white/5 pb-2" id="voice-header-bar">
                    <span className="flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide">
                      <span className={`w-2 h-2 rounded-full bg-emerald-400 ${isMuted ? "" : "animate-ping"}`} />
                      <span>{isMuted ? "Muted" : voiceStatus}</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {isSpeakerOn ? "Speaker: ON" : "Speaker: OFF"}
                    </span>
                  </div>

                  {/* Visual wave representation */}
                  <div className="flex flex-col items-center justify-center py-4 z-10 w-full" id="voice-avatar-waves">
                    <div className="relative flex items-center justify-center w-24 h-24 rounded-full border border-teal-500/20 bg-slate-800/40 shadow-inner">
                      {/* Dynamic Pulse waves */}
                      {!isMuted && (
                        <>
                          <motion.div
                            className="absolute inset-0 rounded-full border border-emerald-400/30"
                            animate={{ scale: [1, 1.4, 1.8], opacity: [0.6, 0.3, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                          />
                          <motion.div
                            className="absolute inset-0 rounded-full border border-teal-400/20"
                            animate={{ scale: [1, 1.25, 1.55], opacity: [0.5, 0.25, 0] }}
                            transition={{ repeat: Infinity, duration: 2, delay: 0.65, ease: "easeOut" }}
                          />
                          <motion.div
                            className="absolute inset-0 rounded-full bg-emerald-500/5"
                            animate={{ scale: [1, 1.5, 2], opacity: [0.3, 0.1, 0] }}
                            transition={{ repeat: Infinity, duration: 2.5, delay: 0.3, ease: "easeInOut" }}
                          />
                        </>
                      )}
                      
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-400 bg-white flex-shrink-0 shadow-xl transition-shadow relative">
                        <img
                          src={CHAT_COLBY_IMAGE}
                          alt="Colby AI"
                          className="w-full h-full object-cover scale-[1.05]"
                        />
                        {isMuted && (
                          <div className="absolute inset-0 bg-slate-900/75 flex items-center justify-center">
                            <Mic className="w-5 h-5 text-red-400" />
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Animated Waveform Equalizer */}
                    <div className="h-5 flex items-end gap-1 mt-3" id="voice-audio-bars">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((bar) => {
                        const randomDur = 0.5 + Math.random() * 0.7;
                        return (
                          <motion.div
                            key={bar}
                            className={`w-0.5 rounded-full ${isMuted || voiceStatus === "Listening..." ? "bg-slate-600 h-1" : "bg-emerald-400 h-3"}`}
                            animate={isMuted || voiceStatus === "Listening..." ? { height: 3 } : { height: [4, 18, 4] }}
                            transition={{
                              repeat: Infinity,
                              duration: randomDur,
                              ease: "easeInOut",
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Colby spoken live transcript bubble */}
                  <div className="w-full bg-slate-800/90 border border-slate-700/55 p-3 rounded-2xl z-10 text-center shadow-md relative" id="voice-transcript">
                    <p className="text-slate-400 font-mono text-[8px] uppercase tracking-widest mb-1 font-bold">Colby (AI Voice Agent)</p>
                    <p className="text-[11px] sm:text-xs text-slate-100 font-medium leading-relaxed italic">
                      "{isMuted ? "Audio paused. Microphones are muted." : voiceTranscript}"
                    </p>
                  </div>

                  {/* Interactive speak choices */}
                  <div className="w-full z-10 flex flex-col gap-1 mt-2" id="voice-interactive-prompts">
                    <p className="text-[9px] text-slate-400 font-semibold text-center mb-0.5">💬 Tap a query to Speak:</p>
                    <div className="grid grid-cols-2 gap-1 w-full">
                      <button
                        onClick={() => {
                          setVoiceStatus("Listening...");
                          setTimeout(() => {
                            setVoiceStatus("Colby Speaking...");
                            setVoiceTranscript("We soft-wash shingles with low pressure, safely removing black algae, mold, and moss. Would you like a quick quote for your roof washed and renewed?");
                          }, 900);
                        }}
                        className="px-2 py-1.5 rounded-lg border border-slate-700/60 bg-slate-800/40 hover:bg-slate-800 text-[10px] font-medium text-slate-200 transition-all cursor-pointer text-left truncate active:scale-95"
                      >
                        🗣️ "Quote for roof wash"
                      </button>
                      <button
                        onClick={() => {
                          setVoiceStatus("Listening...");
                          setTimeout(() => {
                            setVoiceStatus("Colby Speaking...");
                            setVoiceTranscript("We offer an instant 10% discount on your first exterior wash detailing! We'll deduct this automatically from your estimate details today.");
                          }, 900);
                        }}
                        className="px-2 py-1.5 rounded-lg border border-slate-700/60 bg-slate-800/40 hover:bg-slate-800 text-[10px] font-medium text-slate-200 transition-all cursor-pointer text-left truncate active:scale-95"
                      >
                        🗣️ "10% estimate discount"
                      </button>
                      <button
                        onClick={() => {
                          setVoiceStatus("Listening...");
                          setTimeout(() => {
                            setVoiceStatus("Colby Speaking...");
                            setVoiceTranscript("Yes! We cover the entire Houston metro area, including Katy, Woodlands, Sugar Land, and Spring, with specialized solar-heated mobile washing.");
                          }, 900);
                        }}
                        className="px-2 py-1.5 rounded-lg border border-slate-700/60 bg-slate-800/40 hover:bg-slate-800 text-[10px] font-medium text-slate-200 transition-all cursor-pointer text-left truncate active:scale-95"
                      >
                        🗣️ "Is Spring serviced?"
                      </button>
                      <button
                        onClick={() => {
                          setVoiceStatus("Listening...");
                          setTimeout(() => {
                            setVoiceStatus("Colby Speaking...");
                            setVoiceTranscript("Yes we are! Colby Strickland is fully backed with a $2,000,000 insurance policy for full exterior washing. Complete peace of mind.");
                          }, 900);
                        }}
                        className="px-2 py-1.5 rounded-lg border border-slate-700/60 bg-slate-800/40 hover:bg-slate-800 text-[10px] font-medium text-slate-200 transition-all cursor-pointer text-left truncate active:scale-95"
                      >
                        🗣️ "Are you fully insured?"
                      </button>
                    </div>
                  </div>

                  {/* Voice Controller Options Panel */}
                  <div className="w-full flex items-center justify-around bg-slate-800 rounded-xl py-1.5 px-2 mt-2 border border-slate-700 z-10" id="voice-controls">
                    {/* Toggle Mute */}
                    <button
                      onClick={() => {
                        const next = !isMuted;
                        setIsMuted(next);
                        if (!next) {
                          setVoiceStatus("Connected Live");
                        }
                      }}
                      className={`p-2 rounded-full transition-all flex items-center justify-center cursor-pointer ${isMuted ? "bg-red-500 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white"}`}
                      title={isMuted ? "Unmute Mic" : "Mute Mic"}
                    >
                      <Mic className="w-3.5 h-3.5" />
                    </button>

                    {/* Toggle Speaker */}
                    <button
                      onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                      className={`p-2 rounded-full transition-all flex items-center justify-center cursor-pointer ${!isSpeakerOn ? "bg-amber-500 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white"}`}
                      title={isSpeakerOn ? "Turn Speaker Off" : "Turn Speaker On"}
                    >
                      {isSpeakerOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                    </button>

                    {/* End Call / Return to Chat */}
                    <button
                      onClick={() => {
                        setChatMode("text");
                        const timeString = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
                        setChatHistory((p) => [
                          ...p,
                          {
                            sender: "bot",
                            text: "Voice session completed successfully. We are back in text-based customer care. How can I assist you with cleaning details next?",
                            time: timeString
                          }
                        ]);
                      }}
                      className="p-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 hover:scale-105 active:scale-95 text-white transition-all flex items-center justify-center gap-1 cursor-pointer font-bold px-3 text-[10px]"
                      title="End Voice Call"
                    >
                      <PhoneOff className="w-3 h-3" />
                      <span>End</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Chat Message Scrollport */}
                  <div className="flex-1 overflow-y-auto p-5 bg-slate-50 space-y-4" id="chat-scrollport">
                    {chatHistory.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm shadow-sm leading-relaxed ${
                            msg.sender === "user"
                              ? "bg-[#2e4ba4] text-white rounded-tr-none"
                              : "bg-white text-slate-800 rounded-tl-none border border-neutral-100"
                          }`}
                        >
                          <p className="whitespace-pre-line">{msg.text}</p>
                          
                          {/* Inline Horizontal Option Buttons for initial Colby greeting */}
                          {msg.sender === "bot" && i === 0 && chatMode === "init" && (
                            <div 
                              className="flex gap-2 w-full mt-3 flex-wrap sm:flex-nowrap" 
                              id="action-buttons"
                              style={{ 
                                opacity: isGreetingTypingComplete ? "1" : "0",
                                transform: isGreetingTypingComplete ? "translateY(0)" : "translateY(5px)",
                                pointerEvents: isGreetingTypingComplete ? "auto" : "none",
                                transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" 
                              }}
                            >
                              <button
                                onClick={() => handleSelectChatMode("text")}
                                className="flex-1 py-2 px-2.5 rounded-xl bg-[#2e4ba4] hover:bg-[#233a82] hover:opacity-90 active:scale-95 text-white font-bold text-[10px] sm:text-xs transition-all flex items-center justify-center gap-1 shadow-sm cursor-pointer whitespace-nowrap"
                              >
                                💬 Chat via Text
                              </button>
                              <button
                                onClick={() => handleSelectChatMode("voice")}
                                className="flex-1 py-2 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 hover:opacity-90 active:scale-95 text-white font-bold text-[10px] sm:text-xs transition-all flex items-center justify-center gap-1 shadow-sm cursor-pointer whitespace-nowrap"
                              >
                                🗣️ Speak with Voice Agent
                              </button>
                            </div>
                          )}

                          <span
                            className={`block text-[9px] mt-1.5 text-right ${
                              msg.sender === "user" ? "text-blue-200" : "text-slate-400"
                            }`}
                          >
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    ))}

                    {/* Bot Typing Indicator */}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-white border border-neutral-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-xs">
                          <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce delay-100" />
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce delay-200" />
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce delay-300" />
                          </div>
                        </div>
                      </div>
                    )}

                    <div ref={chatEndRef} />
                  </div>

                  {/* Interactive Quick Choices Form */}
                  <div className="p-3 bg-white border-t border-neutral-100 flex flex-wrap gap-1.5 justify-center z-10" id="chat-interactive-panel">
                    {chatMode === "init" ? (
                      <div 
                        className="flex gap-2 w-full justify-center"
                        style={{
                          opacity: isGreetingTypingComplete ? "1" : "0",
                          pointerEvents: isGreetingTypingComplete ? "auto" : "none",
                          transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
                        }}
                      >
                        <button
                          onClick={() => handleSelectChatMode("text")}
                          className="px-3 py-1.5 rounded-xl border border-blue-100 bg-blue-50/50 hover:bg-blue-50 text-[11px] font-bold text-[#2e4ba4] transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                        >
                          💬 Chat via Text
                        </button>
                        <button
                          onClick={() => handleSelectChatMode("voice")}
                          className="px-3 py-1.5 rounded-xl border border-emerald-100 bg-emerald-50/55 hover:bg-emerald-50 text-[11px] font-bold text-emerald-700 transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                        >
                          🗣️ Speak with Voice Agent
                        </button>
                      </div>
                    ) : quoteStep === 0 ? (
                      <>
                        <button
                          onClick={startInstantQuote}
                          className="px-3 py-1.5 rounded-xl border border-blue-100 bg-blue-50/50 hover:bg-blue-50 text-[11px] font-bold text-[#2e4ba4] uppercase tracking-wide transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Instant Estimate</span>
                        </button>
                        <button
                          onClick={() =>
                            triggerQuickReply(
                              "What services do you offer?",
                              "We provide high-end, damage-free low-pressure 'Soft-Washing' for roofs and siding, as well as high-temperature power pressure cleaning for concrete driveways, walkways, curbs, decks, and fences. We completely wash and renew away organic mold/algae."
                            )
                          }
                          className="px-3 py-1.5 rounded-xl border border-neutral-100 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-600 transition-all cursor-pointer"
                        >
                          Our Services
                        </button>
                        <button
                          onClick={() =>
                            triggerQuickReply(
                              "Are you located in Houston?",
                              "Yes! We are proud Houstonian surface detailing experts. We detail communities across the broader Houston Metropolitan area, coming to you with fully specialized mobile cleaning setups!"
                            )
                          }
                          className="px-3 py-1.5 rounded-xl border border-neutral-100 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-600 transition-all cursor-pointer"
                        >
                          Service Area
                        </button>
                      </>
                    ) : quoteStep === 4 ? (
                      <div className="grid grid-cols-2 gap-1.5 w-full">
                        {SERVICES.map((s) => (
                          <button
                            key={s}
                            onClick={() => selectQuoteService(s)}
                            className="px-2 py-1.5 rounded-lg border border-neutral-100 hover:border-blue-200 bg-slate-50 hover:bg-blue-50/30 text-[10px] sm:text-[11px] font-medium text-left truncate text-slate-700 transition-all cursor-pointer"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {/* Chat Input Bar */}
                  <form onSubmit={handleSendMessage} className="bg-white px-4 py-3 border-t border-neutral-100 flex items-center gap-2" id="chat-input-form">
                    {quoteStep > 0 && quoteStep < 4 ? (
                      <div className="flex gap-2 w-full">
                        <input
                          type={quoteStep === 2 ? "tel" : "text"}
                          placeholder={
                            quoteStep === 1
                              ? "Type your name..."
                              : quoteStep === 2
                              ? "Type your phone number..."
                              : "Type your address..."
                          }
                          className="flex-1 bg-slate-50 rounded-xl px-3.5 py-2 text-xs border border-neutral-100 focus:outline-none focus:ring-1 focus:ring-[#2e4ba4] text-slate-800"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              const val = (e.currentTarget as HTMLInputElement).value;
                              if (val.trim()) {
                                handleQuoteInput(val.trim());
                                (e.currentTarget as HTMLInputElement).value = "";
                              }
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            const inputEl = e.currentTarget.previousElementSibling as HTMLInputElement;
                            if (inputEl && inputEl.value.trim()) {
                              handleQuoteInput(inputEl.value.trim());
                              inputEl.value = "";
                            }
                          }}
                          className="p-2 rounded-xl bg-[#2e4ba4] text-white hover:bg-[#233a82] transition-all cursor-pointer flex-shrink-0"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <input
                          type="text"
                          value={userMessage}
                          onChange={(e) => setUserMessage(e.target.value)}
                          placeholder={chatMode === "init" ? "Please select a communications option..." : "Type your question here..."}
                          disabled={chatMode === "init"}
                          className="flex-1 bg-slate-50 rounded-xl px-3.5 py-2 text-xs sm:text-sm border border-neutral-100 focus:outline-none focus:ring-1 focus:ring-[#2e4ba4] text-slate-800 disabled:opacity-50"
                          id="chat-input-field"
                        />
                        <button
                          type="submit"
                          disabled={!userMessage.trim() || chatMode === "init"}
                          className="p-2 rounded-xl bg-[#2e4ba4] hover:bg-[#233a82] text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex-shrink-0"
                          id="chat-submit-btn"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </form>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Toggle Button (Messenger-like icon style) */}
        <motion.button
          onClick={toggleChat}
          className="w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] flex items-center justify-center cursor-pointer relative z-50 overflow-visible group"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Toggle Live Support Chat"
          id="toggle-chat-btn"
        >
          <AnimatePresence mode="wait">
            {isChatOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <X className="w-9 h-9 sm:w-11 sm:h-11 text-[#2e4ba4] hover:text-[#203678] transition-colors drop-shadow" strokeWidth={2.5} />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center relative"
              >
                {/* Custom customer support icon image */}
                <img
                  src={CUSTOMER_SERVICE_ICON}
                  alt="Customer Service Support"
                  referrerPolicy="no-referrer"
                  className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] object-contain filter drop-shadow-[0_4px_16px_rgba(46,75,164,0.65)] group-hover:drop-shadow-[0_6px_22px_rgba(46,75,164,0.85)] transition-all duration-300"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* LUXURIOUS SIGN UP / LOGIN AUTH MODAL */}
        <AnimatePresence>
          {isAuthModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md" id="auth-modal-overlay">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl overflow-hidden max-w-md w-full shadow-[0_24px_50px_rgba(0,0,0,0.25)] border border-neutral-100 flex flex-col relative"
                id="auth-modal-card"
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsAuthModalOpen(false);
                    setAuthError("");
                  }}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black transition-all cursor-pointer z-10"
                >
                  <X className="w-5 h-5" />
                </button>

                {currentUser ? (
                  /* Account Overview (Logged In State) */
                  <div className="p-8 text-center animate-fade-in" id="auth-logged-in-profile">
                    <div className="w-20 h-20 bg-gradient-to-tr from-[#20409a] to-[#7492db] text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-5 shadow-lg shadow-[#2e4ba4]/30 select-none">
                      {currentUser.charAt(0).toUpperCase()}
                    </div>
                    <div className="mb-4">
                      <span className="text-[10px] font-sans font-extrabold tracking-[0.2em] text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase border border-green-100">
                        ✓ Membership Verified
                      </span>
                    </div>
                    <h3 className="font-sans font-medium text-xl text-neutral-900 tracking-tight uppercase mb-1">
                      Verification Successful!
                    </h3>
                    <p className="text-sm font-semibold text-[#2e4ba4] tracking-wide mb-6 uppercase">
                      Welcome, {currentUser}
                    </p>
                    <div className="bg-neutral-50 rounded-2xl p-4 mb-6 border border-neutral-100 text-left text-xs text-neutral-500 space-y-2 font-mono">
                      <div className="flex justify-between">
                        <span>ACCOUNT STATUS:</span>
                        <span className="font-bold text-green-600">ACTIVE VERIFIED MEMBER</span>
                      </div>
                      <div className="flex justify-between">
                        <span>PARTNER PORTAL:</span>
                        <span className="font-bold text-[#2e4ba4]">ENABLED</span>
                      </div>
                      <div className="flex justify-between">
                        <span>REGISTERED EMAIL:</span>
                        <span>{authForm.email || `${currentUser.toLowerCase().replace(/[^a-z0-9]/g, "")}@gmail.com`}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => {
                          setIsAuthModalOpen(false);
                          // Open customer care chat automatically to finalize booking schedule
                          toggleChat();
                        }}
                        className="w-full py-4 rounded-full bg-gradient-to-r from-[#20409a] to-[#2f55b1] hover:from-[#1b347e] hover:to-[#1f3f91] text-white font-sans font-medium uppercase tracking-wide text-xs cursor-pointer shadow-md active:scale-98 transition-all"
                      >
                        PROCEED TO BOOKING SCHEDULER
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.removeItem("washed_renewed_user");
                          setCurrentUser(null);
                          setAuthForm({ name: "", email: "", password: "", company: "" });
                          setAuthMode("gatekeeper");
                        }}
                        className="w-full py-2.5 rounded-full hover:bg-neutral-100 text-neutral-500 font-sans font-medium uppercase tracking-wide text-[10px] cursor-pointer transition-all border border-neutral-100"
                      >
                        Log Out of Account
                      </button>
                    </div>
                  </div>
                ) : authMode === "gatekeeper" ? (
                  /* Membership Gatekeeper Verification Screen */
                  <div className="p-8 text-center flex flex-col space-y-6 animate-fade-in" id="membership-gatekeeper-screen">
                    <div className="mx-auto w-16 h-16 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-2">
                      <Shield className="w-8 h-8 stroke-[1.5]" />
                    </div>
                    <div>
                      <h2 className="font-sans font-semibold text-xl text-neutral-900 tracking-tight uppercase">
                        MEMBERSHIP GATEKEEPER
                      </h2>
                      <p className="text-[10px] font-sans font-bold tracking-[0.15em] text-[#2E4BA4] uppercase mt-1">
                        Security Verification
                      </p>
                    </div>
                    
                    <p className="text-sm text-neutral-600 leading-relaxed max-w-sm mx-auto">
                      To lock in premium services with Washed &amp; Renewed and schedule an on-site restoration appointment, you must first verify your membership status below.
                    </p>
                    
                    <div className="flex flex-col space-y-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("login");
                          setAuthError("");
                        }}
                        className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#20409a] to-[#2f55b1] hover:from-[#1b347e] hover:to-[#1f3f91] text-white font-sans font-medium uppercase tracking-wider text-xs cursor-pointer shadow-lg shadow-[#2e4ba4]/20 active:scale-98 transition-all flex items-center justify-center gap-2 text-center"
                      >
                        <UserCheck className="w-4 h-4" />
                        LOG IN AS CURRENT ACTIVE MEMBER
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signup");
                          setAuthError("");
                        }}
                        className="w-full py-4 px-6 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-sans font-semibold uppercase tracking-wider text-xs cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2 border border-neutral-200 text-center"
                      >
                        <UserPlus className="w-4 h-4" />
                        SIGN UP TO JOIN A PROGRAM
                      </button>
                    </div>

                    <p className="text-[10px] text-neutral-400 font-sans tracking-wide">
                      Rest assured: we restrict bookings to active members to guarantee exclusive, top-tier property attention.
                    </p>
                  </div>
                ) : (
                  /* Login / Signup form */
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (authMode === "signup") {
                        if (!authForm.name.trim() || !authForm.email.trim() || !authForm.password.trim()) {
                          setAuthError("Please fill out all required fields.");
                          return;
                        }
                        localStorage.setItem("washed_renewed_user", authForm.name);
                        setCurrentUser(authForm.name);
                      } else {
                        if (!authForm.email.trim() || !authForm.password.trim()) {
                          setAuthError("Please fill out all required fields.");
                          return;
                        }
                        const nameFromEmail = authForm.email.split("@")[0];
                        localStorage.setItem("washed_renewed_user", nameFromEmail);
                        setCurrentUser(nameFromEmail);
                      }
                      setAuthError("");
                    }}
                    className="p-8 flex flex-col space-y-5"
                    id="auth-credentials-form"
                  >
                    <div className="text-center mb-2">
                      <h2 className="font-sans font-medium text-2xl text-neutral-900 tracking-tight uppercase">
                        {authMode === "signup" ? "Set Up Account" : "Access Account"}
                      </h2>
                      <p className="text-xs text-neutral-500 mt-1">
                        Use your credentials to log in or register
                      </p>
                    </div>

                    {authError && (
                      <div className="bg-red-50 border border-red-200 text-red-600 text-xs py-2.5 px-4 rounded-xl text-center font-medium">
                        {authError}
                      </div>
                    )}

                    {authMode === "signup" && (
                      <div className="flex flex-col space-y-1">
                        <label className="text-[10px] font-sans font-bold tracking-widest text-neutral-400 uppercase">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={authForm.name}
                          onChange={(e) => setAuthForm(p => ({ ...p, name: e.target.value }))}
                          placeholder="Colby Strickland"
                          className="px-4 py-3 bg-neutral-50 hover:bg-neutral-100/70 focus:bg-white border border-neutral-200 focus:focus-within:ring-2 focus:focus-within:ring-[#2e4ba4]/20 focus:border-[#2e4ba4] rounded-2xl text-sm font-sans text-neutral-800 outline-none transition-all placeholder:text-neutral-400"
                        />
                      </div>
                    )}

                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] font-sans font-bold tracking-widest text-neutral-400 uppercase">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={authForm.email}
                        onChange={(e) => setAuthForm(p => ({ ...p, email: e.target.value }))}
                        placeholder="your@email.com"
                        className="px-4 py-3 bg-neutral-50 hover:bg-neutral-100/70 focus:bg-white border border-neutral-200 focus:focus-within:ring-2 focus:focus-within:ring-[#2e4ba4]/20 focus:border-[#2e4ba4] rounded-2xl text-sm font-sans text-neutral-800 outline-none transition-all placeholder:text-neutral-400"
                      />
                    </div>

                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] font-sans font-bold tracking-widest text-neutral-400 uppercase">
                        Password *
                      </label>
                      <input
                        type="password"
                        required
                        value={authForm.password}
                        onChange={(e) => setAuthForm(p => ({ ...p, password: e.target.value }))}
                        placeholder="••••••••"
                        className="px-4 py-3 bg-neutral-50 hover:bg-neutral-100/70 focus:bg-white border border-neutral-200 focus:focus-within:ring-2 focus:focus-within:ring-[#2e4ba4]/20 focus:border-[#2e4ba4] rounded-2xl text-sm font-sans text-neutral-800 outline-none transition-all placeholder:text-neutral-400"
                      />
                    </div>

                    {authMode === "signup" && (
                      <div className="flex flex-col space-y-1">
                        <label className="text-[10px] font-sans font-bold tracking-widest text-neutral-400 uppercase">
                          Company / Realtors Agency (Optional)
                        </label>
                        <input
                          type="text"
                          value={authForm.company}
                          onChange={(e) => setAuthForm(p => ({ ...p, company: e.target.value }))}
                          placeholder="Keller Williams Houston / Independent"
                          className="px-4 py-3 bg-neutral-50 hover:bg-neutral-100/70 focus:bg-white border border-neutral-200 focus:focus-within:ring-2 focus:focus-within:ring-[#2e4ba4]/20 focus:border-[#2e4ba4] rounded-2xl text-sm font-sans text-neutral-800 outline-none transition-all placeholder:text-neutral-400"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-gradient-to-r from-[#20409a] to-[#2f55b1] hover:from-[#1b347e] hover:to-[#1f3f91] text-white font-sans font-medium uppercase tracking-widest text-xs cursor-pointer shadow-lg shadow-[#2e4ba4]/20 active:scale-98 transition-all mt-2"
                    >
                      {authMode === "signup" ? "Create Account & Sign In" : "Access Secure Account"}
                    </button>

                    <div className="text-center pt-2 flex flex-col space-y-2">
                      <div>
                        <span className="text-xs text-neutral-500">
                          {authMode === "signup" ? "Already have an account?" : "Need a professional portal?"}
                        </span>{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode(authMode === "signup" ? "login" : "signup");
                            setAuthError("");
                          }}
                          className="text-xs font-semibold text-[#2e4ba4] hover:text-[#1b347e] cursor-pointer hover:underline"
                        >
                          {authMode === "signup" ? "LOG IN" : "SIGN UP"}
                        </button>
                      </div>
                      
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("gatekeeper");
                          setAuthError("");
                        }}
                        className="text-[10px] font-bold text-neutral-400 hover:text-black tracking-wider uppercase flex items-center justify-center gap-1 mt-2 transition-all cursor-pointer"
                      >
                        ← Back to Verification Gatekeeper
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}

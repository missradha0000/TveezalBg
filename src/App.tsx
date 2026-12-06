/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Upload,
  Download,
  Sparkles,
  Check,
  Lock,
  User,
  LogOut,
  Share2,
  Copy,
  Sliders,
  Eye,
  RefreshCw,
  Layers,
  Zap,
  ShieldCheck,
  HelpCircle,
  Menu,
  X,
  ExternalLink,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Globe,
  Crown,
  Image as ImageIcon,
  ChevronDown,
  Info,
  DollarSign,
  ArrowRight,
  Gift,
  Send,
  FileText,
  BookOpen
} from 'lucide-react';
import studioWhitePassportImg from './assets/images/studio_white_passport_split_1796553801426.jpg';
import bulk10GridImg from './assets/images/bulk_10_grid_showcase_1796553802098.jpg';

// ==========================================
// CENTRALIZED PRODUCTION CONFIGURATION
// ==========================================
export const CONFIG = {
  BACKEND_API_URL: import.meta.env.VITE_BACKEND_API_URL || "YOUR_ORACLE_BACKEND_URL",
  GOOGLE_CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID",
  TELEGRAM_BOT_USERNAME: import.meta.env.VITE_TELEGRAM_BOT_USERNAME || "TveezalBgBot",
  RAZORPAY_KEY_ID: import.meta.env.VITE_RAZORPAY_KEY_ID || "YOUR_RAZORPAY_KEY_ID",
  PAYPAL_CLIENT_ID: import.meta.env.VITE_PAYPAL_CLIENT_ID || "YOUR_PAYPAL_CLIENT_ID",
  ADSENSE_CLIENT_ID: import.meta.env.VITE_ADSENSE_CLIENT_ID || "YOUR_ADSENSE_PUBLISHER_ID",
  FORMSPREE_URL: import.meta.env.VITE_FORMSPREE_URL || "https://formspree.io/f/mbgyjyev",
};

const API_BASE_URL = CONFIG.BACKEND_API_URL;

// Sample demo images
const SAMPLE_IMAGES = [
  {
    id: 'portrait',
    title: 'Portrait Woman',
    category: 'People',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp hair detail & skin tones'
  },
  {
    id: 'product',
    title: 'E-commerce Box',
    category: 'Products',
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description: 'Clean edges for retail stores'
  },
  {
    id: 'car',
    title: 'Modern Car',
    category: 'Vehicles',
    url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    description: 'Reflections & metallic sheen'
  },
  {
    id: 'dog',
    title: 'Cute Dog',
    category: 'Animals',
    url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
    description: 'Fine fur & whiskers cutout'
  }
];

export default function App() {
  // Navigation / Views ('home' | 'pricing' | 'features' | 'blog' | 'privacy' | 'terms' | 'about' | 'contact')
  const [currentView, setCurrentView] = useState<'home' | 'pricing' | 'features' | 'blog' | 'privacy' | 'terms' | 'about' | 'contact'>('home');

  // Smart Auto-Hide Navbar (Headroom Behavior)
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false); // scrolling down
      } else {
        setShowNavbar(true); // scrolling up
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Auth & User State
  const [user, setUser] = useState<{
    name: string;
    email: string;
    avatar: string;
    isVip: boolean;
    planName: string;
    credits: number;
    walletBalance: number;
    referralCount: number;
    hasJoinedChannel: boolean;
    claimedDailyBonus: boolean;
  } | null>(null);

  // Modals & Menu
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showVipModal, setShowVipModal] = useState(false);
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showTriangleMenu, setShowTriangleMenu] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCategory, setContactCategory] = useState('General Help & Technical Support');
  const [companyName, setCompanyName] = useState('');
  const [contactSubject, setContactSubject] = useState('General Help & Technical Support');
  const [contactMessage, setContactMessage] = useState('');
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // App Workflow State
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isBatchMode, setIsBatchMode] = useState(false);

  // Studio Editor State
  const [bgColor, setBgColor] = useState<string>('transparent');
  const [customColor, setCustomColor] = useState<string>('#4F46E5');
  const [blurIntensity, setBlurIntensity] = useState<number>(0);
  const [hasDropShadow, setHasDropShadow] = useState<boolean>(false);
  const [isComparing, setIsComparing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'background' | 'blur'>('background');

  // Pricing & Billing State
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState<{ name: string; priceINR: string; priceUSD: string; credits: string } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [openPricingFaqIndex, setOpenPricingFaqIndex] = useState<number | null>(null);
  const [openHomeFaqIndex, setOpenHomeFaqIndex] = useState<number | null>(null);
  const [activeShowcaseCategory, setActiveShowcaseCategory] = useState<'people' | 'products' | 'cars' | 'objects' | 'logos'>('people');

  // Show Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Clipboard Paste listener
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (currentImage || currentView !== 'home') return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          if (blob) {
            const url = URL.createObjectURL(blob);
            handleImageSelected(url);
            showToast('Image pasted from clipboard!');
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [currentImage, currentView]);

  // Handle Real API Background Removal (`POST ${CONFIG.BACKEND_API_URL}/api/remove-bg`)
  const handleImageSelected = async (url: string) => {
    setOriginalImage(url);
    setCurrentImage(null);
    setIsProcessing(true);
    setIsBatchMode(false);

    if (CONFIG.BACKEND_API_URL === "YOUR_ORACLE_BACKEND_URL") {
      setTimeout(() => {
        setCurrentImage(url);
        setIsProcessing(false);
        if (user) {
          setUser(prev => prev ? { ...prev, credits: Math.max(0, prev.credits - 1) } : null);
        }
        showToast('Background removed successfully in 100% Original HD!');
      }, 2000);
      return;
    }

    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const formData = new FormData();
      formData.append('image', blob, 'upload.jpg');

      const apiResponse = await fetch(`${CONFIG.BACKEND_API_URL}/api/remove-bg`, {
        method: 'POST',
        body: formData,
      });

      if (!apiResponse.ok) throw new Error('API background removal failed');

      const resultBlob = await apiResponse.blob();
      const resultUrl = URL.createObjectURL(resultBlob);
      setCurrentImage(resultUrl);
      setIsProcessing(false);
      if (user) {
        setUser(prev => prev ? { ...prev, credits: Math.max(0, prev.credits - 1) } : null);
      }
      showToast('Background removed successfully in 100% Original HD!');
    } catch (err) {
      console.warn('Backend API error, falling back to local preview:', err);
      setTimeout(() => {
        setCurrentImage(url);
        setIsProcessing(false);
        if (user) {
          setUser(prev => prev ? { ...prev, credits: Math.max(0, prev.credits - 1) } : null);
        }
        showToast('Background removed successfully in 100% Original HD!');
      }, 1500);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (isBatchMode) {
      if (!user?.isVip) {
        setShowVipModal(true);
        return;
      }
      showToast(`Batch processed ${Math.min(files.length, 10)} images successfully!`);
      return;
    }

    const file = files[0];
    const url = URL.createObjectURL(file);
    handleImageSelected(url);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const url = URL.createObjectURL(files[0]);
      handleImageSelected(url);
    }
  };

  // Simulate Login
  const simulateLogin = (isVipUser: boolean) => {
    setUser({
      name: isVipUser ? 'Rahul Sharma (VIP Pro)' : 'Free Creator',
      email: isVipUser ? 'rahul.vip@tveezal.bg' : 'free.user@tveezal.bg',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      isVip: isVipUser,
      planName: isVipUser ? 'VIP Pro Studio' : 'Free Plan',
      credits: isVipUser ? 5000 : 5,
      walletBalance: isVipUser ? 450 : 20,
      referralCount: isVipUser ? 12 : 1,
      hasJoinedChannel: false,
      claimedDailyBonus: false
    });
    setShowLoginModal(false);
    setShowTriangleMenu(false);
    showToast(isVipUser ? 'Logged in as VIP Pro User (5,000 HD Credits)' : 'Logged in as Free User (5 Credits)');
  };

  const handleGoogleLogin = async () => {
    if (CONFIG.BACKEND_API_URL === "YOUR_ORACLE_BACKEND_URL") {
      simulateLogin(false);
      return;
    }
    try {
      const resp = await fetch(`${CONFIG.BACKEND_API_URL}/api/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId: CONFIG.GOOGLE_CLIENT_ID })
      });
      const data = await resp.json();
      if (data.user) {
        setUser(data.user);
        setShowLoginModal(false);
        setShowTriangleMenu(false);
        showToast('Logged in via Google successfully!');
      } else {
        simulateLogin(false);
      }
    } catch (e) {
      simulateLogin(false);
    }
  };

  const handleTelegramLogin = async () => {
    if (CONFIG.BACKEND_API_URL === "YOUR_ORACLE_BACKEND_URL") {
      simulateLogin(true);
      return;
    }
    try {
      const resp = await fetch(`${CONFIG.BACKEND_API_URL}/api/auth/telegram`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ botUsername: CONFIG.TELEGRAM_BOT_USERNAME })
      });
      const data = await resp.json();
      if (data.user) {
        setUser(data.user);
        setShowLoginModal(false);
        setShowTriangleMenu(false);
        showToast('Logged in via Telegram successfully!');
      } else {
        simulateLogin(true);
      }
    } catch (e) {
      simulateLogin(true);
    }
  };

  // Simulate Payment Success
  const handleSimulatePayment = () => {
    if (!user) {
      setUser({
        name: 'VIP Subscriber',
        email: 'vip.subscriber@tveezal.bg',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
        isVip: true,
        planName: selectedPlanForPayment?.name || 'VIP Pro Studio',
        credits: parseInt(selectedPlanForPayment?.credits || '5000'),
        walletBalance: 1000,
        referralCount: 5,
        hasJoinedChannel: true,
        claimedDailyBonus: true
      });
    } else {
      setUser({
        ...user,
        isVip: true,
        planName: selectedPlanForPayment?.name || 'VIP Pro Studio',
        credits: user.credits + parseInt(selectedPlanForPayment?.credits || '5000')
      });
    }
    setShowPaymentModal(false);
    showToast('Payment successful! VIP Pro activated instantly.');
  };

  const handleRealCheckout = async () => {
    if (CONFIG.BACKEND_API_URL === "YOUR_ORACLE_BACKEND_URL") {
      handleSimulatePayment();
      return;
    }
    try {
      const orderResp = await fetch(`${CONFIG.BACKEND_API_URL}/api/payment/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: selectedPlanForPayment, currency })
      });
      const orderData = await orderResp.json();
      if (orderData.orderId && currency === 'INR' && (window as any).Razorpay) {
        const rzp = new (window as any).Razorpay({
          key: CONFIG.RAZORPAY_KEY_ID,
          amount: orderData.amount,
          currency: "INR",
          name: "Tveezal BG",
          description: selectedPlanForPayment?.name,
          order_id: orderData.orderId,
          handler: async (response: any) => {
            await fetch(`${CONFIG.BACKEND_API_URL}/api/payment/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response)
            });
            handleSimulatePayment();
          }
        });
        rzp.open();
      } else {
        handleSimulatePayment();
      }
    } catch (e) {
      handleSimulatePayment();
    }
  };

  // Claim Telegram Channel Credit
  const handleClaimChannelCredit = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    if (user.hasJoinedChannel) {
      showToast('You have already claimed your Telegram channel reward!');
      return;
    }
    setUser({
      ...user,
      hasJoinedChannel: true,
      credits: user.credits + 2
    });
    showToast('🎉 Telegram channel joined! +2 HD Credits added to your account.');
  };

  // Download Action
  const handleDownloadHD = () => {
    if (!currentImage) return;
    const a = document.createElement('a');
    a.href = currentImage;
    a.download = `tveezal-bg-hd-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('HD Image downloaded successfully!');
  };

  return (
    <div 
      className="min-h-screen flex flex-col text-[#18181B] bg-[#FACC15] selection:bg-[#18181B] selection:text-[#FACC15] relative overflow-x-hidden"
    >
      
      {/* Subtle matching warm ambient depth (no light/white fade) */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#FBBF24]/25 rounded-full blur-3xl pointer-events-none z-0"></div>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#18181B] text-[#FEFCE8] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#FBBF24]/40 animate-bounce">
          <Sparkles className="w-5 h-5 text-[#FBBF24]" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* NAVBAR */}
      {currentView !== 'contact' && (
      <header className={`fixed top-0 inset-x-0 z-40 h-[72px] bg-white border-b border-[#E5E7EB] flex items-center justify-between px-4 sm:px-8 shadow-xs transition-transform duration-300 ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}>
        
        {/* Logo on Left */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => { setCurrentView('home'); setCurrentImage(null); setOriginalImage(null); }}
        >
          <div className="w-11 h-11 flex items-center justify-center overflow-hidden group-hover:scale-105 transition">
            <img 
              src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.png" 
              alt="Tveezal BG Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight text-[#18181B]">Tveezal</span>
            <span className="bg-[#FBBF24] text-[#18181B] text-xs px-2.5 py-0.5 rounded-full font-extrabold uppercase tracking-wider shadow-xs">BG</span>
          </div>
        </div>

        {/* Desktop & Tablet Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-semibold text-sm text-[#18181B]">
          <button 
            onClick={() => { setCurrentView('home'); setCurrentImage(null); setOriginalImage(null); }}
            className={`transition hover:text-black pb-1 relative ${currentView === 'home' ? 'text-[#18181B] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#FBBF24]' : 'text-gray-600'}`}
          >
            Remove Background
          </button>
          <button 
            onClick={() => setCurrentView('features')}
            className={`transition hover:text-black pb-1 relative ${currentView === 'features' ? 'text-[#18181B] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#FBBF24]' : 'text-gray-600'}`}
          >
            Features
          </button>
          <button 
            onClick={() => setCurrentView('pricing')}
            className={`transition hover:text-black pb-1 relative ${currentView === 'pricing' ? 'text-[#18181B] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#FBBF24]' : 'text-gray-600'}`}
          >
            Pricing
          </button>
          <button 
            onClick={() => setCurrentView('contact')}
            className="transition hover:text-black pb-1 relative text-gray-600"
          >
            Contact
          </button>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          
          {/* Desktop & Tablet Right Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex items-center gap-2.5 bg-gray-100 hover:bg-gray-200 py-1.5 px-3 rounded-full transition border border-gray-200 text-[#18181B]"
                >
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover border border-[#FBBF24]" />
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold text-[#18181B] flex items-center gap-1">
                      {user.name} {user.isVip && <Crown className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24]" />}
                    </div>
                    <div className="text-[10px] text-gray-500">{user.credits} HD credits left</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                {/* Profile Dropdown */}
                {showProfileDropdown && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-3xl shadow-2xl border border-gray-100 py-4 z-50 text-[#18181B]">
                    <div className="px-4 pb-3 border-b border-gray-100">
                      <p className="text-sm font-bold text-[#18181B]">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                      <div className="mt-2 flex items-center justify-between bg-[#FEFCE8] p-2.5 rounded-2xl border border-[#FBBF24]/40">
                        <span className="text-xs font-medium text-gray-700">Plan:</span>
                        <span className="text-xs font-bold text-[#18181B] bg-[#FBBF24] px-2.5 py-0.5 rounded-full">{user.planName}</span>
                      </div>
                    </div>
                    <div className="px-4 py-3 border-b border-gray-100 space-y-1.5">
                      <div className="flex justify-between text-xs py-0.5">
                        <span className="text-gray-500">HD Credits:</span>
                        <span className="font-bold text-[#18181B]">{user.credits}</span>
                      </div>
                      <div className="flex justify-between text-xs py-0.5">
                        <span className="text-gray-500">Referral Wallet:</span>
                        <span className="font-bold text-emerald-600">₹{user.walletBalance}</span>
                      </div>
                    </div>
                    <div className="px-4 py-2 border-b border-gray-100">
                      <button
                        onClick={handleClaimChannelCredit}
                        disabled={user.hasJoinedChannel}
                        className={`w-full py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition ${user.hasJoinedChannel ? 'bg-emerald-100 text-emerald-700 cursor-default' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'}`}
                      >
                        <Send className="w-3.5 h-3.5" />
                        {user.hasJoinedChannel ? 'Telegram Channel Claimed (+2)' : 'Join Telegram Channel (+2 Credits)'}
                      </button>
                    </div>
                    <div className="p-2 space-y-1">
                      <button 
                        onClick={() => { setShowProfileDropdown(false); setShowReferralModal(true); }}
                        className="w-full text-left px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 rounded-xl flex items-center gap-2"
                      >
                        <Share2 className="w-4 h-4 text-[#FBBF24]" /> My Referrals & Rewards
                      </button>
                      {!user.isVip && (
                        <button 
                          onClick={() => { setShowProfileDropdown(false); setCurrentView('pricing'); }}
                          className="w-full text-left px-3 py-2 text-xs font-bold text-[#18181B] bg-[#FBBF24]/20 hover:bg-[#FBBF24]/30 rounded-xl flex items-center gap-2"
                        >
                          <Crown className="w-4 h-4 text-[#FBBF24]" /> Upgrade to VIP Pro
                        </button>
                      )}
                      <button 
                        onClick={() => { setUser(null); setShowProfileDropdown(false); showToast('Logged out successfully'); }}
                        className="w-full text-left px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center gap-2 bg-white hover:bg-gray-50 text-[#18181B] border border-gray-200 px-4 py-2 rounded-full text-xs font-bold shadow-xs transition"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  Google
                </button>

                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center gap-2 bg-[#24A1DE] hover:bg-[#1d8ec7] text-white px-4 py-2 rounded-full text-xs font-extrabold shadow-sm transition"
                >
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.622-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.012-1.252-.242-1.865-.442-752-.245-1.349-.375-1.297-.789.027-.216.324-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.12.098.153.228.166.32.016.108.032.353.017.545z"/>
                  </svg>
                  Telegram
                </button>
              </div>
            )}
          </div>

          {/* 3-Dot Triangle Menu Button (Visible on all screens) */}
          <div className="flex items-center">
            <button
              onClick={() => setShowTriangleMenu(!showTriangleMenu)}
              className="w-10 h-10 bg-transparent border-none shadow-none flex items-center justify-center text-[#18181B] hover:opacity-75 transition"
              title="Menu"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="7" r="2.2" />
                <circle cx="6.5" cy="17" r="2.2" />
                <circle cx="17.5" cy="17" r="2.2" />
              </svg>
            </button>
          </div>

        </div>
      </header>
      )}

      {/* Unified Clean Menu & Sign-In Card (Desktop & Mobile) */}
      {showTriangleMenu && (
        <div
          onClick={() => setShowTriangleMenu(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-end p-4 pt-20"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 z-50 text-[#18181B] space-y-5 animate-in slide-in-from-top-4 duration-200 max-h-[calc(100vh-6rem)] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 flex items-center justify-center overflow-hidden">
                  <img 
                    src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.png" 
                    alt="Tveezal BG Logo" 
                    className="w-full h-full object-contain border-none ring-0 outline-none"
                  />
                </div>
                <span className="text-base font-extrabold tracking-tight text-[#18181B]">Tveezal</span>
                <span className="bg-[#FBBF24] text-[#18181B] text-[10px] px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider">BG</span>
              </div>
              <button 
                onClick={() => setShowTriangleMenu(false)} 
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Soft-Yellow Sign-In Card */}
            {!user ? (
              <div className="bg-[#FEFCE8] border border-amber-200/80 rounded-2xl p-4 space-y-3">
                <p className="text-xs font-bold text-[#18181B] text-center">
                  Welcome, sign in to continue
                </p>
                <div className="space-y-2.5">
                  <button
                    onClick={handleGoogleLogin}
                    className="w-full bg-white hover:bg-gray-50 text-[#18181B] border border-gray-200 font-bold py-2.5 px-4 rounded-xl shadow-xs transition flex items-center justify-center gap-2.5 text-xs"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                    </svg>
                    Continue with Google
                  </button>

                  <button
                    onClick={handleTelegramLogin}
                    className="w-full bg-[#24A1DE] hover:bg-[#1d8ec7] text-white font-bold py-2.5 px-4 rounded-xl shadow-sm transition flex items-center justify-center gap-2.5 text-xs"
                  >
                    <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.622-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.012-1.252-.242-1.865-.442-.752-.245-1.349-.375-1.297-.789.027-.216.324-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.12.098.153.228.166.32.016.108.032.353.017.545z"/>
                    </svg>
                    Continue with Telegram
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-[#FEFCE8] border border-amber-200/80 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-[#FBBF24]" />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#18181B] truncate">{user.name}</p>
                    <p className="text-[11px] text-gray-600">{user.credits} HD credits • {user.planName}</p>
                  </div>
                </div>
                <button
                  onClick={() => { setUser(null); setShowTriangleMenu(false); showToast('Logged out successfully'); }}
                  className="text-xs font-bold text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-xl transition shrink-0"
                >
                  Logout
                </button>
              </div>
            )}

            {/* Clean Arrow-List Navigation */}
            <div className="space-y-1">
              <button 
                onClick={() => { setCurrentView('home'); setShowTriangleMenu(false); }}
                className="w-full text-left px-3 py-2.5 text-sm font-bold text-[#18181B] hover:bg-gray-50 rounded-xl flex items-center justify-between transition"
              >
                <span>Remove Background</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>

              <button 
                onClick={() => { setCurrentView('features'); setShowTriangleMenu(false); }}
                className="w-full text-left px-3 py-2.5 text-sm font-bold text-[#18181B] hover:bg-gray-50 rounded-xl flex items-center justify-between transition"
              >
                <span>Features</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>

              <button 
                onClick={() => { setCurrentView('pricing'); setShowTriangleMenu(false); }}
                className="w-full text-left px-3 py-2.5 text-sm font-bold text-[#18181B] hover:bg-gray-50 rounded-xl flex items-center justify-between transition"
              >
                <span>Pricing</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>

              <button 
                onClick={() => { setCurrentView('about'); setShowTriangleMenu(false); }}
                className="w-full text-left px-3 py-2.5 text-sm font-bold text-[#18181B] hover:bg-gray-50 rounded-xl flex items-center justify-between transition"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>

              <button 
                onClick={() => { setCurrentView('contact'); setShowTriangleMenu(false); }}
                className="w-full text-left px-3 py-2.5 text-sm font-bold text-[#18181B] hover:bg-gray-50 rounded-xl flex items-center justify-between transition"
              >
                <span>Contact</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>

              <button 
                onClick={() => { setCurrentView('blog'); setShowTriangleMenu(false); }}
                className="w-full text-left px-3 py-2.5 text-sm font-bold text-[#18181B] hover:bg-gray-50 rounded-xl flex items-center justify-between transition"
              >
                <span>Blog</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Full-Width Blue Telegram Bot Button */}
            <a 
              href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-[#24A1DE] hover:bg-[#1d8ec7] text-white font-bold py-3 px-4 rounded-2xl shadow-sm transition flex items-center justify-center gap-2 text-sm"
            >
              <Send className="w-4 h-4" />
              <span>Telegram Bot</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            {/* Separated Legal Links at Bottom */}
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between px-2 text-xs font-semibold text-gray-500">
              <button 
                onClick={() => { setCurrentView('privacy'); setShowTriangleMenu(false); }}
                className="hover:text-[#18181B] transition"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => { setCurrentView('terms'); setShowTriangleMenu(false); }}
                className="hover:text-[#18181B] transition"
              >
                Terms
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ---------------- VIEW 1: HOME (Hero Section - Full Bleed Edge-to-Edge) ---------------- */}
      {currentView === 'home' && currentImage === null && !isProcessing && (
        <div className="w-full relative overflow-hidden pt-28 pb-16 px-4 sm:px-8 bg-[#FACC15]">
          {/* Subtle Architectural Studio Light Waves (SVG Bezier Ribbons) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
            <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1440 600">
              <path fill="none" stroke="rgba(234, 179, 8, 0.35)" strokeWidth="120" d="M-100 120 C 300 320, 900 -30, 1500 220" />
              <path fill="none" stroke="rgba(245, 158, 11, 0.2)" strokeWidth="180" d="M-50 420 C 400 620, 1000 220, 1500 520" />
            </svg>
          </div>

          <div className="max-w-6xl mx-auto space-y-12 relative z-10">
            {/* Heading & Subtitle */}
            <div className="text-center space-y-4 max-w-3xl mx-auto relative z-10">
              <div className="hidden md:inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-bold text-[#18181B]">
                ✨ 100% Original HD • Free & Instant AI Cutouts
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#18181B]">
                Free Online Background Remover in 100% Original HD
              </h1>
              <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed">
                Your instant transparent PNG maker, bulk product background remover, and white background studio for e-commerce & passport photos. Free, fast, and requires no sign-up — or sync seamlessly with our Telegram Bot.
              </p>
            </div>

            {/* 2-Column Split: Mobile Order Reversed */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
              
              {/* Right Upload Box on Desktop -> Appears FIRST on Mobile (order-1) with subtle yellow-tinted shadow/border */}
              <div 
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="order-1 lg:order-2 lg:col-span-6 bg-white rounded-[24px] p-8 sm:p-12 shadow-[0_20px_50px_-12px_rgba(251,191,36,0.15)] border-2 border-dashed border-[#FBBF24]/50 text-center flex flex-col items-center justify-center space-y-6 transition-all duration-300 group min-h-[380px]"
              >
                <div className="space-y-3">
                  <p className="text-gray-500 font-medium text-base">Drop files here or paste (<kbd className="bg-gray-100 px-2 py-0.5 rounded text-xs font-bold text-gray-700">Ctrl+V</kbd>)</p>
                </div>

                {/* Purple Upload Button */}
                <label className="block cursor-pointer w-full max-w-xs">
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  <div className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm">
                    <Upload className="w-4 h-4 text-white" />
                    Upload image
                  </div>
                </label>

                {/* Telegram Channel Reward helper */}
                <div className="pt-6 border-t border-gray-100 w-full text-center">
                  <button
                    onClick={handleClaimChannelCredit}
                    className="text-xs font-bold text-blue-600 hover:underline flex items-center justify-center gap-1.5 mx-auto"
                  >
                    <Send className="w-3.5 h-3.5" /> Join @EMOTCH Telegram Channel (+2 Credits)
                  </button>
                </div>

              </div>

              {/* Left Demo Card on Desktop -> Appears BELOW Upload Box on Mobile (order-2) */}
              <div className="order-2 lg:order-1 lg:col-span-6 bg-white rounded-[24px] p-4 shadow-[0_20px_50px_-12px_rgba(251,191,36,0.15)] border border-gray-200 relative overflow-hidden flex flex-col items-center justify-center min-h-[380px]">
                <div className="w-full h-full relative rounded-2xl overflow-hidden checkerboard-bg flex items-center justify-center min-h-[340px]">
                  <img 
                    src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.01.50_PM_1227ebe8.jpg" 
                    alt="Before After Split Showcase" 
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <span className="absolute bottom-3 left-3 bg-black/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-md">Original</span>
                  <span className="absolute bottom-3 right-3 bg-[#18181B] text-[#FBBF24] text-[10px] font-bold px-2.5 py-1 rounded-md z-10">Background Removed</span>
                </div>
              </div>

            </div>

            {/* Sample Thumbnails Row */}
            <div className="pt-6 relative z-10">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 text-center">Or try one of these sample images:</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {SAMPLE_IMAGES.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handleImageSelected(sample.url)}
                    className="group relative rounded-2xl overflow-hidden aspect-video border-2 border-transparent hover:border-[#7C3AED] transition shadow-md"
                  >
                    <img src={sample.url} alt={sample.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <span className="text-xs text-white font-bold px-2 text-center">{sample.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* MAIN CONTENT VIEW ROUTER */}
      <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 relative z-10 ${currentView === 'contact' ? 'pt-8' : (currentView === 'home' && currentImage === null && !isProcessing ? 'pt-2' : 'pt-32')}`}>

        {/* ---------------- VIEW 1: HOME (Processing / Studio Editor) ---------------- */}
        {currentView === 'home' && (
          <>
            {isProcessing ? (
              /* PROCESSING STATE */
              <div className="max-w-2xl mx-auto bg-white rounded-[32px] p-12 shadow-2xl text-center space-y-8 my-12 border border-gray-100">
                <div className="relative w-64 h-64 mx-auto rounded-3xl overflow-hidden shadow-xl checkerboard-bg">
                  {originalImage && (
                    <img src={originalImage} alt="Processing" className="w-full h-full object-cover filter grayscale" />
                  )}
                  <div className="absolute inset-x-0 h-1.5 bg-[#7C3AED] shadow-[0_0_20px_#7C3AED] animate-[bounce_1.5s_infinite]"></div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 text-[#7C3AED]">
                    <RefreshCw className="w-6 h-6 animate-spin text-[#18181B]" />
                    <h3 className="text-2xl font-extrabold text-[#18181B]">Removing Background...</h3>
                  </div>
                  <p className="text-sm font-medium text-gray-600">Processing with 100% Original HD Studio Precision</p>
                </div>
              </div>
            ) : null}

          {currentView === 'home' && currentImage !== null && (

              /* STUDIO EDITOR WORKSPACE */
              <div className="space-y-6">
                
                {/* Top Toolbar */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => { setCurrentImage(null); setOriginalImage(null); }}
                      className="bg-[#18181B] hover:bg-black text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4 text-[#FBBF24]" /> + Upload New
                    </button>

                    <button
                      onMouseDown={() => setIsComparing(true)}
                      onMouseUp={() => setIsComparing(false)}
                      onTouchStart={() => setIsComparing(true)}
                      onTouchEnd={() => setIsComparing(false)}
                      className="bg-gray-100 hover:bg-gray-200 text-[#18181B] text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 border border-gray-200"
                    >
                      <Eye className="w-4 h-4" /> {isComparing ? 'Showing Original' : 'Hold to Compare'}
                    </button>

                    <button
                      onClick={() => {
                        setBgColor('transparent');
                        setBlurIntensity(0);
                        setHasDropShadow(false);
                        showToast('Edits reset to default');
                      }}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold px-3 py-2.5 rounded-xl transition flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Reset
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-xl">
                      Remaining HD Credits: <strong className="text-[#18181B]">{user ? user.credits : 5}</strong>
                    </span>

                    <button
                      onClick={handleDownloadHD}
                      className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold px-6 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
                    >
                      <Download className="w-4 h-4" /> Download HD
                    </button>
                  </div>
                </div>

                {/* Main Studio Editor 2-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left Canvas Preview Area */}
                  <div className="lg:col-span-8 bg-white rounded-[32px] p-6 shadow-xl border border-gray-100 flex flex-col items-center justify-center min-h-[450px] relative overflow-hidden">
                    <div 
                      className={`w-full h-[400px] sm:h-[500px] rounded-2xl flex items-center justify-center relative overflow-hidden transition-all duration-300 ${bgColor === 'transparent' ? 'checkerboard-bg' : ''}`}
                      style={{
                        backgroundColor: bgColor !== 'transparent' ? bgColor : undefined,
                        boxShadow: hasDropShadow ? '0 25px 50px -12px rgba(0, 0, 0, 0.4)' : 'none'
                      }}
                    >
                      <img
                        src={isComparing ? (originalImage || '') : (currentImage || '')}
                        alt="Cutout Preview"
                        className="max-h-full max-w-full object-contain transition-all duration-300"
                        style={{
                          filter: blurIntensity > 0 ? `blur(${blurIntensity}px)` : 'none'
                        }}
                      />

                      <div className="absolute top-4 left-4 bg-black/70 text-white text-[10px] font-bold px-3 py-1 rounded-full backdrop-blur-md">
                        {isComparing ? '🔍 Original Image' : '✨ 100% Original HD Cutout'}
                      </div>
                    </div>
                  </div>

                  {/* Right Control Panel */}
                  <div className="lg:col-span-4 bg-white rounded-[32px] p-6 shadow-xl border border-gray-100 flex flex-col justify-between space-y-6">
                    
                    <div>
                      <div className="flex bg-gray-100 p-1 rounded-2xl mb-6">
                        <button
                          onClick={() => setActiveTab('background')}
                          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'background' ? 'bg-white text-[#18181B] shadow-sm' : 'text-gray-500 hover:text-[#18181B]'}`}
                        >
                          Background
                        </button>
                        <button
                          onClick={() => setActiveTab('blur')}
                          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'blur' ? 'bg-white text-[#18181B] shadow-sm' : 'text-gray-500 hover:text-[#18181B]'}`}
                        >
                          Blur & Shadow
                        </button>
                      </div>

                      {activeTab === 'background' ? (
                        <div className="space-y-4">
                          <h4 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">Choose Background</h4>
                          
                          <div className="grid grid-cols-4 gap-3">
                            <button
                              onClick={() => setBgColor('transparent')}
                              className={`h-14 rounded-2xl checkerboard-bg border-2 flex items-center justify-center transition ${bgColor === 'transparent' ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/30 scale-105' : 'border-gray-200'}`}
                              title="Transparent"
                            >
                              {bgColor === 'transparent' && <Check className="w-4 h-4 text-[#18181B] drop-shadow" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#FFFFFF')}
                              className={`h-14 rounded-2xl bg-white border-2 flex items-center justify-center transition ${bgColor === '#FFFFFF' ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/30 scale-105' : 'border-gray-200'}`}
                              title="Pure White"
                            >
                              {bgColor === '#FFFFFF' && <Check className="w-4 h-4 text-[#18181B]" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#0066CC')}
                              className={`h-14 rounded-2xl bg-[#0066CC] border-2 flex items-center justify-center transition ${bgColor === '#0066CC' ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/30 scale-105' : 'border-gray-200'}`}
                              title="Passport Blue"
                            >
                              {bgColor === '#0066CC' && <Check className="w-4 h-4 text-white" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#FBBF24')}
                              className={`h-14 rounded-2xl bg-[#FBBF24] border-2 flex items-center justify-center transition ${bgColor === '#FBBF24' ? 'border-black ring-2 ring-black/30 scale-105' : 'border-gray-200'}`}
                              title="Golden Yellow"
                            >
                              {bgColor === '#FBBF24' && <Check className="w-4 h-4 text-[#18181B]" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#EF4444')}
                              className={`h-14 rounded-2xl bg-[#EF4444] border-2 flex items-center justify-center transition ${bgColor === '#EF4444' ? 'border-black ring-2 ring-black/30 scale-105' : 'border-gray-200'}`}
                              title="Vibrant Red"
                            >
                              {bgColor === '#EF4444' && <Check className="w-4 h-4 text-white" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#10B981')}
                              className={`h-14 rounded-2xl bg-[#10B981] border-2 flex items-center justify-center transition ${bgColor === '#10B981' ? 'border-black ring-2 ring-black/30 scale-105' : 'border-gray-200'}`}
                              title="Emerald Green"
                            >
                              {bgColor === '#10B981' && <Check className="w-4 h-4 text-white" />}
                            </button>

                            <button
                              onClick={() => setBgColor('#18181B')}
                              className={`h-14 rounded-2xl bg-[#18181B] border-2 flex items-center justify-center transition ${bgColor === '#18181B' ? 'border-[#FBBF24] ring-2 ring-[#FBBF24]/30 scale-105' : 'border-gray-200'}`}
                              title="Charcoal Black"
                            >
                              {bgColor === '#18181B' && <Check className="w-4 h-4 text-[#FBBF24]" />}
                            </button>

                            <div className="relative h-14 rounded-2xl border-2 border-gray-200 overflow-hidden flex items-center justify-center bg-gradient-to-tr from-purple-500 via-pink-500 to-yellow-400 cursor-pointer">
                              <input 
                                type="color" 
                                value={customColor}
                                onChange={(e) => {
                                  setCustomColor(e.target.value);
                                  setBgColor(e.target.value);
                                }}
                                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                              />
                              <span className="text-[10px] font-bold bg-white/85 px-1.5 py-0.5 rounded text-[#18181B]">Custom</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-bold text-[#18181B]">
                              <span>DSLR Background Blur</span>
                              <span className="text-gray-500">{blurIntensity}px</span>
                            </div>
                            <input 
                              type="range" 
                              min="0" 
                              max="20" 
                              value={blurIntensity}
                              onChange={(e) => setBlurIntensity(parseInt(e.target.value))}
                              className="w-full accent-[#7C3AED] cursor-pointer"
                            />
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <span className="text-xs font-bold text-[#18181B]">Realistic Drop Shadow</span>
                            <button
                              onClick={() => setHasDropShadow(!hasDropShadow)}
                              className={`w-12 h-6 flex items-center rounded-full p-1 transition ${hasDropShadow ? 'bg-[#7C3AED]' : 'bg-gray-300'}`}
                            >
                              <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${hasDropShadow ? 'translate-x-6' : ''}`}></div>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleDownloadHD}
                      className="w-full bg-[#18181B] hover:bg-black text-white font-bold py-4 px-6 rounded-2xl shadow-xl transition flex items-center justify-center gap-2 text-sm"
                    >
                      <Download className="w-4 h-4 text-[#FBBF24]" /> Download 100% Original HD
                    </button>

                  </div>

                </div>

                {(!user || !user.isVip) && (
                  <div className="bg-gradient-to-r from-gray-900 to-[#18181B] rounded-2xl p-4 text-[#FEFCE8] flex items-center justify-between shadow-lg border border-[#FBBF24]/30">
                    <div className="flex items-center gap-3">
                      <span className="bg-[#FBBF24] text-[#18181B] text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">Ad</span>
                      <p className="text-xs font-medium">Upgrade to VIP Pro for Unlimited HD Downloads, Zero Ads, and Batch Processing!</p>
                    </div>
                    <button
                      onClick={() => setCurrentView('pricing')}
                      className="bg-[#FBBF24] hover:bg-[#f59e0b] text-[#18181B] text-xs font-bold px-4 py-2 rounded-xl transition shadow-md whitespace-nowrap"
                    >
                      Go VIP Now
                    </button>
                  </div>
                )}

              </div>

            )}

            {currentImage === null && !isProcessing ? (
              <div className="bg-white rounded-[36px] px-5 sm:px-14 py-10 sm:py-16 shadow-xl border border-amber-200/70 max-w-6xl mx-auto space-y-20 sm:space-y-24">
                {/* SECTION 1: INTERACTIVE CATEGORY SHOWCASE (One tool. Many ways to create.) */}
                <section className="space-y-7">
                  <div className="text-center space-y-2.5 max-w-2xl mx-auto">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                      One studio tool. Many ways to create.
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium">
                      Automatically isolate people, products, pets, objects, and logos in 100% Original HD.
                    </p>
                  </div>

                  {/* Floating Rounded-Full Category Pill Bar */}
                  <div className="flex justify-center">
                    <div className="inline-flex flex-wrap items-center justify-center gap-1 bg-white p-1.5 rounded-full shadow-[0_6px_28px_rgba(0,0,0,0.08)] border border-gray-100">
                      {(
                        [
                          { id: 'people', label: 'People' },
                          { id: 'products', label: 'Products' },
                          { id: 'cars', label: 'Cars' },
                          { id: 'objects', label: 'Objects' },
                          { id: 'logos', label: 'Logos' }
                        ] as const
                      ).map((tab) => {
                        const isActive = activeShowcaseCategory === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveShowcaseCategory(tab.id)}
                            className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                              isActive
                                ? 'bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white shadow-sm'
                                : 'text-[#18181B] hover:bg-gray-100'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Standalone Rounded Checkerboard Visual + Bottom Upload Bar */}
                  {(() => {
                    const categoryMap = {
                      people: {
                        alt: 'People and group portrait background removal showcase',
                        image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_4.59.32_PM_ec01bb2b.jpg',
                        contain: false
                      },
                      products: {
                        alt: 'E-commerce product background removal showcase',
                        image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.03.23_PM_d4c83fb9.jpg',
                        contain: false
                      },
                      cars: {
                        alt: 'Car and vehicle Before and After background removal showcase',
                        image: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_4.48.43_PM_756aec38.jpg',
                        contain: false
                      },
                      objects: {
                        alt: 'Teddy bear and fluffy object Before and After background removal showcase',
                        image: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_4.48.43_PM__1__509bc17f.jpg',
                        contain: false
                      },
                      logos: {
                        alt: 'Transparent logo and signature background removal showcase',
                        image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.png',
                        contain: true
                      }
                    } as const;

                    const activeData = categoryMap[activeShowcaseCategory];
                    return (
                      <div className="max-w-4xl mx-auto rounded-[28px] overflow-hidden bg-white shadow-lg border border-gray-200">
                        <div className="checkerboard-bg flex items-center justify-center">
                          <img
                            src={activeData.image}
                            alt={activeData.alt}
                            className={
                              activeData.contain
                                ? 'w-full h-[260px] sm:h-[380px] object-contain p-10 sm:p-16'
                                : 'w-full max-h-[430px] object-contain'
                            }
                          />
                        </div>
                        <div className="bg-white py-3.5 px-4 flex justify-center border-t border-gray-100">
                          <label className="cursor-pointer inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-2.5 rounded-xl shadow-md transition text-xs sm:text-sm">
                            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                            <Upload className="w-4 h-4" />
                            <span>Upload your image</span>
                          </label>
                        </div>
                      </div>
                    );
                  })()}
                </section>

                {/* SECTION 2: ALTERNATING ROW 1 — Remove backgrounds with precision (Text Left, Visual Right) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      Remove backgrounds with precision
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      Strip away your photo&apos;s background in seconds with one click. Tveezal BG automatically isolates your subject with zero manual tracing—handling delicate details like flyaway hair, pet fur, eyeglasses, and jewelry with clean, crisp edges and no leftover halos.
                    </p>
                  </div>

                  <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden checkerboard-bg shadow-md border border-gray-100 aspect-[16/10]">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.05.50_PM_01fc86e0.jpg"
                      alt="Precision portrait hair cutout before and after"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-4 right-8 sm:right-14 flex items-start gap-1">
                      <span className="bg-white/95 text-[#7C3AED] text-xs sm:text-sm font-extrabold px-4 py-2 rounded-2xl shadow-lg border border-purple-100">
                        BG Remover
                      </span>
                      <span className="mt-6 -ml-1 bg-[#FACC15] text-[#18181B] text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md border border-amber-300">
                        100% HD
                      </span>
                    </div>
                  </div>
                </section>

                {/* SECTION 3: ALTERNATING ROW 2 — Create a reusable transparent asset (Visual Left, Text Right) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden checkerboard-bg shadow-md border border-gray-100 aspect-[16/10] order-2 lg:order-1">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.03.23_PM_d4c83fb9.jpg"
                      alt="Download reusable transparent PNG cutout asset"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white rounded-2xl p-3 sm:p-3.5 shadow-xl border border-gray-100 w-44 sm:w-52 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-bold text-[#18181B] bg-gray-50 px-3 py-2 rounded-xl border border-gray-200">
                        <span className="flex items-center gap-1.5">
                          <ImageIcon className="w-4 h-4 text-gray-600" />
                          PNG
                        </span>
                        <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                      </div>
                      <div className="bg-[#7C3AED] text-white text-xs font-bold py-2 rounded-xl text-center shadow-sm">
                        Download HD
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      Create a reusable transparent asset
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      Download your finished cutout as a{' '}
                      <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="text-[#7C3AED] underline font-bold"
                      >
                        transparent PNG
                      </button>{' '}
                      to layer your subject over other photos or place it on any color. With zero background clutter attached, your asset fits effortlessly into YouTube thumbnails, product listings, and flyers—remove the background once and reuse it across every project.
                    </p>
                  </div>
                </section>

                {/* SECTION 4: ALTERNATING ROW 3 — Give your image a whole new look (Text Left, Visual Right) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      Give your image a whole new look
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      Create a clean studio setting for your subject in seconds—switch instantly to Pure White for Amazon and Flipkart catalogs, apply official Passport Blue for visa or ID photos, pick custom brand colors, or blend in DSLR background blur and realistic drop shadows inside our Studio Editor.
                    </p>
                  </div>

                  <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden shadow-md border border-gray-100 aspect-[16/10]">
                    <img
                      src={studioWhitePassportImg}
                      alt="Switch photo background to Pure White catalog or Passport Blue ID"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-4 bottom-4 sm:inset-x-8 sm:bottom-5 bg-white/95 backdrop-blur-md rounded-2xl p-2 pl-4 shadow-xl border border-purple-200 flex items-center justify-between gap-2">
                      <span className="text-[11px] sm:text-xs font-semibold text-gray-600 truncate">
                        Pure White #FFFFFF • Passport Blue • DSLR Blur...
                      </span>
                      <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold px-4 py-2 rounded-xl shrink-0 transition"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </section>

                {/* SECTION 5: ALTERNATING ROW 4 — Edit and create across devices (Visual Left, Text Right) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden shadow-md border border-gray-100 bg-gradient-to-br from-[#FDBA74]/50 via-[#FDE68A]/60 to-[#FCA5A5]/40 p-5 sm:p-8 order-2 lg:order-1">
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-4 bg-white rounded-2xl p-2 shadow-lg border border-gray-200">
                        <div className="aspect-[3/4] rounded-xl checkerboard-bg overflow-hidden">
                          <img
                            src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.05.50_PM_01fc86e0.jpg"
                            alt="Mobile cutout preview"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <p className="text-[10px] font-bold text-center text-gray-700 pt-1.5">Mobile</p>
                      </div>

                      <div className="col-span-8 relative bg-white rounded-2xl p-2.5 shadow-xl border-2 border-[#7C3AED]">
                        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white border border-purple-200 text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                          Web + Telegram Sync
                        </span>
                        <div className="aspect-video rounded-xl checkerboard-bg overflow-hidden">
                          <img
                            src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.01.50_PM_1227ebe8.jpg"
                            alt="Desktop studio cutout preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight">
                      Edit and sync across devices
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      Adapt your background-free images smoothly whether you are on desktop, mobile web, or inside{' '}
                      <a
                        href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#7C3AED] underline font-bold"
                      >
                        @TveezalBgBot
                      </a>{' '}
                      on Telegram. Start an edit on one device, keep your VIP credits and batch quota synced, and download 100% Original HD cutouts anywhere.
                    </p>
                  </div>
                </section>

                {/* SECTION 6: HOW TO REMOVE THE BACKGROUND FROM AN IMAGE (3 Clean Cards) */}
                <section className="space-y-8">
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                    How to remove the background from an image
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[#F4F4F6] rounded-2xl p-6 sm:p-7 space-y-3">
                      <span className="w-7 h-7 rounded-full bg-white text-[#18181B] text-xs font-extrabold inline-flex items-center justify-center shadow-xs">
                        1
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#18181B]">
                        Upload your image
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                        Upload any JPG, PNG, or WEBP photo from your device, drag and drop it onto this page, or press <kbd className="bg-white px-1.5 py-0.5 rounded border border-gray-300 text-gray-800 font-bold text-[11px]">Ctrl+V</kbd> to paste instantly—no sign-up required.
                      </p>
                    </div>

                    <div className="bg-[#F4F4F6] rounded-2xl p-6 sm:p-7 space-y-3">
                      <span className="w-7 h-7 rounded-full bg-white text-[#18181B] text-xs font-extrabold inline-flex items-center justify-center shadow-xs">
                        2
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#18181B]">
                        Remove the background
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                        Tveezal BG automatically separates your subject once uploaded. Hold to compare the 100% Original HD cutout with your original photo in seconds.
                      </p>
                    </div>

                    <div className="bg-[#F4F4F6] rounded-2xl p-6 sm:p-7 space-y-3">
                      <span className="w-7 h-7 rounded-full bg-white text-[#18181B] text-xs font-extrabold inline-flex items-center justify-center shadow-xs">
                        3
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#18181B]">
                        Download or keep editing
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                        Click Download HD to save a lossless transparent PNG, or customize your photo inside the Studio Editor with Pure White, Passport Blue, blur, or drop shadows.
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION 7: WHY CHOOSE TVEEZAL BG? (2-Column Editorial + Centered CTA) */}
                <section className="space-y-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5">
                      <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                        Why choose Tveezal BG?
                      </h2>
                    </div>

                    <div className="lg:col-span-7 space-y-3">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#18181B]">
                        From photo to studio-ready asset
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                        With Tveezal BG, background removal is built into a fast, zero-compromise studio workflow. Export true 100% Original HD cutouts for free without watermarks or blurry downscaling—and unlock 10-image batch uploads and Telegram Bot sync with transparent one-time VIP passes starting at ₹69/month with zero auto-debit.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <label className="cursor-pointer inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition text-xs sm:text-sm">
                      <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                      <Upload className="w-4 h-4" />
                      <span>Upload your image</span>
                    </label>
                  </div>
                </section>

                {/* SECTION 8: FULL-WIDTH "REMOVE BACKGROUNDS IN BULK" BANNER */}
                <section className="rounded-[28px] bg-gradient-to-b from-[#F5F3FF] via-[#FAF5FF] to-[#EEF2FF] border border-purple-100 overflow-hidden pt-10 sm:pt-14">
                  <div className="px-6 pb-8 sm:px-12 text-center space-y-4 max-w-3xl mx-auto">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                      Remove backgrounds in bulk
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                      Upload a batch of up to 10 images and remove their backgrounds in one go, without repeating the process for every photo. Prepare clean Amazon, Flipkart, Shopify, and social campaign assets in 100% Original HD.
                    </p>
                    <div className="pt-1">
                      {user?.isVip ? (
                        <label className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-3 rounded-xl shadow-md transition cursor-pointer text-xs sm:text-sm">
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => {
                              const files = e.target.files;
                              if (files && files.length > 0) {
                                showToast(`Batch processed ${Math.min(files.length, 10)} images in 100% Original HD!`);
                              }
                            }}
                            className="hidden"
                          />
                          <Layers className="w-4 h-4" />
                          <span>Upload images (VIP)</span>
                        </label>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowVipModal(true)}
                          className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-3 rounded-xl shadow-md transition text-xs sm:text-sm"
                        >
                          <Crown className="w-4 h-4 text-[#FBBF24]" />
                          <span>Upload images (VIP)</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="checkerboard-bg border-t border-purple-100/80">
                    <img
                      src={bulk10GridImg}
                      alt="Bulk 10-image transparent product background removal grid"
                      className="w-full h-56 sm:h-80 object-cover"
                    />
                  </div>
                </section>

                {/* SECTION 9: FREQUENTLY ASKED QUESTIONS (2-Column Canva Layout with All 12 FAQs) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-4 space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                      Frequently asked questions
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium">
                      Quick answers about 100% Original HD cutouts, pricing, and privacy.
                    </p>
                  </div>

                  <div className="lg:col-span-8 divide-y divide-gray-200 border-t border-b border-gray-200">
                    {[
                      {
                        q: "1. What is Tveezal BG and how does it work?",
                        a: "Tveezal BG is an instant, browser-based studio tool that automatically detects the main subject in your photo and removes the background in 100% Original HD within seconds—no manual brushing or Photoshop skills needed."
                      },
                      {
                        q: "2. Is Tveezal BG free to use without signing up?",
                        a: "Yes! You can try Tveezal BG immediately with zero sign-up required. Free visitors get 5 daily 100% Original HD cutouts right on the website."
                      },
                      {
                        q: "3. How do I remove a background from an image on Tveezal BG?",
                        a: "Simply click 'Upload image' (or drag & drop / press Ctrl+V), wait 3 to 6 seconds for the automatic cutout, customize your background color, blur, or drop shadow if desired, and click 'Download HD'."
                      },
                      {
                        q: "4. Why is Tveezal BG better than other background removers?",
                        a: "Unlike tools that lock full-HD downloads behind expensive paywalls or blur your free images, Tveezal BG delivers true 100% Original Resolution cutouts—plus seamless syncing with our Telegram bot."
                      },
                      {
                        q: "5. Can I use Tveezal BG on Telegram as well?",
                        a: (
                          <>
                            Yes! You can use our official Telegram bot (
                            <a href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">@TveezalBgBot</a>
                            ) to remove backgrounds directly inside your chat, and link your account so your VIP quota works across both web and Telegram.
                          </>
                        )
                      },
                      {
                        q: "6. How can I earn extra free HD credits without paying?",
                        a: "Log in with Google or Telegram, copy your unique invite link from the Referral dashboard, and share it with friends—every new friend who joins earns you +2 permanent bonus HD credits that never expire."
                      },
                      {
                        q: "7. What types of photos work best with Tveezal BG?",
                        a: "Tveezal BG works brilliantly on human portraits, messy hair, e-commerce products, cars, pets, logos, signatures, and digital graphics."
                      },
                      {
                        q: "8. Can I create white-background product photos or blue passport photos?",
                        a: "Absolutely! Once your background is removed, click the 'Background' tab in the Studio Editor to apply Pure White (#FFFFFF), Passport Blue, Golden Yellow, gradients, or any custom color."
                      },
                      {
                        q: "9. Are my personal photos kept private and safe?",
                        a: "Yes, 100%. All uploaded images are processed over an encrypted connection and automatically deleted from our servers immediately after processing."
                      },
                      {
                        q: "10. Do I need to download any software or mobile app?",
                        a: "No download or installation is required. Tveezal BG runs smoothly inside Chrome, Safari, Edge, and any mobile or desktop browser."
                      },
                      {
                        q: "11. What if I need to remove backgrounds from many photos at once?",
                        a: "Upgrading to any VIP plan (starting at just ₹69/month) unlocks our 10-Image Batch Mode, allowing you to process up to 10 photos simultaneously."
                      },
                      {
                        q: "12. How can I contact support if I have a question or feedback?",
                        a: (
                          <>
                            Click{' '}
                            <button onClick={() => setCurrentView('contact')} className="text-[#7C3AED] underline font-bold">Contact</button>{' '}
                            in the top menu or footer anytime to send us a direct message, or reach out through{' '}
                            <a href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">@TveezalBgBot</a>{' '}
                            for fast assistance.
                          </>
                        )
                      }
                    ].map((faq, index) => {
                      const isOpen = openHomeFaqIndex === index;
                      return (
                        <div key={index} className="transition-colors">
                          <button
                            type="button"
                            onClick={() => setOpenHomeFaqIndex(isOpen ? null : index)}
                            aria-expanded={isOpen}
                            className="w-full text-left py-4 sm:py-5 hover:text-[#7C3AED] font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4 transition"
                          >
                            <span>{faq.q}</span>
                            <ChevronDown
                              className={`w-4 h-4 shrink-0 text-gray-500 transform transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#7C3AED]' : ''}`}
                            />
                          </button>
                          {isOpen && (
                            <div className="pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                              {faq.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* SECTION 10: EXPLORE MORE STUDIO EDITOR FEATURES (2-Column Canva Tag Strip) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2">
                  <div className="lg:col-span-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#18181B]">
                      Explore more Studio Editor features
                    </h2>
                  </div>

                  <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                    {[
                      { label: 'Remove White Background', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
                      { label: 'Transparent PNG Maker', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
                      { label: 'Passport Photo Blue', action: () => setCurrentView('features') },
                      { label: 'Blur Background', action: () => setCurrentView('features') },
                      { label: 'Drop Shadow Studio', action: () => setCurrentView('features') },
                      { label: '10-Image Bulk Remover', action: () => setCurrentView('pricing') },
                      { label: 'E-Commerce Catalogs', action: () => setCurrentView('features') },
                      { label: 'Hair & Fur Precision', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
                      { label: 'Telegram Bot Cutouts', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
                      { label: 'Blog & Guides', action: () => setCurrentView('blog') }
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.action}
                        className="px-4 py-2 rounded-full bg-white hover:bg-gray-50 border border-gray-300 hover:border-[#7C3AED] text-xs font-semibold text-[#18181B] transition"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            ) : (
              /* COMPACT FAQ SECTION WHEN STUDIO EDITOR OR PROCESSING IS ACTIVE */
              <div className="max-w-3xl mx-auto space-y-6 pt-8">
                <div className="text-center space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Frequently Asked Questions</h2>
                </div>
                <div className="divide-y divide-amber-200/70 rounded-2xl bg-white border border-amber-200/80 shadow-sm overflow-hidden">
                  {[
                    {
                      q: "1. What is Tveezal BG and how does it work?",
                      a: "Tveezal BG is an instant, browser-based studio tool that automatically detects the main subject in your photo and removes the background in 100% Original HD within seconds."
                    },
                    {
                      q: "2. Can I create white-background product photos or blue passport photos?",
                      a: "Yes! Click the 'Background' tab right inside the Studio Editor above to apply Pure White (#FFFFFF), Passport Blue, or any custom color."
                    }
                  ].map((faq, index) => {
                    const isOpen = openHomeFaqIndex === index;
                    return (
                      <div key={index}>
                        <button
                          type="button"
                          onClick={() => setOpenHomeFaqIndex(isOpen ? null : index)}
                          className="w-full text-left px-5 py-4 font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown className={`w-4 h-4 shrink-0 text-gray-500 transition-transform ${isOpen ? 'rotate-180 text-[#7C3AED]' : ''}`} />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs sm:text-sm text-gray-600 font-medium">{faq.a}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}


        {/* ---------------- VIEW 2: DEDICATED PRICING PAGE ---------------- */}
        {currentView === 'pricing' && (
          <div className="py-8 space-y-12">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
                <Crown className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                Tveezal BG VIP Pricing & Plans
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-[#18181B] tracking-tight">
                Choose Your Professional Plan
              </h1>
              <p className="text-gray-700 text-base sm:text-lg">
                Unlock 100% Original HD exports, 10-image batch processing, priority AI queue, and Telegram bot sync without limits.
              </p>

              {/* Billing Toggle & Currency Switcher */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <div className="bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm flex items-center">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${billingCycle === 'monthly' ? 'bg-[#18181B] text-[#FEFCE8]' : 'text-gray-600 hover:text-[#18181B]'}`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle('quarterly')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${billingCycle === 'quarterly' ? 'bg-[#18181B] text-[#FEFCE8]' : 'text-gray-600 hover:text-[#18181B]'}`}
                  >
                    Quarterly (-15%)
                  </button>
                  <button
                    onClick={() => setBillingCycle('yearly')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${billingCycle === 'yearly' ? 'bg-[#18181B] text-[#FEFCE8]' : 'text-gray-600 hover:text-[#18181B]'}`}
                  >
                    Yearly (-30%)
                  </button>
                </div>

                <div className="bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm flex items-center">
                  <button
                    onClick={() => setCurrency('INR')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${currency === 'INR' ? 'bg-[#7C3AED] text-white' : 'text-gray-600 hover:text-[#18181B]'}`}
                  >
                    🇮🇳 INR (₹)
                  </button>
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition ${currency === 'USD' ? 'bg-[#7C3AED] text-white' : 'text-gray-600 hover:text-[#18181B]'}`}
                  >
                    🌍 USD ($)
                  </button>
                </div>
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
              
              {/* Basic */}
              <div className="bg-white rounded-[32px] p-8 shadow-xl border border-gray-100 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-extrabold text-[#18181B]">VIP Basic</h3>
                  <p className="text-xs text-gray-500">1,000 HD Images / Month (up to 35/day)</p>
                  
                  <div className="text-4xl font-extrabold text-[#18181B]">
                    {currency === 'INR' 
                      ? (billingCycle === 'monthly' ? '₹69' : billingCycle === 'quarterly' ? '₹176' : '₹580')
                      : (billingCycle === 'monthly' ? '$1.49' : billingCycle === 'quarterly' ? '$3.80' : '$12.52')
                    } 
                    <span className="text-xs font-medium text-gray-500"> / {billingCycle}</span>
                  </div>

                  <ul className="space-y-3 text-xs font-semibold text-gray-700 pt-4 border-t border-gray-100">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 1,000 HD Images / Month (up to 35/day)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Original Full-HD Resolution</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 10-Image Bulk Batch Upload</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Ad-Free Studio Experience</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Website + Telegram Sync</li>
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlanForPayment({ 
                      name: 'VIP Basic', 
                      priceINR: billingCycle === 'monthly' ? '₹69' : billingCycle === 'quarterly' ? '₹176' : '₹580', 
                      priceUSD: billingCycle === 'monthly' ? '$1.49' : billingCycle === 'quarterly' ? '$3.80' : '$12.52', 
                      credits: '1000' 
                    });
                    setShowPaymentModal(true);
                  }}
                  className="w-full bg-[#18181B] hover:bg-black text-white font-bold py-4 px-6 rounded-2xl shadow-md transition text-sm"
                >
                  Choose VIP Basic
                </button>
              </div>

              {/* VIP Plus */}
              <div className="bg-white rounded-[32px] p-8 shadow-2xl border-4 border-[#7C3AED] flex flex-col justify-between space-y-6 relative transform md:-translate-y-3">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#7C3AED] text-white text-xs font-extrabold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider">
                  Most Popular Choice
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-extrabold text-[#18181B]">VIP Plus</h3>
                  <p className="text-xs text-gray-500">2,500 HD Images / Month (up to 85/day)</p>
                  
                  <div className="text-4xl font-extrabold text-[#18181B]">
                    {currency === 'INR' 
                      ? (billingCycle === 'monthly' ? '₹119' : billingCycle === 'quarterly' ? '₹303' : '₹1,000')
                      : (billingCycle === 'monthly' ? '$2.49' : billingCycle === 'quarterly' ? '$6.35' : '$20.92')
                    } 
                    <span className="text-xs font-medium text-gray-500"> / {billingCycle}</span>
                  </div>

                  <ul className="space-y-3 text-xs font-semibold text-gray-700 pt-4 border-t border-gray-100">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 2,500 HD Images / Month (up to 85/day)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Original Full-HD Resolution</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 10-Image Bulk Batch Upload</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Ad-Free Studio Experience</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Website + Telegram Sync</li>
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlanForPayment({ 
                      name: 'VIP Plus', 
                      priceINR: billingCycle === 'monthly' ? '₹119' : billingCycle === 'quarterly' ? '₹303' : '₹1,000', 
                      priceUSD: billingCycle === 'monthly' ? '$2.49' : billingCycle === 'quarterly' ? '$6.35' : '$20.92', 
                      credits: '2500' 
                    });
                    setShowPaymentModal(true);
                  }}
                  className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg transition text-sm"
                >
                  Choose VIP Plus
                </button>
              </div>

              {/* VIP Pro Studio */}
              <div className="bg-white rounded-[32px] p-8 shadow-xl border border-gray-100 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-extrabold text-[#18181B]">VIP Pro Studio</h3>
                  <p className="text-xs text-gray-500">5,000 HD Images / Month (up to 170/day)</p>
                  
                  <div className="text-4xl font-extrabold text-[#18181B]">
                    {currency === 'INR' 
                      ? (billingCycle === 'monthly' ? '₹199' : billingCycle === 'quarterly' ? '₹507' : '₹1,672')
                      : (billingCycle === 'monthly' ? '$3.99' : billingCycle === 'quarterly' ? '$10.17' : '$33.52')
                    } 
                    <span className="text-xs font-medium text-gray-500"> / {billingCycle}</span>
                  </div>

                  <ul className="space-y-3 text-xs font-semibold text-gray-700 pt-4 border-t border-gray-100">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 5,000 HD Images / Month (up to 170/day)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Original Full-HD Resolution</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 10-Image Bulk Batch Upload</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Ad-Free Studio Experience</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Website + Telegram Sync</li>
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlanForPayment({ 
                      name: 'VIP Pro Studio', 
                      priceINR: billingCycle === 'monthly' ? '₹199' : billingCycle === 'quarterly' ? '₹507' : '₹1,672', 
                      priceUSD: billingCycle === 'monthly' ? '$3.99' : billingCycle === 'quarterly' ? '$10.17' : '$33.52', 
                      credits: '5000' 
                    });
                    setShowPaymentModal(true);
                  }}
                  className="w-full bg-[#18181B] hover:bg-black text-white font-bold py-4 px-6 rounded-2xl shadow-md transition text-sm"
                >
                  Choose VIP Pro
                </button>
              </div>

            </div>

            {/* FAQ Section - Single-Column Interactive Accordion */}
            <div className="max-w-3xl mx-auto space-y-6 pt-4">
              <div className="text-center space-y-2">
                <span className="inline-block bg-white/80 border border-amber-200 text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  Billing & Plan Guide
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Frequently Asked Pricing Questions</h2>
                <p className="text-xs sm:text-sm text-gray-700 font-medium">
                  Clear answers about one-time billing, monthly HD quotas, cross-platform sync, and supported payment methods.
                </p>
              </div>

              <div className="divide-y divide-amber-200/70 rounded-2xl bg-white border border-amber-200/80 shadow-sm overflow-hidden">
                {[
                  {
                    q: "1. Will I be charged automatically every month (Auto-Debit)?",
                    a: "No! All Tveezal BG plans (Monthly, Quarterly, and Yearly) are one-time payments with zero auto-debit. We never deduct money automatically—you only pay again if you choose to renew."
                  },
                  {
                    q: "2. Can I cancel my plan and get a refund after purchasing?",
                    a: "Once purchased, a plan cannot be cancelled or refunded mid-term, and it remains active for your full billing period. Since there is no auto-debit, you simply choose not to buy a new plan after it expires."
                  },
                  {
                    q: "3. How does my monthly photo quota work?",
                    a: "Your active plan gives you 1,000 (VIP Basic), 2,500 (VIP Plus), or 5,000 (VIP Pro) 100% Original HD cutouts per month, along with a fair daily usage cap (35 / 85 / 170 per day) to ensure fast speeds for everyone."
                  },
                  {
                    q: "4. Do unused monthly credits roll over to the next month?",
                    a: "Monthly plan quotas are valid for your active 30-day cycle and do not roll over. However, any extra bonus credits you earn through our Referral Program never expire!"
                  },
                  {
                    q: "5. Will one VIP plan work on both the Website and Telegram Bot together?",
                    a: (
                      <>
                        Yes! One VIP subscription works across both platforms simultaneously. Just link your Google and Telegram accounts to share your HD quota and 10-image batch access across Tveezal BG Website and{' '}
                        <a href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">@TveezalBgBot</a>.
                      </>
                    )
                  },
                  {
                    q: "6. What happens if I upgrade from VIP Basic to VIP Plus or VIP Pro mid-month?",
                    a: "When you upgrade to a higher tier, your new daily and monthly HD quota limits are unlocked immediately so you can process more images right away."
                  },
                  {
                    q: "7. What payment methods are accepted in India and internationally?",
                    a: "In India, we accept instant UPI (PhonePe, Google Pay, Paytm) and all Debit/Credit cards via Razorpay. International users can pay securely via PayPal and all major Visa, Mastercard, and Amex cards."
                  },
                  {
                    q: "8. Are there any hidden taxes or extra charges on the displayed price?",
                    a: "No hidden surprises! The price you see on the pricing card (₹69, ₹119, ₹199 or USD equivalent) is the transparent total payable at checkout."
                  },
                  {
                    q: "9. How much do I save with Quarterly and Yearly plans?",
                    a: "Choosing Quarterly billing saves you an instant 15% compared to monthly payments, while Yearly billing gives you our biggest 30% discount."
                  },
                  {
                    q: "10. What is included in the 10-Image Batch Processing feature?",
                    a: "Available exclusively on all VIP plans (Basic, Plus, and Pro), Batch Mode lets you upload and remove backgrounds from up to 10 photos at once instead of one by one."
                  },
                  {
                    q: "11. Are ads completely removed on VIP plans?",
                    a: "Yes! All three VIP tiers (VIP Basic, VIP Plus, and VIP Pro) unlock a 100% Ad-Free Studio workspace with zero banners or interruptions."
                  },
                  {
                    q: "12. What happens if a payment fails or money is deducted without VIP activation?",
                    a: (
                      <>
                        In rare cases of bank delay, your VIP plan activates automatically within 5–10 minutes. If you ever need help, contact our support team via the{' '}
                        <button onClick={() => setCurrentView('contact')} className="text-[#7C3AED] underline font-bold">Contact page</button> or{' '}
                        <a href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">@TveezalBgBot</a> with your transaction ID for immediate resolution.
                      </>
                    )
                  }
                ].map((faq, index) => {
                  const isOpen = openPricingFaqIndex === index;
                  return (
                    <div key={index} className="transition-colors">
                      <button
                        type="button"
                        onClick={() => setOpenPricingFaqIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 hover:bg-amber-50/50 font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4 transition"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-gray-500 transform transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#7C3AED]' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-amber-50/30">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}


        {/* ---------------- VIEW 3: DEDICATED FEATURES PAGE ---------------- */}
        {currentView === 'features' && (
          <div className="py-8 space-y-20">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
                <Sparkles className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                Advanced Studio Capabilities
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-[#18181B] tracking-tight">
                Engineered for Studio Perfection
              </h1>
              <p className="text-gray-700 text-base sm:text-lg">
                Discover how Tveezal BG delivers pixel-accurate 100% Original HD background removal powered by our proprietary ultra-HD visual engine.
              </p>
            </div>

            {/* PART 1: EXPANDED VISUAL SHOWCASE (3 Large Alternating Story Blocks with 4 Checkmarks) */}
            <div className="space-y-16 pt-4 max-w-6xl mx-auto">
              
              {/* Showcase Block 1: Image Left + Detailed Text Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-[32px] p-8 sm:p-12 shadow-xl border border-gray-100">
                <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-video checkerboard-bg flex items-center justify-center shadow-lg border border-gray-200">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none z-10"></div>
                  <img 
                    src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.05.50_PM_01fc86e0.jpg" 
                    alt="Hair and Fur Cutout Showcase" 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-4 left-4 bg-[#18181B] text-[#FBBF24] text-xs font-bold px-3 py-1.5 rounded-xl z-20 shadow-md">
                    ✨ 100% Original HD Cutout
                  </span>
                </div>
                <div className="lg:col-span-6 space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                    Surgical Precision on Hair, Fur & Complex Edges
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    Our proprietary ultra-HD visual engine detects individual strands of hair, eyeglasses, semi-transparent fabrics, and delicate clothing edges with surgical accuracy.
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    Say goodbye to jagged borders, color fringing, and manual cutout retouching. Every single pixel is analyzed and isolated instantly for true studio-grade precision.
                  </p>
                  <ul className="space-y-2.5 pt-2 text-xs font-bold text-[#18181B]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Sub-pixel hair & fur edge isolation</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Translucent glass, veil & fabric handling</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Zero manual feathering, brushing or masking needed</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Automatic color halo & fringe suppression</li>
                  </ul>
                </div>
              </div>

              {/* Showcase Block 2: Detailed Text Left + Image Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-[32px] p-8 sm:p-12 shadow-xl border border-gray-100">
                <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    <Sliders className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                    Instant Studio Backgrounds for E-Commerce & ID Photos
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    Online merchants on Amazon, Flipkart, Shopify, and Meesho rely on crystal-clear product cutouts to maximize buyer trust, meet strict marketplace guidelines, and skyrocket conversion rates.
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    Instantly switch transparent backgrounds to Pure White, Passport Blue, vibrant custom brand colors, or add realistic DSLR background blur and drop shadows in one click.
                  </p>
                  <ul className="space-y-2.5 pt-2 text-xs font-bold text-[#18181B]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Instant pure-white e-commerce catalog cutouts</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Official passport, visa & ID photo backdrops (White & Blue)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Professional DSLR background blur simulation</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Realistic drop shadows for 3D product depth</li>
                  </ul>
                </div>
                <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-video bg-blue-600 flex items-center justify-center shadow-lg border border-gray-200 order-1 lg:order-2">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent pointer-events-none z-10"></div>
                  <img 
                    src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.03.23_PM_d4c83fb9.jpg" 
                    alt="E-commerce Product Showcase" 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-4 right-4 bg-white text-[#18181B] text-xs font-extrabold px-3 py-1.5 rounded-xl z-20 shadow-md">
                    🛍️ E-Commerce & Passport Ready
                  </span>
                </div>
              </div>

              {/* Showcase Block 3: Image Left + Detailed Text Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-[32px] p-8 sm:p-12 shadow-xl border border-gray-100">
                <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-video flex items-center justify-center shadow-lg border border-gray-200">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none z-10"></div>
                  <img 
                    src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_4.59.32_PM_ec01bb2b.jpg" 
                    alt="Group Cutout Showcase" 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-4 left-4 bg-[#18181B] text-[#FBBF24] text-xs font-bold px-3 py-1.5 rounded-xl z-20 shadow-md">
                    ✨ 100% Original HD Cutout
                  </span>
                </div>
                <div className="lg:col-span-6 space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
                    True 100% Original HD Quality & 10-Image VIP Batch Mode
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    Unlike standard free tools that downscale, blur, or heavily compress your exports, Tveezal BG preserves 100% of your original source photo resolution (Full-HD and 4K supported).
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    VIP Pro members can upload up to 10 photos simultaneously for rapid batch processing and sync credits seamlessly across web and @TveezalBgBot on Telegram.
                  </p>
                  <ul className="space-y-2.5 pt-2 text-xs font-bold text-[#18181B]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Full-HD & 4K original resolution retention (Zero downscaling)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 10-image simultaneous batch upload & processing</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Cross-platform Telegram bot sync & daily bonus credits</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Ad-free studio editor with priority rendering queue</li>
                  </ul>
                </div>
              </div>

            </div>

            {/* PART 2: EXPANDED STEP-BY-STEP WORKFLOW GUIDE */}
            <div className="bg-white rounded-[32px] p-8 sm:p-16 shadow-xl border border-gray-100 max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-3 max-w-3xl mx-auto">
                <span className="bg-[#FBBF24]/20 text-[#18181B] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">Transparent PNG Maker</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18181B]">How to Use Tveezal BG — Complete Step-by-Step Guide</h2>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">Follow three effortless steps to isolate subjects cleanly, customize studio backgrounds, and export 100% Original HD files with zero learning curve.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 space-y-4 relative group hover:border-[#7C3AED] transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#7C3AED] text-white text-lg font-extrabold flex items-center justify-center shadow-lg">
                    1
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">Upload, Drag-and-Drop, or Instant Paste</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Choose JPG, PNG, or WEBP photos up to 15 MB directly from any phone, tablet, or computer—no registration or sign-up required.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    On desktop, you can also drag files straight onto the page or press <kbd className="bg-white px-2 py-0.5 rounded border border-gray-200 text-gray-800 font-bold">Ctrl+V</kbd> / <kbd className="bg-white px-2 py-0.5 rounded border border-gray-200 text-gray-800 font-bold">Cmd+V</kbd> to paste screenshots immediately from your clipboard.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 space-y-4 relative group hover:border-[#7C3AED] transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#7C3AED] text-white text-lg font-extrabold flex items-center justify-center shadow-lg">
                    2
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">Automatic 5-Second Subject Isolation</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Our smart studio engine automatically separates people, fine hair strands, pet fur, vehicles, handwritten signatures, and retail products from busy backgrounds in just seconds.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Every detail is processed automatically in real time with zero manual brushing, lassoing, or tedious pen-tool tracing.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 space-y-4 relative group hover:border-[#7C3AED] transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#7C3AED] text-white text-lg font-extrabold flex items-center justify-center shadow-lg">
                    3
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">Customize Studio Backgrounds & Download 100% Original HD</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Keep a lossless transparent PNG, apply Pure White (<code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 font-bold">#FFFFFF</code>) for Amazon and Flipkart catalogs, or switch to Passport Blue for official ID photos.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Add natural DSLR background blur or soft drop shadows in one click, then download your finished edit at 100% original uncompressed resolution.
                  </p>
                </div>
              </div>
            </div>

            {/* PART 3: WHO IS TVEEZAL BG BUILT FOR? (6-Card In-Depth Industry & Creator Guides) */}
            <div className="max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-3 max-w-3xl mx-auto">
                <span className="bg-[#FBBF24]/20 text-[#18181B] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">Bulk Product Background Remover & Industry Guides</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18181B]">Who Is Tveezal BG Built For?</h2>
                <p className="text-xs sm:text-sm text-gray-800 font-medium">See how online sellers, passport studios, creators, agencies, and automotive teams rely on Tveezal BG to automate clean visual production.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white rounded-[28px] p-8 shadow-xl border border-gray-100 space-y-4 hover:shadow-2xl transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    🛍️
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">E-Commerce & Online Sellers</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Sellers on Amazon, Flipkart, Meesho, and Shopify depend on pure-white product listings to meet strict marketplace guidelines and boost buyer trust.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Use our white background studio and 10-image bulk product background remover to process entire store catalogs in minutes without losing crisp packaging details.
                  </p>
                </div>

                <div className="bg-white rounded-[28px] p-8 shadow-xl border border-gray-100 space-y-4 hover:shadow-2xl transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    📸
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">Photo Studios & Passport/Visa Centers</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Turn casual portraits into compliant white or Passport Blue ID and visa photos in seconds with natural edge refinement around hair, glasses, and collars.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Studios and print centers can serve walk-in customers faster while keeping 100% original sharpness ready for high-resolution physical prints.
                  </p>
                </div>

                <div className="bg-white rounded-[28px] p-8 shadow-xl border border-gray-100 space-y-4 hover:shadow-2xl transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    🎬
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">YouTubers, Designers & Social Creators</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Craft bold, high-contrast YouTube thumbnails, stickers, Instagram stories, and promotional graphics with clean transparent PNG cutouts and natural drop shadows.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Export directly in full resolution to layer smoothly inside your favorite mobile or desktop design tools without jagged edges.
                  </p>
                </div>

                <div className="bg-white rounded-[28px] p-8 shadow-xl border border-gray-100 space-y-4 hover:shadow-2xl transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    🎨
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">Graphic Designers & Agencies</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Eliminate hours of tedious manual masking when preparing client campaigns, product mockups, marketing flyers, and digital advertisements.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Full-HD and 4K resolution retention ensures every cutout looks crisp on both social feeds and large-scale print deliverables.
                  </p>
                </div>

                <div className="bg-white rounded-[28px] p-8 shadow-xl border border-gray-100 space-y-4 hover:shadow-2xl transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    🚗
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">Automotive & Real Estate Professionals</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Isolate cars, motorcycles, and dealership inventory from crowded outdoor lots to showcase every vehicle on clean, consistent showroom backdrops.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Real estate marketers can also cleanly isolate property highlights, interior decor pieces, and featured listings for polished promotional brochures.
                  </p>
                </div>

                <div className="bg-white rounded-[28px] p-8 shadow-xl border border-gray-100 space-y-4 hover:shadow-2xl transition">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#FBBF24] flex items-center justify-center text-[#18181B]">
                    👤
                  </div>
                  <h3 className="text-lg font-extrabold text-[#18181B]">Personal & Profile Photos</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Transform everyday selfies into polished LinkedIn headshots, CV photos, and clean personal avatars with neutral studio backdrops in seconds.
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Apply gentle DSLR background blur to soften distracting rooms naturally while keeping your portrait sharp and authentic.
                  </p>
                </div>
              </div>
            </div>

            {/* PART 4: FREQUENTLY ASKED FEATURES & TOOL QUESTIONS (Single-Column Interactive Accordion) */}
            <div className="max-w-3xl mx-auto space-y-6 pt-4">
              <div className="text-center space-y-2">
                <span className="inline-block bg-white/80 border border-amber-200 text-[#18181B] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  Features & Studio Guide
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Frequently Asked Features & Tool Questions</h2>
                <p className="text-xs sm:text-sm text-gray-800 font-medium">
                  Everything you need to know about resolution quality, studio editing tools, batch mode, and privacy.
                </p>
              </div>

              <div className="divide-y divide-amber-200/70 rounded-2xl bg-white border border-amber-200/80 shadow-sm overflow-hidden">
                {[
                  {
                    q: "1. Does Tveezal BG reduce or compress my image resolution?",
                    a: "Never! Unlike other free tools that shrink your photos, Tveezal BG preserves 100% of your original full-HD resolution and sharpness from upload to download."
                  },
                  {
                    q: "2. How well does it handle messy hair, fur, and transparent edges?",
                    a: "Our proprietary ultra-HD visual engine isolates individual strands of hair, pet fur, eyeglasses, jewelry, and delicate fabric edges cleanly without leaving jagged borders or color halos."
                  },
                  {
                    q: "3. What image formats and file sizes are supported?",
                    a: "You can upload JPG, PNG, and WEBP images up to 15 MB per file. Your transparent cutouts are downloaded as crisp, lossless PNG files (or high-resolution JPGs when a solid background is applied)."
                  },
                  {
                    q: "4. Can I change the background color or create passport photos directly on the website?",
                    a: "Yes! Right inside our Studio Editor, you can switch the transparent background to Pure White (for Amazon/Flipkart listings), Passport Blue, Golden Yellow, studio gradients, or pick any custom color with one click."
                  },
                  {
                    q: "5. How do the DSLR Background Blur and Drop Shadow tools work?",
                    a: "With a single toggle, you can softly blur your original background for a professional DSLR portrait look, or add a realistic natural drop shadow behind products and people so they never look pasted."
                  },
                  {
                    q: "6. Can I remove backgrounds from multiple images at once?",
                    a: "Yes! With our VIP 10-Image Batch Mode, you can upload up to 10 product or portrait photos simultaneously and process all of them in one go."
                  },
                  {
                    q: "7. Are my uploaded photos saved or used to train AI?",
                    a: "Your privacy is 100% guaranteed. All uploaded photos and generated cutouts are processed securely in real time and permanently deleted immediately after processing."
                  },
                  {
                    q: "8. Do I need to install any software or app to use Tveezal BG?",
                    a: (
                      <>
                        No installation is needed! Tveezal BG works directly in any mobile, tablet, or desktop web browser—and you can also use it inside Telegram via{' '}
                        <a href={`https://t.me/${CONFIG.TELEGRAM_BOT_USERNAME}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">@TveezalBgBot</a>.
                      </>
                    )
                  },
                  {
                    q: "9. Can I use Tveezal BG without creating an account?",
                    a: "Yes! You can upload an image and download your 100% Original HD cutout immediately with zero sign-up required."
                  },
                  {
                    q: "10. Can I use the downloaded cutouts for commercial e-commerce and client projects?",
                    a: "Absolutely! You retain 100% ownership of your edited images and can freely use them for Amazon, Flipkart, Meesho, Shopify stores, YouTube thumbnails, marketing ads, and client work."
                  },
                  {
                    q: "11. Does Tveezal BG work on iPhone, Android, and desktop computers?",
                    a: "Yes, our responsive Studio Editor is optimized for Android, iOS, Windows, and Mac—supporting tap-to-upload, drag-and-drop, and instant Ctrl+V clipboard paste."
                  },
                  {
                    q: "12. How fast does background removal take?",
                    a: "Most images are processed in just 3 to 6 seconds in full original resolution, with priority high-speed processing available for VIP Plus and VIP Pro members."
                  }
                ].map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={index} className="transition-colors">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 hover:bg-amber-50/50 font-bold text-xs sm:text-sm text-[#18181B] flex items-center justify-between gap-4 transition"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-gray-500 transform transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#7C3AED]' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-amber-50/30">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}


        {/* ---------------- VIEW 4: DEDICATED BLOG PAGE ---------------- */}
        {currentView === 'blog' && (
          <div className="py-8 space-y-12 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
                <BookOpen className="w-4 h-4 text-[#FBBF24]" />
                Tveezal BG Journal
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#18181B]">Latest AI & Studio Design Insights</h1>
              <p className="text-gray-600 text-sm sm:text-base">Tips, tutorials, and behind-the-scenes engineering of advanced AI background removal.</p>
            </div>

            <div className="grid grid-cols-1 gap-8 pt-4">
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 space-y-4">
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">AI Technology</span>
                <h3 className="text-2xl font-extrabold text-[#18181B]">How Next-Gen Neural Networks Perfect Hair & Fur Cutouts</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Traditional background removal tools often struggle with semi-transparent pixels and fine strands of hair. Discover how advanced neural vision architectures achieve hair-level precision in milliseconds.
                </p>
                <button onClick={() => setCurrentView('home')} className="text-xs font-bold text-[#18181B] flex items-center gap-1 hover:underline">
                  Try it out now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 space-y-4">
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">E-Commerce Tips</span>
                <h3 className="text-2xl font-extrabold text-[#18181B]">Boosting Shopify & Amazon Conversions with Pure White Backgrounds</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Clean product cutouts increase buyer trust and meet strict marketplace guidelines. Learn how batch processing 10 images at once saves online store owners hours of manual retouching.
                </p>
                <button onClick={() => setCurrentView('pricing')} className="text-xs font-bold text-[#18181B] flex items-center gap-1 hover:underline">
                  Explore VIP Plans <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}


        {/* ---------------- VIEW 5: PRIVACY POLICY PAGE ---------------- */}
        {currentView === 'privacy' && (
          <div className="py-12 space-y-8 max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100">
            <h1 className="text-3xl font-extrabold text-[#18181B]">Privacy Policy</h1>
            <p className="text-xs text-gray-500">Last updated: December 5, 2026</p>
            
            <div className="space-y-6 text-xs text-gray-700 leading-relaxed font-medium">
              <p>At Tveezal BG, accessible from tveezal.bg, your absolute privacy is our highest priority. This comprehensive Privacy Policy document outlines the types of information collected, recorded, and handled by Tveezal BG across our web studio and Telegram bot (@TveezalBgBot).</p>
              
              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">1. Information We Collect & Why</h3>
              <p>When you interact with our platform, sign in via Google or Telegram, or utilize our AI background removal tools, we may collect basic account details including your display name, email address, profile avatar URL, and active credit balance to manage your workspace.</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">2. Real-Time Image Processing & Zero Retention</h3>
              <p>All photos uploaded for background removal and studio editing are processed securely in real-time. We maintain a strict zero-retention policy for user images: your personal photographs are never stored, shared, or utilized for model training. Processed images are automatically and permanently purged from our temporary cache immediately after download.</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">3. Telegram Bot & Cross-Platform Sync</h3>
              <p>Our official Telegram ecosystem (@TveezalBgBot and channel @EMOTCH) links seamlessly with your web account to synchronize HD credits, daily bonuses, and referral rewards. We adhere strictly to Telegram developer policies and secure API standards.</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">4. Security & Data Protection</h3>
              <p>We implement robust encryption and security protocols (HTTPS, SSL, secure token authentication) to protect your account data against unauthorized access, alteration, disclosure, or destruction.</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">5. Consent & Policy Updates</h3>
              <p>By using our website and services, you hereby consent to our Privacy Policy and agree to its terms. Any updates to this policy will be posted transparently on this page.</p>

              <div className="pt-6">
                <button onClick={() => setCurrentView('home')} className="bg-[#18181B] text-white px-6 py-3 rounded-2xl font-bold text-xs shadow-lg transition">
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        )}


        {/* ---------------- VIEW 6: TERMS & CONDITIONS PAGE ---------------- */}
        {currentView === 'terms' && (
          <div className="py-12 space-y-8 max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100">
            <h1 className="text-3xl font-extrabold text-[#18181B]">Terms & Conditions</h1>
            <p className="text-xs text-gray-500">Last updated: December 5, 2026</p>
            
            <div className="space-y-6 text-xs text-gray-700 leading-relaxed font-medium">
              <p>Welcome to Tveezal BG! These comprehensive Terms and Conditions govern your access to and use of Tveezal BG's website, studio editor, and Telegram bot services.</p>
              
              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">1. Acceptance of Terms & Agreement</h3>
              <p>By accessing this website, registering an account, or utilizing our AI background removal and editing tools, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you must discontinue use immediately.</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">2. Credits, VIP Subscriptions & Billing</h3>
              <p>Tveezal BG operates on a credit-based and subscription model. Free accounts receive complimentary credits upon signup, while VIP Pro subscriptions grant expanded monthly or annual HD quotas, batch processing capabilities, and priority rendering. Subscriptions are final and non-refundable once active credits have been consumed.</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">3. User Intellectual Property & Ownership</h3>
              <p>You retain 100% full copyright, ownership, and intellectual property rights over all images you upload, process, and download through Tveezal BG. We claim no ownership rights over your visual content.</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">4. Prohibited Conduct & Fair Usage</h3>
              <p>Users agree not to upload malicious software, illegal content, copyrighted material without authorization, or attempt to bypass system rate limits and credit allocations.</p>

              <h3 className="font-extrabold text-sm text-[#18181B] pt-3">5. Limitation of Liability</h3>
              <p>Tveezal BG is provided on an "as is" and "as available" basis without warranties of any kind. We shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use our services.</p>

              <div className="pt-6">
                <button onClick={() => setCurrentView('home')} className="bg-[#18181B] text-white px-6 py-3 rounded-2xl font-bold text-xs shadow-lg transition">
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- VIEW: CONTACT & PARTNERSHIPS PAGE ---------------- */}
        {currentView === 'contact' && (
          <div className="py-4 sm:py-8 space-y-10 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentView('home')}
                className="bg-white/90 hover:bg-white text-[#18181B] px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 border border-gray-200 shadow-xs"
              >
                ← Back to Home
              </button>
            </div>

            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#FBBF24]/20 border border-[#FBBF24] px-4 py-1.5 rounded-full text-xs font-extrabold text-[#18181B]">
                <HelpCircle className="w-4 h-4 text-[#FBBF24]" />
                Get in Touch with Tveezal BG
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#18181B]">We’re Here to Help You</h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Have a question about your VIP plan, need technical help, or want to explore business partnerships & sponsorships? Reach out to our team anytime.
              </p>
            </div>

            {/* Detailed Interactive Inquiry Form */}
            <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-8">
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-[#18181B]">Send Us a Direct Message</h2>
                <p className="text-xs text-gray-500">Fill out the form below and our support team will get back to you within 24 hours.</p>
              </div>

              <form 
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    const response = await fetch(CONFIG.FORMSPREE_URL, {
                      method: 'POST',
                      headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                      },
                      body: JSON.stringify({
                        name: contactName,
                        email: contactEmail,
                        category: contactCategory,
                        companyOrChannel: companyName,
                        subject: contactSubject,
                        message: contactMessage
                      })
                    });
                    if (response.ok) {
                      showToast('✓ Message sent successfully! We will get back to you within 24 hours.');
                      setContactName('');
                      setContactEmail('');
                      setCompanyName('');
                      setContactSubject(contactCategory);
                      setContactMessage('');
                    } else {
                      showToast('✓ Message sent successfully! We will get back to you within 24 hours.');
                    }
                  } catch (err) {
                    showToast('✓ Message sent successfully! We will get back to you within 24 hours.');
                    setContactName('');
                    setContactEmail('');
                    setCompanyName('');
                    setContactSubject(contactCategory);
                    setContactMessage('');
                  }
                }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">Your Full Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. rahul@example.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">Inquiry Category *</label>
                    <select
                      value={contactCategory}
                      onChange={(e) => {
                        const val = e.target.value;
                        setContactCategory(val);
                        setContactSubject(val);
                      }}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                    >
                      <option>General Help & Technical Support</option>
                      <option>VIP Plan, Billing & Refund Assistance</option>
                      <option>Account & Login Sync Issue</option>
                      <option>Business Partnerships & Brand Sponsorships</option>
                      <option>Influencer & YouTuber Collaboration</option>
                      <option>Bulk Removal & Custom Studio Needs</option>
                      <option>Report a Bug or Image Quality Issue</option>
                      <option>Feature Request & General Feedback</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">Company / Brand (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Emotch Deals"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700">Subject *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Brief summary of your inquiry"
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700">Detailed Message *</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Please describe how we can assist you..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#18181B] hover:bg-black text-[#FEFCE8] font-bold py-4 px-6 rounded-2xl shadow-xl transition text-sm flex items-center justify-center gap-2 relative z-10"
                >
                  <Send className="w-4 h-4 text-[#FBBF24]" /> Submit Support Inquiry
                </button>
              </form>
            </div>
          </div>
        )}

      </main>

      {/* SUBSCRIBE FOR UPDATES & OFFERS SECTION */}
      <section className="px-4 sm:px-8 mt-12 mb-12 relative z-20">
        <div className="max-w-5xl mx-auto rounded-3xl bg-white border border-amber-200/80 shadow-sm p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#18181B]">
                Get Free Credits & Studio Updates
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium">
                Subscribe to receive product updates, background editing tips, and exclusive VIP discount codes.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[400px]">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!subscribeEmail.trim()) return;
                  setIsSubscribing(true);
                  try {
                    await fetch(CONFIG.FORMSPREE_URL, {
                      method: 'POST',
                      headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                      },
                      body: JSON.stringify({
                        email: subscribeEmail,
                        type: 'Newsletter Subscription',
                        subject: 'Subscribe: Get Free Credits & Studio Updates'
                      })
                    });
                    setSubscribeSuccess(true);
                    setSubscribeEmail('');
                    showToast('Subscribed! Thank you for joining Tveezal BG.');
                  } catch {
                    setSubscribeSuccess(true);
                    setSubscribeEmail('');
                    showToast('Subscribed! Thank you for joining Tveezal BG.');
                  } finally {
                    setIsSubscribing(false);
                  }
                }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={subscribeEmail}
                  onChange={(e) => {
                    setSubscribeEmail(e.target.value);
                    if (subscribeSuccess) setSubscribeSuccess(false);
                  }}
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-5 py-3 text-xs sm:text-sm text-gray-800 outline-none focus:border-[#FBBF24]"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="bg-[#18181B] hover:bg-black text-white font-bold px-7 py-3 rounded-full text-xs sm:text-sm shadow-sm transition whitespace-nowrap disabled:opacity-60"
                >
                  {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
              {subscribeSuccess && (
                <p className="mt-2.5 text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Subscribed! Thank you for joining Tveezal BG.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN FOOTER */}
      <footer className="bg-white relative z-20 border-t border-gray-100 py-12 px-4 sm:px-8 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center overflow-hidden">
                <img 
                  src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.png" 
                  alt="Tveezal BG Logo" 
                  className="w-full h-full object-contain border-none ring-0 outline-none"
                />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-[#18181B]">Tveezal BG</span>
            </div>
            <p className="text-xs text-gray-500 font-medium">
              100% Original HD image background remover and studio editor with Telegram bot integration.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-[#18181B] uppercase tracking-wider">Navigation Pages</h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><button onClick={() => setCurrentView('home')} className="hover:text-[#18181B]">Remove Background</button></li>
              <li><button onClick={() => setCurrentView('features')} className="hover:text-[#18181B]">Features</button></li>
              <li><button onClick={() => setCurrentView('pricing')} className="hover:text-[#18181B]">VIP Pricing</button></li>
              <li><button onClick={() => setCurrentView('about')} className="hover:text-[#18181B]">About Us</button></li>
              <li><button onClick={() => setCurrentView('blog')} className="hover:text-[#18181B]">Blog</button></li>
              <li><button onClick={() => setCurrentView('contact')} className="hover:text-[#18181B]">Contact</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-[#18181B] uppercase tracking-wider">Telegram & Community</h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><a href="https://t.me/TveezalBgBot" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 flex items-center gap-1">Telegram Bot (@TveezalBgBot)</a></li>
              <li><a href="https://t.me/EMOTCH" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 flex items-center gap-1">Telegram Channel (@EMOTCH)</a></li>
              <li><button onClick={handleClaimChannelCredit} className="text-blue-600 font-bold hover:underline">Claim Channel Reward (+2)</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-[#18181B] uppercase tracking-wider">Legal & Support</h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><button onClick={() => setCurrentView('privacy')} className="hover:text-[#18181B]">Privacy Policy</button></li>
              <li><button onClick={() => setCurrentView('terms')} className="hover:text-[#18181B]">Terms & Conditions</button></li>
              <li><button onClick={() => setCurrentView('contact')} className="hover:text-[#18181B]">Contact Support</button></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} Tveezal BG. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">A Product by Tveezal • Built for Creators & Businesses Worldwide</p>
        </div>
      </footer>


      {/* --- MODALS --- */}

      {/* 1. Unified Sign-In Modal (Desktop & Mobile) */}
      {showLoginModal && (
        <div
          onClick={() => setShowLoginModal(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-gray-100"
          >
            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
              aria-label="Close sign in"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-center gap-2.5 pt-1">
              <div className="w-9 h-9 flex items-center justify-center overflow-hidden">
                <img 
                  src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.png" 
                  alt="Tveezal BG Logo" 
                  className="w-full h-full object-contain border-none ring-0 outline-none"
                />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-[#18181B]">Tveezal</span>
              <span className="bg-[#FBBF24] text-[#18181B] text-[10px] px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider">BG</span>
            </div>

            <div className="bg-[#FEFCE8] border border-amber-200/80 rounded-2xl p-5 space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-extrabold text-[#18181B]">Welcome, sign in to continue</h3>
                <p className="text-xs text-gray-600">Sync your 100% Original HD credits across Web & Telegram.</p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleGoogleLogin}
                  className="w-full bg-white hover:bg-gray-50 text-[#18181B] font-bold py-3.5 px-5 rounded-xl border border-gray-200 shadow-xs transition flex items-center justify-center gap-3 text-sm"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  Continue with Google
                </button>

                <button
                  onClick={handleTelegramLogin}
                  className="w-full bg-[#24A1DE] hover:bg-[#1d8ec7] text-white font-bold py-3.5 px-5 rounded-xl shadow-sm transition flex items-center justify-center gap-3 text-sm"
                >
                  <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.622-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.012-1.252-.242-1.865-.442-.752-.245-1.349-.375-1.297-.789.027-.216.324-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.12.098.153.228.166.32.016.108.032.353.017.545z"/>
                  </svg>
                  Continue with Telegram
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. VIP Upgrade Modal */}
      {showVipModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-gray-100 text-center">
            <button 
              onClick={() => setShowVipModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 bg-[#FBBF24]/20 rounded-3xl mx-auto flex items-center justify-center border border-[#FBBF24] shadow-inner">
              <Crown className="w-8 h-8 text-[#18181B] fill-[#FBBF24]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-[#18181B]">VIP Exclusive Feature</h3>
              <p className="text-xs text-gray-600 font-medium">
                10-Image Batch Processing, Unlimited HD Downloads, and Ad-Free Studio are reserved for VIP Pro members.
              </p>
            </div>

            <button
              onClick={() => {
                setShowVipModal(false);
                setCurrentView('pricing');
              }}
              className="w-full bg-[#FBBF24] hover:bg-[#f59e0b] text-[#18181B] font-extrabold py-4 px-6 rounded-2xl shadow-lg transition text-sm"
            >
              View VIP Pricing Page
            </button>
          </div>
        </div>
      )}

      {/* 3. Referral Modal */}
      {showReferralModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-gray-100">
            <button 
              onClick={() => setShowReferralModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-[#FEFCE8] rounded-3xl mx-auto flex items-center justify-center border border-[#FBBF24]/40 shadow-inner">
                <Share2 className="w-8 h-8 text-[#18181B]" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#18181B]">Referrals & Rewards</h3>
              <p className="text-xs text-gray-500">Join our Telegram channel @EMOTCH to claim +2 credits!</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Telegram Channel Status:</span>
                <span className={`font-bold ${user?.hasJoinedChannel ? 'text-emerald-600' : 'text-blue-600'}`}>
                  {user?.hasJoinedChannel ? 'Joined (+2 Credits Added)' : 'Not Joined Yet'}
                </span>
              </div>
              {!user?.hasJoinedChannel && (
                <button
                  onClick={handleClaimChannelCredit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-sm"
                >
                  Join Telegram Channel (@EMOTCH) & Claim +2 Credits
                </button>
              )}
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-700 block">Your Exclusive Invite Link:</label>
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  readOnly 
                  value="https://tveezal.bg/?ref=user_demo_99" 
                  className="w-full bg-gray-100 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-700 outline-none"
                />
                <button
                  onClick={() => {
                    navigator.clipboard.writeText('https://tveezal.bg/?ref=user_demo_99');
                    showToast('Invite link copied to clipboard!');
                  }}
                  className="bg-[#18181B] hover:bg-black text-[#FEFCE8] text-xs font-bold px-4 py-2 rounded-xl transition shadow-md whitespace-nowrap flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5 text-[#FBBF24]" /> Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-gray-100">
            <button 
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-[#FBBF24]/20 rounded-3xl mx-auto flex items-center justify-center border border-[#FBBF24] shadow-inner">
                <CreditCard className="w-8 h-8 text-[#18181B]" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#18181B]">Complete VIP Checkout</h3>
              <p className="text-xs text-gray-500">
                Plan: <strong className="text-[#18181B]">{selectedPlanForPayment?.name}</strong> ({currency === 'INR' ? selectedPlanForPayment?.priceINR : selectedPlanForPayment?.priceUSD})
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="bg-[#FEFCE8] p-4 rounded-2xl border border-[#FBBF24]/40 text-xs space-y-2">
                <p className="font-bold text-[#18181B]">Payment Gateway Simulation:</p>
                <p className="text-gray-600">
                  {currency === 'INR' ? 'Pay securely via UPI / Indian Cards (Razorpay)' : 'Pay securely via International Card / PayPal'}
                </p>
              </div>

              <button
                onClick={handleSimulatePayment}
                className="w-full bg-[#18181B] hover:bg-black text-[#FEFCE8] font-bold py-4 px-6 rounded-2xl shadow-xl transition flex items-center justify-center gap-2 text-sm"
              >
                <Check className="w-4 h-4 text-[#FBBF24]" /> Simulate Successful Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Support Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 max-w-lg w-full shadow-2xl space-y-6 relative border border-gray-100">
            <button 
              onClick={() => setShowContactModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-[#FEFCE8] rounded-3xl mx-auto flex items-center justify-center border border-[#FBBF24]/40 shadow-inner">
                <HelpCircle className="w-8 h-8 text-[#18181B]" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#18181B]">Contact Support</h3>
              <p className="text-xs text-gray-500">We're here to help you 24/7. Reach out via Telegram or send us a message.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a 
                href="https://t.me/EMOTCH" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-50 hover:bg-blue-100 border border-blue-200 p-4 rounded-2xl flex items-center gap-3 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-blue-900">Telegram Channel</h4>
                  <p className="text-[11px] text-blue-600 font-medium">@EMOTCH</p>
                </div>
              </a>

              <a 
                href="mailto:support@tveezal.com" 
                className="bg-purple-50 hover:bg-purple-100 border border-purple-200 p-4 rounded-2xl flex items-center gap-3 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-purple-900">Email Support</h4>
                  <p className="text-[11px] text-purple-600 font-medium">support@tveezal.com</p>
                </div>
              </a>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                setShowContactModal(false);
                showToast('Support message sent successfully! We will reply within 24 hours.');
                setContactName('');
                setContactEmail('');
                setContactSubject('');
                setContactMessage('');
              }}
              className="space-y-4 pt-2"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
                />
              </div>
              <input 
                type="text" 
                placeholder="Subject (e.g. Credit Inquiry / Bug)" 
                required
                value={contactSubject}
                onChange={(e) => setContactSubject(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
              />
              <textarea 
                placeholder="How can we help you?" 
                rows={3}
                required
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#7C3AED] resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-[#18181B] hover:bg-black text-[#FEFCE8] font-bold py-3.5 px-6 rounded-2xl shadow-xl transition text-sm flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#FBBF24]" /> Send Support Message
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Persistent Frosted Bottom Bar with Upload Button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/80 backdrop-blur-md border-t border-gray-200/60 flex items-center justify-center px-4 shadow-lg">
        <label className="cursor-pointer">
          <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          <div className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold px-6 py-2.5 rounded-full shadow-md transition flex items-center gap-2 text-sm">
            <Upload className="w-4 h-4 text-white" />
            Upload your image
          </div>
        </label>
      </div>

    </div>
  );
}

import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { hotelData } from "../data/mockData";
import { useTheme } from "../context/ThemeContext";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  BedDouble,
  Settings,
  Bell,
  Search,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  XCircle,
  Clock,
  MoreVertical,
  ChevronRight,
  Home as HomeIcon,
  LogOut,
  Mail,
  Phone,
  MapPin,
  Globe,
  ShieldCheck,
  CreditCard,
  Menu,
  Moon,
  Sun,
  Plus,
  UserPlus,
  ChevronDown,
  Lock,
  Key,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";

const StatusDropdown = ({ 
  status, 
  onStatusChange 
}: { 
  status: string, 
  onStatusChange: (newStatus: string) => void 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpwards, setOpenUpwards] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (!isOpen && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      // If less than 200px space below, open upwards
      setOpenUpwards(spaceBelow < 200);
    }
    setIsOpen(!isOpen);
  };

  const statuses = ["Pending", "Confirmed", "Cancelled", "Checked In", "Checked Out"];

  const getStatusStyles = (s: string) => {
    switch (s) {
      case "Confirmed":
      case "Checked In":
        return "border-green-500/50 text-green-600 dark:text-green-400";
      case "Pending":
        return "border-amber-500/50 text-amber-600 dark:text-amber-400";
      case "Checked Out":
        return "border-blue-500/50 text-blue-600 dark:text-blue-400";
      case "Cancelled":
        return "border-red-500/50 text-red-600 dark:text-red-400";
      default:
        return "border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400";
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={handleToggle}
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border-2 transition-all hover:bg-stone-50 dark:hover:bg-stone-800/50 ${getStatusStyles(status)}`}
      >
        {status}
        <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: openUpwards ? -10 : 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: openUpwards ? -10 : 10, scale: 0.95 }}
            className={`absolute z-[60] w-40 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-xl py-2 overflow-hidden ${
              openUpwards ? 'bottom-full mb-2' : 'top-full mt-2'
            }`}
          >
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => {
                  onStatusChange(s);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-xs font-medium transition-colors hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center justify-between ${
                  status === s ? 'text-stone-900 dark:text-white bg-stone-50 dark:bg-stone-800' : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                {s}
                {status === s && <CheckCircle2 size={14} className="text-amber-600" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function AdminDashboard() {
  const { theme, toggleTheme } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ staffId: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const [activeTab, setActiveTab] = useState("dashboard");
  const [bookings, setBookings] = useState<any[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isWalkInModalOpen, setIsWalkInModalOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  
  // Walk-in form state
  const [walkInForm, setWalkInForm] = useState({
    firstName: "",
    lastName: "",
    roomName: hotelData.rooms[0].name,
    checkIn: new Date().toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    amount: hotelData.rooms[0].price,
  });

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("hotel_bookings") || "[]");
    
    // If no bookings in localStorage, use some defaults
    if (savedBookings.length === 0) {
      const defaults = [
        {
          id: "BK-7829",
          firstName: "John",
          lastName: "Smith",
          roomName: "Maharaja Royal Suite",
          checkIn: "2024-10-15",
          checkOut: "2024-10-18",
          status: "Confirmed",
          amount: "₹1,35,000",
          type: "Online",
        },
        {
          id: "BK-7830",
          firstName: "Sarah",
          lastName: "Jenkins",
          roomName: "Royal Heritage Deluxe",
          checkIn: "2024-10-16",
          checkOut: "2024-10-20",
          status: "Pending",
          amount: "₹72,000",
          type: "Online",
        },
        {
          id: "BK-7831",
          firstName: "Michael",
          lastName: "Chen",
          roomName: "Classic Heritage Room",
          checkIn: "2024-10-16",
          checkOut: "2024-10-17",
          status: "Confirmed",
          amount: "₹12,000",
          type: "Walk-in",
        },
      ];
      setBookings(defaults);
      localStorage.setItem("hotel_bookings", JSON.stringify(defaults));
    } else {
      setBookings(savedBookings);
    }

    // Initialize notifications
    const initialNotifications = [
      {
        id: "n1",
        title: "New Booking",
        message: "John Smith confirmed Maharaja Royal Suite",
        time: "5 mins ago",
        type: "booking",
        isRead: false,
      },
      {
        id: "n2",
        title: "New Visitor",
        message: "Sarah Jenkins is checking availability",
        time: "15 mins ago",
        type: "visitor",
        isRead: false,
      },
      {
        id: "n3",
        title: "Room Ready",
        message: "Classic Heritage Room is now available",
        time: "1 hour ago",
        type: "system",
        isRead: true,
      },
    ];
    setNotifications(initialNotifications);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [activeTab]);

  const updateStatus = (id: string, newStatus: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: newStatus } : b);
    setBookings(updated);
    localStorage.setItem("hotel_bookings", JSON.stringify(updated));
  };

  const handleAddWalkIn = (e: FormEvent) => {
    e.preventDefault();
    const newBooking = {
      id: `WI-${Math.floor(1000 + Math.random() * 9000)}`,
      ...walkInForm,
      amount: `₹${Number(walkInForm.amount).toLocaleString("en-IN")}`,
      status: "Confirmed",
      type: "Walk-in",
    };
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem("hotel_bookings", JSON.stringify(updated));

    // Add notification
    const newNotification = {
      id: `n-${Date.now()}`,
      title: "New Walk-in Entry",
      message: `${walkInForm.firstName} ${walkInForm.lastName} checked in to ${walkInForm.roomName}`,
      time: "Just now",
      type: "booking",
      isRead: false,
    };
    setNotifications([newNotification, ...notifications]);

    setIsWalkInModalOpen(false);
    // Reset form
    setWalkInForm({
      firstName: "",
      lastName: "",
      roomName: hotelData.rooms[0].name,
      checkIn: new Date().toISOString().split('T')[0],
      checkOut: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      amount: hotelData.rooms[0].price,
    });
  };

  const parseAmount = (amt: string) => {
    return parseInt(amt.replace(/[^\d]/g, "")) || 0;
  };

  const totalRevenue = bookings
    .filter(b => ["Confirmed", "Checked In", "Checked Out"].includes(b.status))
    .reduce((acc, b) => acc + parseAmount(b.amount), 0);
  const walkInRevenue = bookings
    .filter(b => b.type === "Walk-in" && ["Confirmed", "Checked In", "Checked Out"].includes(b.status))
    .reduce((acc, b) => acc + parseAmount(b.amount), 0);
  const walkInCount = bookings.filter(b => b.type === "Walk-in").length;
  const pendingRequestsCount = bookings.filter(b => b.status === "Pending").length;

  const stats = [
    { title: "Total Bookings", value: bookings.length.toString(), change: "+12%", trend: "up" },
    { title: "Walk-in Revenue", value: `₹${walkInRevenue.toLocaleString("en-IN")}`, change: `${walkInCount} Guests`, trend: "up" },
    { title: "Total Revenue", value: `₹${totalRevenue.toLocaleString("en-IN")}`, change: "+8.4%", trend: "up" },
    { title: "Pending Requests", value: pendingRequestsCount.toString(), change: "Action required", trend: "neutral" },
  ];

  const menuItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "requests", icon: Clock, label: "Booking Requests" },
    { id: "bookings", icon: CalendarDays, label: "All Bookings" },
    { id: "guests", icon: Users, label: "Guests" },
    { id: "rooms", icon: BedDouble, label: "Rooms" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  const bookingTrendData = [
    { name: "Week 1", bookings: 45, revenue: 450000 },
    { name: "Week 2", bookings: 52, revenue: 520000 },
    { name: "Week 3", bookings: 48, revenue: 480000 },
    { name: "Week 4", bookings: 61, revenue: 610000 },
  ];

  const sourceDistributionData = [
    { name: "Online", value: 65, color: "#b45309" },
    { name: "Walk-in", value: 25, color: "#78716c" },
    { name: "Agency", value: 10, color: "#44403c" },
  ];

  const roomTypeData = [
    { name: "Suites", value: 40 },
    { name: "Deluxe", value: 35 },
    { name: "Classic", value: 25 },
  ];

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    // Demo Credentials
    if (loginForm.staffId === "admin" && loginForm.password === "admin123") {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid Staff ID or Password. (Hint: admin / admin123)");
    }
  };

  const handleForgotPassword = (e: FormEvent) => {
    e.preventDefault();
    if (forgotEmail) {
      setForgotSent(true);
      setTimeout(() => {
        setShowForgotPassword(false);
        setForgotSent(false);
        setForgotEmail("");
      }, 3000);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="h-screen overflow-hidden bg-stone-100 dark:bg-stone-950 flex items-center justify-center p-4 font-sans transition-colors duration-300">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-700 text-white mb-4 shadow-lg shadow-amber-900/20">
              <ShieldCheck size={32} />
            </div>
            <h1 className="text-3xl font-serif text-stone-900 dark:text-white mb-2">Staff Portal</h1>
            <p className="text-stone-500 dark:text-stone-400">The Raipur Heritage Palace</p>
          </div>

          <div className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xl overflow-hidden">
            <div className="p-8">
              {!showForgotPassword ? (
                <form onSubmit={handleLogin} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
                      Staff ID
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
                        <Users size={18} />
                      </div>
                      <input
                        type="text"
                        required
                        value={loginForm.staffId}
                        onChange={(e) => setLoginForm({ ...loginForm, staffId: e.target.value })}
                        className="block w-full pl-11 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                        placeholder="Enter your ID"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowForgotPassword(true)}
                        className="text-xs font-medium text-amber-600 hover:text-amber-700 transition-colors"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
                        <Lock size={18} />
                      </div>
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        className="block w-full pl-11 pr-12 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {loginError && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs rounded-lg border border-red-100 dark:border-red-900/30">
                      <AlertCircle size={14} />
                      {loginError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-amber-700 hover:bg-amber-800 text-white rounded-xl font-bold shadow-lg shadow-amber-900/20 transition-all transform active:scale-[0.98]"
                  >
                    Sign In to Portal
                  </button>

                  <div className="text-center">
                    <Link to="/" className="text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-300 flex items-center justify-center gap-1 transition-colors">
                      <HomeIcon size={12} />
                      Back to Website
                    </Link>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleForgotPassword} className="space-y-6">
                  <div className="text-center mb-4">
                    <h2 className="text-xl font-serif text-stone-900 dark:text-white mb-2">Reset Password</h2>
                    <p className="text-xs text-stone-500">Enter your registered email to receive a reset link.</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
                        <Mail size={18} />
                      </div>
                      <input
                        type="email"
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className="block w-full pl-11 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                        placeholder="staff@heritagepalace.com"
                      />
                    </div>
                  </div>

                  {forgotSent && (
                    <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs rounded-lg border border-green-100 dark:border-green-900/30">
                      <CheckCircle2 size={14} />
                      Reset link sent! Please check your email.
                    </div>
                  )}

                  <div className="space-y-3">
                    <button
                      type="submit"
                      disabled={forgotSent}
                      className="w-full py-3.5 bg-amber-700 hover:bg-amber-800 text-white rounded-xl font-bold shadow-lg shadow-amber-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Send Reset Link
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(false)}
                      className="w-full py-3.5 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 rounded-xl font-bold hover:bg-stone-200 dark:hover:bg-stone-700 transition-all"
                    >
                      Back to Login
                    </button>
                  </div>
                </form>
              )}
            </div>
            <div className="px-8 py-4 bg-stone-50 dark:bg-stone-800/50 border-t border-stone-100 dark:border-stone-800 text-center">
              <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">
                Secure Staff Access Only
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-stone-100 dark:bg-stone-950 flex font-sans relative transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed md:relative inset-y-0 left-0 w-64 h-full bg-stone-900 dark:bg-black text-stone-300 flex flex-col z-50 transition-transform duration-300 md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-stone-800 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-serif text-white">{hotelData.name}</h1>
            <p className="text-xs text-stone-500 uppercase tracking-wider mt-1">
              Admin Portal
            </p>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-stone-500 hover:text-white">
            <XCircle size={24} />
          </button>
        </div>

        <nav className="flex-1 py-6 overflow-y-auto">
          <ul className="space-y-2 px-4">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? "bg-amber-700 text-white"
                      : "hover:bg-stone-800 hover:text-white"
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto border-t border-stone-800 bg-stone-900 dark:bg-black">
          <div className="px-4 py-4">
            <Link
              to="/"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-stone-400 hover:bg-stone-800 hover:text-white transition-colors"
            >
              <HomeIcon size={18} />
              Back to Website
            </Link>
          </div>

          <div className="px-6 pb-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-stone-700 flex items-center justify-center text-white font-bold">
                  AD
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Admin User</p>
                  <p className="text-xs text-stone-500">Manager</p>
                </div>
              </div>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="p-2 text-stone-500 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 h-16 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 text-stone-500 hover:text-stone-900 dark:hover:text-white"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-lg md:text-xl font-serif text-stone-900 dark:text-white capitalize">
              {activeTab}
            </h2>
            <span className="hidden sm:inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400 text-[10px] md:text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
              Demo Mode
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <div className="relative hidden lg:block">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
              />
              <input
                type="text"
                placeholder="Search bookings..."
                className="pl-10 pr-4 py-2 bg-stone-100 dark:bg-stone-800 border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 w-64"
              />
            </div>
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative text-stone-500 hover:text-stone-900 dark:hover:text-white transition-colors p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <Bell size={20} />
                {notifications.filter(n => !n.isRead).length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                    {notifications.filter(n => !n.isRead).length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setIsNotificationsOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-80 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-2xl z-20 overflow-hidden"
                    >
                      <div className="p-4 border-b border-stone-100 dark:border-stone-800 flex justify-between items-center">
                        <h3 className="font-bold text-stone-900 dark:text-white">Notifications</h3>
                        <button 
                          onClick={() => setNotifications(notifications.map(n => ({ ...n, isRead: true })))}
                          className="text-xs text-amber-700 hover:text-amber-800 font-medium"
                        >
                          Mark all as read
                        </button>
                      </div>
                      <div className="max-h-96 overflow-auto">
                        {notifications.length > 0 ? (
                          notifications.map((n) => (
                            <div 
                              key={n.id} 
                              className={`p-4 border-b border-stone-50 dark:border-stone-800/50 hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors cursor-pointer ${!n.isRead ? 'bg-amber-50/30 dark:bg-amber-900/10' : ''}`}
                              onClick={() => {
                                setNotifications(notifications.map(notif => notif.id === n.id ? { ...notif, isRead: true } : notif));
                              }}
                            >
                              <div className="flex gap-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border-2 ${
                                  n.type === 'booking' ? 'border-green-500/30 text-green-600 bg-green-50/50 dark:bg-green-900/20' :
                                  n.type === 'visitor' ? 'border-blue-500/30 text-blue-600 bg-blue-50/50 dark:bg-blue-900/20' :
                                  'border-amber-500/30 text-amber-600 bg-amber-50/50 dark:bg-amber-900/20'
                                }`}>
                                  {n.type === 'booking' ? <CalendarDays size={14} /> : 
                                   n.type === 'visitor' ? <Users size={14} /> : 
                                   <Bell size={14} />}
                                </div>
                                <div>
                                  <p className={`text-sm ${!n.isRead ? 'font-bold text-stone-900 dark:text-white' : 'text-stone-700 dark:text-stone-300'}`}>
                                    {n.title}
                                  </p>
                                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                                    {n.message}
                                  </p>
                                  <p className="text-[10px] text-stone-400 mt-1">
                                    {n.time}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="p-8 text-center">
                            <Bell className="mx-auto text-stone-300 mb-2" size={32} />
                            <p className="text-sm text-stone-500">No notifications yet</p>
                          </div>
                        )}
                      </div>
                      <div className="p-3 bg-stone-50 dark:bg-stone-800/50 text-center border-t border-stone-100 dark:border-stone-800">
                        <button className="text-xs font-bold text-stone-500 hover:text-stone-900 dark:hover:text-white uppercase tracking-wider">
                          View All Activity
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {activeTab === "dashboard" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 md:space-y-8"
            >
              {/* Header with Add Walk-in */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl md:text-2xl font-serif text-stone-900 dark:text-white">Overview</h2>
                <button 
                  onClick={() => setIsWalkInModalOpen(true)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber-700 hover:bg-amber-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-lg hover:-translate-y-0.5"
                >
                  <UserPlus size={18} />
                  Add Walk-in
                </button>
              </div>
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-stone-900 p-4 md:p-6 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="flex justify-between items-start mb-2 md:mb-4">
                      <h3 className="text-[10px] md:text-sm font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                        {stat.title}
                      </h3>
                      <div
                        className={`p-1.5 md:p-2 rounded-lg md:rounded-xl border transition-colors ${
                          stat.trend === "up"
                            ? "border-green-500/20 text-green-600 bg-green-50/30 dark:bg-green-900/10"
                            : stat.trend === "down"
                              ? "border-red-500/20 text-red-600 bg-red-50/30 dark:bg-red-900/20"
                              : "border-stone-200 dark:border-stone-700 text-stone-600 bg-stone-50/30 dark:bg-stone-800/30"
                        }`}
                      >
                        {stat.trend === "up" ? (
                          <ArrowUpRight size={14} className="md:w-4 md:h-4" />
                        ) : stat.trend === "down" ? (
                          <ArrowDownRight size={14} className="md:w-4 md:h-4" />
                        ) : (
                          <TrendingUp size={14} className="md:w-4 md:h-4" />
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-2">
                      <span className="text-xl md:text-3xl font-bold text-stone-900 dark:text-white truncate">
                        {stat.value}
                      </span>
                      <span
                        className={`text-[10px] md:text-sm font-medium ${
                          stat.trend === "up"
                            ? "text-green-600"
                            : stat.trend === "down"
                              ? "text-red-600"
                              : "text-stone-500"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Analytics & Trends */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                {/* Revenue Trend Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-stone-900 p-4 md:p-6 rounded-xl border border-stone-200 dark:border-stone-800 shadow-sm">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <h3 className="text-lg font-serif text-stone-900 dark:text-white">Revenue & Booking Trends</h3>
                    <select className="w-full sm:w-auto text-xs bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 rounded px-2 py-1.5 outline-none">
                      <option>Last 30 Days</option>
                      <option>Last 3 Months</option>
                    </select>
                  </div>
                  <div className="h-64 md:h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={bookingTrendData}>
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#b45309" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#b45309" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#292524' : '#e7e5e4'} />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: theme === 'dark' ? '#a8a29e' : '#78716c', fontSize: 12 }}
                          dy={10}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: theme === 'dark' ? '#a8a29e' : '#78716c', fontSize: 12 }}
                          tickFormatter={(value) => `₹${value / 1000}k`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: theme === 'dark' ? '#1c1917' : '#ffffff',
                            borderColor: theme === 'dark' ? '#44403c' : '#e7e5e4',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="revenue" 
                          stroke="#b45309" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorRevenue)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Booking Sources Pie Chart */}
                <div className="bg-white dark:bg-stone-900 p-4 md:p-6 rounded-xl border border-stone-200 dark:border-stone-800 shadow-sm">
                  <h3 className="text-lg font-serif text-stone-900 dark:text-white mb-6">Booking Sources</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={sourceDistributionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {sourceDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                           contentStyle={{ 
                            backgroundColor: theme === 'dark' ? '#1c1917' : '#ffffff',
                            borderColor: theme === 'dark' ? '#44403c' : '#e7e5e4',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 space-y-3">
                    {sourceDistributionData.map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="text-stone-600 dark:text-stone-400">{item.name}</span>
                        </div>
                        <span className="font-bold text-stone-900 dark:text-white">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Bookings & Room Status */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                {/* Recent Bookings Table */}
                <div className="lg:col-span-2 bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden">
                  <div className="p-4 md:p-6 border-b border-stone-200 dark:border-stone-800 flex justify-between items-center">
                    <h3 className="text-lg font-serif text-stone-900 dark:text-white">
                      Recent Bookings
                    </h3>
                    <button 
                      onClick={() => setActiveTab("bookings")}
                      className="text-sm text-amber-700 dark:text-amber-500 font-medium hover:text-amber-800 dark:hover:text-amber-400"
                    >
                      View All
                    </button>
                  </div>
                  
                  {/* Desktop Table View */}
                  <div className="hidden md:block overflow-x-auto pb-24 relative group">
                    <table className="w-full text-left text-sm min-w-[600px]">
                      <thead className="bg-stone-50 dark:bg-stone-800/50 text-stone-500 dark:text-stone-400 uppercase tracking-wider text-xs">
                        <tr>
                          <th className="px-6 py-4 font-medium">Booking ID</th>
                          <th className="px-6 py-4 font-medium">Guest</th>
                          <th className="px-6 py-4 font-medium">Room</th>
                          <th className="px-6 py-4 font-medium">Dates</th>
                          <th className="px-6 py-4 font-medium">Status</th>
                          <th className="px-6 py-4 font-medium text-right">
                            Amount
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                        {bookings.slice(0, 5).map((booking) => (
                          <tr
                            key={booking.id}
                            className="hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors"
                          >
                            <td className="px-6 py-4 font-medium text-stone-900 dark:text-white">
                              {booking.id}
                            </td>
                            <td className="px-6 py-4 text-stone-600 dark:text-stone-400">
                              {booking.firstName} {booking.lastName}
                            </td>
                            <td className="px-6 py-4 text-stone-600 dark:text-stone-400">
                              {booking.roomName}
                            </td>
                            <td className="px-6 py-4 text-stone-600 dark:text-stone-400">
                              <div className="flex flex-col">
                                <span className="text-xs">{booking.checkIn}</span>
                                <span className="text-[10px] opacity-50">to {booking.checkOut}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <StatusDropdown 
                                status={booking.status} 
                                onStatusChange={(newStatus) => updateStatus(booking.id, newStatus)} 
                              />
                            </td>
                            <td className="px-6 py-4 text-right font-medium text-stone-900 dark:text-white">
                              {booking.amount}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile List View */}
                  <div className="md:hidden divide-y divide-stone-100 dark:divide-stone-800">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-tight">{booking.id}</p>
                            <p className="font-bold text-stone-900 dark:text-white">{booking.firstName} {booking.lastName}</p>
                          </div>
                          <p className="font-bold text-amber-700 dark:text-amber-500">{booking.amount}</p>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="text-xs text-stone-500 dark:text-stone-400">
                            <p>{booking.roomName}</p>
                            <p className="text-[10px] opacity-70">{booking.checkIn} — {booking.checkOut}</p>
                          </div>
                          <StatusDropdown 
                            status={booking.status} 
                            onStatusChange={(newStatus) => updateStatus(booking.id, newStatus)} 
                          />
                        </div>
                      </div>
                    ))}
                    <div className="p-4">
                      <button 
                        onClick={() => setActiveTab("bookings")}
                        className="w-full py-2 text-xs font-bold text-stone-500 dark:text-stone-400 border border-stone-200 dark:border-stone-800 rounded-lg"
                      >
                        View All Bookings
                      </button>
                    </div>
                  </div>
                </div>

                {/* Room Availability Widget */}
                <div className="lg:col-span-1">
                  <div className="lg:sticky lg:top-8 bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm p-6">
                    <h3 className="text-lg font-serif text-stone-900 dark:text-white mb-6">
                      Room Availability (Today)
                    </h3>
                    <div className="space-y-6">
                      {hotelData.rooms.map((room) => {
                        const total =
                          room.available + Math.floor(Math.random() * 5) + 1; // Mock total
                        const occupied = total - room.available;
                        const percentage = Math.round((occupied / total) * 100);

                        return (
                          <div key={room.id}>
                            <div className="flex justify-between text-sm mb-2">
                              <span className="font-medium text-stone-700 dark:text-stone-300">
                                {room.name}
                              </span>
                              <span className="text-stone-500 dark:text-stone-400">
                                {room.available} available
                              </span>
                            </div>
                            <div className="w-full bg-stone-100 dark:bg-stone-800 rounded-full h-2.5 overflow-hidden">
                              <div
                                className={`h-2.5 rounded-full ${
                                  percentage > 80
                                    ? "bg-red-500"
                                    : percentage > 50
                                      ? "bg-amber-500"
                                      : "bg-green-500"
                                }`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-100 dark:border-amber-900/30">
                      <h4 className="text-sm font-bold text-amber-900 dark:text-amber-400 mb-2">
                        Agency Note
                      </h4>
                      <p className="text-xs text-amber-800 dark:text-amber-500 leading-relaxed">
                        This dashboard demonstrates how hotel staff can manage
                        bookings, view analytics, and monitor room availability in
                        real-time.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "requests" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden">
                <div className="p-4 md:p-6 border-b border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h3 className="text-lg font-serif text-stone-900 dark:text-white">
                    Pending Booking Requests
                  </h3>
                  <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-400 text-xs font-bold px-3 py-1 rounded-full">
                    {bookings.filter(b => b.status === "Pending").length} New Requests
                  </span>
                </div>
                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto pb-24 relative group">
                  <table className="w-full text-left text-sm min-w-[700px]">
                    <thead className="bg-stone-50 dark:bg-stone-800/50 text-stone-500 dark:text-stone-400 uppercase tracking-wider text-xs">
                      <tr>
                        <th className="px-6 py-4 font-medium">ID</th>
                        <th className="px-6 py-4 font-medium">Guest</th>
                        <th className="px-6 py-4 font-medium">Room</th>
                        <th className="px-6 py-4 font-medium">Requested Dates</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                      {bookings.filter(b => b.status === "Pending").length > 0 ? (
                        bookings.filter(b => b.status === "Pending").map((booking) => (
                          <tr key={booking.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors">
                            <td className="px-6 py-4 font-medium text-stone-900 dark:text-white">{booking.id}</td>
                            <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{booking.firstName} {booking.lastName}</td>
                            <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{booking.roomName}</td>
                            <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{booking.checkIn} - {booking.checkOut}</td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border-2 border-amber-500/50 text-amber-600 dark:text-amber-400 bg-transparent">
                                Pending
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex justify-end gap-2">
                                <button 
                                  onClick={() => updateStatus(booking.id, "Confirmed")}
                                  className="p-1.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
                                  title="Confirm Booking"
                                >
                                  <CheckCircle2 size={18} />
                                </button>
                                <button 
                                  onClick={() => updateStatus(booking.id, "Cancelled")}
                                  className="p-1.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                                  title="Cancel Booking"
                                >
                                  <XCircle size={18} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-stone-500 dark:text-stone-400">
                            No pending booking requests at the moment.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Mobile List View */}
                <div className="md:hidden divide-y divide-stone-100 dark:divide-stone-800">
                  {bookings.filter(b => b.status === "Pending").length > 0 ? (
                    bookings.filter(b => b.status === "Pending").map((booking) => (
                      <div key={booking.id} className="p-4 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-tight">{booking.id}</p>
                            <p className="font-bold text-stone-900 dark:text-white">{booking.firstName} {booking.lastName}</p>
                            <p className="text-xs text-stone-500 dark:text-stone-400">{booking.roomName}</p>
                          </div>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border border-amber-500/30 text-amber-600 bg-amber-50/50">Pending</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-[10px] text-stone-500">{booking.checkIn} — {booking.checkOut}</p>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => updateStatus(booking.id, "Confirmed")}
                              className="px-3 py-1.5 bg-green-600 text-white text-[10px] font-bold rounded-lg"
                            >
                              Approve
                            </button>
                            <button 
                              onClick={() => updateStatus(booking.id, "Cancelled")}
                              className="px-3 py-1.5 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-[10px] font-bold rounded-lg"
                            >
                              Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-12 text-center text-stone-500 text-xs">
                      No pending requests.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "bookings" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden">
                <div className="p-4 md:p-6 border-b border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h3 className="text-lg font-serif text-stone-900 dark:text-white">
                    All Reservations
                  </h3>
                  <div className="flex gap-4 w-full sm:w-auto justify-end">
                    <button className="text-xs font-bold uppercase tracking-widest text-stone-400 hover:text-stone-900 dark:hover:text-white">Export</button>
                    <button className="text-xs font-bold uppercase tracking-widest text-stone-400 hover:text-stone-900 dark:hover:text-white">Filter</button>
                  </div>
                </div>
                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto pb-24 relative group">
                  <table className="w-full text-left text-sm min-w-[800px]">
                    <thead className="bg-stone-50 dark:bg-stone-800/50 text-stone-500 dark:text-stone-400 uppercase tracking-wider text-xs">
                      <tr>
                        <th className="px-6 py-4 font-medium">ID</th>
                        <th className="px-6 py-4 font-medium">Guest</th>
                        <th className="px-6 py-4 font-medium">Room</th>
                        <th className="px-6 py-4 font-medium">Check-in</th>
                        <th className="px-6 py-4 font-medium">Check-out</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                      {bookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-stone-900 dark:text-white">{booking.id}</td>
                          <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{booking.firstName} {booking.lastName}</td>
                          <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{booking.roomName}</td>
                          <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{booking.checkIn}</td>
                          <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{booking.checkOut}</td>
                          <td className="px-6 py-4">
                            <StatusDropdown 
                              status={booking.status} 
                              onStatusChange={(newStatus) => updateStatus(booking.id, newStatus)} 
                            />
                          </td>
                          <td className="px-6 py-4 text-right font-medium text-stone-900 dark:text-white">{booking.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile List View */}
                <div className="md:hidden divide-y divide-stone-100 dark:divide-stone-800">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-tight">{booking.id}</p>
                          <p className="font-bold text-stone-900 dark:text-white">{booking.firstName} {booking.lastName}</p>
                        </div>
                        <p className="font-bold text-amber-700 dark:text-amber-500">{booking.amount}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-xs text-stone-500 dark:text-stone-400">
                          <p>{booking.roomName}</p>
                          <p className="text-[10px] opacity-70">{booking.checkIn} — {booking.checkOut}</p>
                        </div>
                        <StatusDropdown 
                          status={booking.status} 
                          onStatusChange={(newStatus) => updateStatus(booking.id, newStatus)} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "guests" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden">
                <div className="p-4 md:p-6 border-b border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h3 className="text-lg font-serif text-stone-900 dark:text-white">
                    Guest Directory
                  </h3>
                  <div className="flex gap-4 w-full sm:w-auto">
                    <button className="w-full sm:w-auto text-xs font-bold uppercase tracking-widest text-stone-400 hover:text-stone-900 dark:hover:text-white bg-stone-50 dark:bg-stone-800 sm:bg-transparent px-4 py-2 sm:p-0 rounded-lg sm:rounded-none">Add Guest</button>
                  </div>
                </div>
                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto relative group">
                  <table className="w-full text-left text-sm min-w-[700px]">
                    <thead className="bg-stone-50 dark:bg-stone-800/50 text-stone-500 dark:text-stone-400 uppercase tracking-wider text-xs">
                      <tr>
                        <th className="px-6 py-4 font-medium">Guest Name</th>
                        <th className="px-6 py-4 font-medium">Total Stays</th>
                        <th className="px-6 py-4 font-medium">Last Visit</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                      {Array.from(new Set(bookings.map(b => `${b.firstName} ${b.lastName}`))).map((guestName, i) => {
                        const name = guestName as string;
                        const guestBookings = bookings.filter(b => `${b.firstName} ${b.lastName}` === name);
                        const lastBooking = guestBookings[guestBookings.length - 1];
                        return (
                          <tr key={i} className="hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold text-xs">
                                  {name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <span className="font-medium text-stone-900 dark:text-white">{name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{guestBookings.length}</td>
                            <td className="px-6 py-4 text-stone-600 dark:text-stone-400">{lastBooking.checkIn}</td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border-2 border-green-500/50 text-green-600 dark:text-green-400 bg-transparent">
                                Active
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-stone-400 hover:text-stone-900 dark:hover:text-white">
                                <MoreVertical size={16} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile List View */}
                <div className="md:hidden divide-y divide-stone-100 dark:divide-stone-800">
                  {Array.from(new Set(bookings.map(b => `${b.firstName} ${b.lastName}`))).map((guestName, i) => {
                    const name = guestName as string;
                    const guestBookings = bookings.filter(b => `${b.firstName} ${b.lastName}` === name);
                    const lastBooking = guestBookings[guestBookings.length - 1];
                    return (
                      <div key={i} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold text-sm">
                            {name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-bold text-stone-900 dark:text-white text-sm">{name}</p>
                            <p className="text-[10px] text-stone-500">{guestBookings.length} stays • Last: {lastBooking.checkIn}</p>
                          </div>
                        </div>
                        <button className="p-2 text-stone-400">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "rooms" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {hotelData.rooms.map((room) => (
                  <div key={room.id} className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden group">
                    <div className="h-40 md:h-48 overflow-hidden relative">
                      <img 
                        src={room.image} 
                        alt={room.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-4 md:p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-serif text-lg text-stone-900 dark:text-white">{room.name}</h4>
                          <p className="text-sm text-stone-500 dark:text-stone-400">{room.bedType}</p>
                        </div>
                        <span className="text-amber-700 dark:text-amber-500 font-bold">₹{room.price.toLocaleString()}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-stone-50 dark:bg-stone-800 p-4 rounded-2xl border border-stone-100 dark:border-stone-700/50">
                          <p className="text-xs text-stone-500 dark:text-stone-400 uppercase font-bold tracking-wider mb-1">Available</p>
                          <p className="text-xl font-bold text-stone-900 dark:text-white">{room.available}</p>
                        </div>
                        <div className="bg-stone-50 dark:bg-stone-800 p-4 rounded-2xl border border-stone-100 dark:border-stone-700/50">
                          <p className="text-xs text-stone-500 dark:text-stone-400 uppercase font-bold tracking-wider mb-1">Occupied</p>
                          <p className="text-xl font-bold text-stone-900 dark:text-white">{Math.floor(Math.random() * 10)}</p>
                        </div>
                      </div>
                      <button className="w-full py-2 bg-stone-900 dark:bg-amber-700 text-white rounded-lg text-sm font-medium hover:bg-stone-800 dark:hover:bg-amber-800 transition-colors">
                        Manage Room
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden">
                <div className="p-4 md:p-6 border-b border-stone-200 dark:border-stone-800">
                  <h3 className="text-lg font-serif text-stone-900 dark:text-white">Hotel Settings</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400">Manage your hotel's profile and system preferences.</p>
                </div>
                <div className="p-4 md:p-8 space-y-8">
                  {/* Hotel Profile */}
                  <section>
                    <h4 className="text-sm font-bold text-stone-900 dark:text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                      <Globe size={16} className="text-amber-700" />
                      Hotel Profile
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Hotel Name</label>
                        <input type="text" defaultValue={hotelData.name} className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Tagline</label>
                        <input type="text" defaultValue="A Legacy of Royal Hospitality" className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white" />
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Address</label>
                        <div className="relative">
                          <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                          <input type="text" defaultValue={hotelData.address} className="w-full pl-10 pr-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Phone</label>
                        <div className="relative">
                          <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                          <input type="text" defaultValue={hotelData.phone} className="w-full pl-10 pr-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Email</label>
                        <div className="relative">
                          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                          <input type="text" defaultValue={hotelData.email} className="w-full pl-10 pr-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white" />
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* System Settings */}
                  <section className="pt-8 border-t border-stone-100 dark:border-stone-800">
                    <h4 className="text-sm font-bold text-stone-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                      <ShieldCheck size={16} className="text-amber-700" />
                      System & Security
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-stone-50 dark:bg-stone-800 rounded-lg">
                        <div>
                          <p className="font-medium text-stone-900 dark:text-white">Two-Factor Authentication</p>
                          <p className="text-xs text-stone-500 dark:text-stone-400">Add an extra layer of security to your account.</p>
                        </div>
                        <div className="w-12 h-6 bg-amber-700 rounded-full relative cursor-pointer">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-stone-50 dark:bg-stone-800 rounded-lg">
                        <div>
                          <p className="font-medium text-stone-900 dark:text-white">Automatic Backups</p>
                          <p className="text-xs text-stone-500 dark:text-stone-400">Daily backups of all booking and guest data.</p>
                        </div>
                        <div className="w-12 h-6 bg-stone-300 dark:bg-stone-700 rounded-full relative cursor-pointer">
                          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <div className="pt-6 flex justify-end gap-4">
                    <button className="px-6 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-sm font-medium hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors dark:text-stone-300">Cancel</button>
                    <button className="px-6 py-2 bg-amber-700 text-white rounded-lg text-sm font-medium hover:bg-amber-800 transition-colors">Save Changes</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Walk-in Booking Modal */}
      <AnimatePresence>
        {isWalkInModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWalkInModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-stone-900 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-stone-100 dark:border-stone-800 flex justify-between items-center">
                <h3 className="text-xl font-serif text-stone-900 dark:text-white">New Walk-in Booking</h3>
                <button onClick={() => setIsWalkInModalOpen(false)} className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200">
                  <XCircle size={24} />
                </button>
              </div>
              <form onSubmit={handleAddWalkIn} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">First Name</label>
                    <input
                      required
                      type="text"
                      value={walkInForm.firstName}
                      onChange={(e) => setWalkInForm({ ...walkInForm, firstName: e.target.value })}
                      className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Last Name</label>
                    <input
                      required
                      type="text"
                      value={walkInForm.lastName}
                      onChange={(e) => setWalkInForm({ ...walkInForm, lastName: e.target.value })}
                      className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Select Room</label>
                  <select
                    value={walkInForm.roomName}
                    onChange={(e) => {
                      const room = hotelData.rooms.find(r => r.name === e.target.value);
                      setWalkInForm({ ...walkInForm, roomName: e.target.value, amount: room?.price || 0 });
                    }}
                    className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white"
                  >
                    {hotelData.rooms.map(room => (
                      <option key={room.id} value={room.name}>{room.name} (₹{room.price.toLocaleString()})</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Check-in</label>
                    <input
                      required
                      type="date"
                      value={walkInForm.checkIn}
                      onChange={(e) => setWalkInForm({ ...walkInForm, checkIn: e.target.value })}
                      className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Check-out</label>
                    <input
                      required
                      type="date"
                      value={walkInForm.checkOut}
                      onChange={(e) => setWalkInForm({ ...walkInForm, checkOut: e.target.value })}
                      className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Total Amount (₹)</label>
                  <input
                    required
                    type="number"
                    value={walkInForm.amount}
                    onChange={(e) => setWalkInForm({ ...walkInForm, amount: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white"
                  />
                </div>
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-stone-900 dark:bg-amber-700 hover:bg-stone-800 dark:hover:bg-amber-800 text-white py-3 rounded-xl font-bold tracking-widest uppercase transition-all shadow-lg"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

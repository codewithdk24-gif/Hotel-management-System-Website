import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { hotelData } from "../data/mockData";
import {
  Check,
  Star,
  MapPin,
  ArrowRight,
  Calendar,
  Users,
  ShieldCheck,
  Clock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import * as LucideIcons from "lucide-react";

export default function Home() {
  const [guestDropdownOpen, setGuestDropdownOpen] = useState(false);
  const [selectedGuests, setSelectedGuests] = useState("2 Adults");
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % hotelData.testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % hotelData.testimonials.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + hotelData.testimonials.length) % hotelData.testimonials.length);
  };

  const guestOptions = [
    "1 Adult",
    "2 Adults",
    "2 Adults, 1 Child",
    "2 Adults, 2 Children",
    "3 Adults",
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          className="absolute inset-0 z-0"
        >
          <img
            src={hotelData.gallery[0].url}
            alt="Hotel Exterior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"></div>
        </motion.div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm md:text-base tracking-[0.4em] uppercase mb-6 block font-bold text-amber-400 drop-shadow-lg">
              Est. 1924 • Raipur, India
            </span>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight drop-shadow-2xl">
              The Soul of <br />
              <span className="italic text-amber-100">Heritage Luxury</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-100 mb-12 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md">
              Experience the timeless elegance of {hotelData.name}, where every stone tells a story of royal tradition and modern grace in the heart of Raipur.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/book"
                className="bg-amber-700 hover:bg-amber-600 text-white px-10 py-5 text-sm font-bold tracking-[0.2em] uppercase transition-all rounded-full shadow-2xl hover:shadow-amber-900/40 hover:-translate-y-1"
              >
                Reserve Your Experience
              </Link>
              <Link
                to="/rooms"
                className="bg-white/10 backdrop-blur-xl border border-white/30 hover:bg-white/20 text-white px-10 py-5 text-sm font-bold tracking-[0.2em] uppercase transition-all rounded-full hover:-translate-y-1"
              >
                View Collections
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Discover More</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent"></div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section className="py-32 bg-white dark:bg-stone-900 overflow-hidden transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Raipur Heritage Experience" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square rounded-2xl overflow-hidden shadow-2xl border-8 border-white dark:border-stone-800 z-20 hidden md:block transition-colors duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2049&auto=format&fit=crop" 
                  alt="Heritage Detail" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-50 dark:bg-amber-900/20 rounded-full -z-10 blur-3xl opacity-60"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-amber-700 dark:text-amber-500 text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
                The Destination
              </span>
              <h2 className="text-5xl md:text-6xl font-serif text-stone-900 dark:text-white mb-8 leading-tight">
                Experience the <br />
                <span className="italic">Soul of Raipur</span>
              </h2>
              <p className="text-stone-600 dark:text-stone-400 text-lg mb-8 leading-relaxed font-light">
                Located in the vibrant heart of Chhattisgarh, our palace offers more than just a stay—it offers a journey into the rich cultural heritage and royal hospitality of Raipur. 
              </p>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center shrink-0">
                    <LucideIcons.Landmark className="text-amber-700 dark:text-amber-500" size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-stone-900 dark:text-white mb-1">Royal Architecture</h4>
                    <p className="text-stone-500 dark:text-stone-400 text-sm">Marvel at the intricate designs and majestic structures of our heritage property.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center shrink-0">
                    <LucideIcons.Utensils className="text-amber-700 dark:text-amber-500" size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-stone-900 dark:text-white mb-1">Chhattisgarhi Cuisine</h4>
                    <p className="text-stone-500 dark:text-stone-400 text-sm">Savor the authentic flavors of the region prepared by our master chefs.</p>
                  </div>
                </div>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-3 text-stone-900 dark:text-white font-bold tracking-widest uppercase text-sm border-b-2 border-amber-700 pb-2 hover:text-amber-700 dark:hover:text-amber-500 transition-all"
              >
                Explore the Experience <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Widget (Floating) */}
      <section className="relative z-20 -mt-16 max-w-6xl mx-auto px-4 w-full">
        <div className="bg-white dark:bg-stone-800 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] rounded-3xl md:rounded-[2rem] p-6 md:p-10 border border-stone-100 dark:border-stone-700 transition-colors duration-500">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 items-end">
            <div className="group">
              <label className="block text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-3 group-hover:text-amber-700 transition-colors">
                Check In
              </label>
              <div className="flex items-center gap-3 border-b border-stone-100 dark:border-stone-700 pb-3 group-hover:border-amber-700 transition-all relative">
                <Calendar size={18} className="text-amber-700 shrink-0" />
                <input
                  type="date"
                  className="w-full text-stone-800 dark:text-white focus:outline-none bg-transparent font-medium text-sm appearance-none cursor-pointer"
                  style={{ colorScheme: 'light' }}
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-3 group-hover:text-amber-700 transition-colors">
                Check Out
              </label>
              <div className="flex items-center gap-3 border-b border-stone-100 dark:border-stone-700 pb-3 group-hover:border-amber-700 transition-all relative">
                <Calendar size={18} className="text-amber-700 shrink-0" />
                <input
                  type="date"
                  className="w-full text-stone-800 dark:text-white focus:outline-none bg-transparent font-medium text-sm appearance-none cursor-pointer"
                  style={{ colorScheme: 'light' }}
                />
              </div>
            </div>

            <div className="group relative">
              <label className="block text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-3 group-hover:text-amber-700 transition-colors">
                Guests
              </label>
              <div 
                className="flex items-center justify-between gap-3 border-b border-stone-100 dark:border-stone-700 pb-3 group-hover:border-amber-700 transition-all cursor-pointer"
                onClick={() => setGuestDropdownOpen(!guestDropdownOpen)}
              >
                <div className="flex items-center gap-3">
                  <Users size={18} className="text-amber-700 shrink-0" />
                  <span className="text-stone-800 dark:text-white font-medium text-sm">{selectedGuests}</span>
                </div>
                <ChevronDown size={16} className={`text-stone-400 transition-transform ${guestDropdownOpen ? 'rotate-180' : ''}`} />
              </div>

              <AnimatePresence>
                {guestDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-stone-800 shadow-2xl rounded-xl border border-stone-100 dark:border-stone-700 py-2 z-50"
                  >
                    {guestOptions.map((option) => (
                      <button
                        key={option}
                        className="w-full text-left px-4 py-2.5 text-sm text-stone-700 dark:text-stone-300 hover:bg-amber-50 dark:hover:bg-amber-900/30 hover:text-amber-900 dark:hover:text-amber-400 transition-colors"
                        onClick={() => {
                          setSelectedGuests(option);
                          setGuestDropdownOpen(false);
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-4 lg:pt-0">
              <Link
                to="/book"
                className="w-full bg-stone-900 dark:bg-amber-700 hover:bg-stone-800 dark:hover:bg-amber-800 text-white px-8 py-4 md:py-5 text-[11px] font-bold tracking-[0.2em] uppercase transition-all block rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 text-center"
              >
                Check Availability
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Book Direct */}
      <section className="py-20 bg-stone-50 dark:bg-stone-900/50 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900 dark:text-white mb-4">
              Why Book Directly With Us?
            </h2>
            <p className="text-stone-600 dark:text-stone-400 max-w-2xl mx-auto">
              Skip the OTAs (MakeMyTrip, Agoda, Booking.com) and enjoy exclusive
              benefits when you book on our official website.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-stone-800 p-8 text-center shadow-lg rounded-2xl border border-stone-100 dark:border-stone-700 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-16 h-16 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} className="text-amber-700 dark:text-amber-500" />
              </div>
              <h3 className="text-xl font-serif text-stone-900 dark:text-white mb-3">
                Best Rate Guarantee
              </h3>
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                Find a lower price elsewhere? We'll match it and give you an
                extra 10% discount on your stay.
              </p>
            </div>
            <div className="bg-white dark:bg-stone-800 p-8 text-center shadow-lg rounded-2xl border border-stone-100 dark:border-stone-700 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-16 h-16 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock size={32} className="text-amber-700 dark:text-amber-500" />
              </div>
              <h3 className="text-xl font-serif text-stone-900 dark:text-white mb-3">
                Flexible Check-in/out
              </h3>
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                Enjoy early check-in or late check-out subject to availability,
                exclusively for direct bookers.
              </p>
            </div>
            <div className="bg-white dark:bg-stone-800 p-8 text-center shadow-lg rounded-2xl border border-stone-100 dark:border-stone-700 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-16 h-16 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star size={32} className="text-amber-700 dark:text-amber-500" />
              </div>
              <h3 className="text-xl font-serif text-stone-900 dark:text-white mb-3">
                Free Room Upgrade
              </h3>
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                Get complimentary room upgrades when available, a perk we only
                offer to our direct guests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-32 bg-white dark:bg-stone-900 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-700 dark:text-amber-500 text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
                The Royal Collection
              </span>
              <h2 className="text-5xl font-serif text-stone-900 dark:text-white">
                Signature Suites
              </h2>
            </motion.div>
            <Link
              to="/rooms"
              className="hidden md:flex items-center gap-3 text-stone-900 dark:text-white font-bold hover:text-amber-700 dark:hover:text-amber-500 transition-colors uppercase tracking-[0.2em] text-xs border-b border-stone-200 dark:border-stone-700 pb-1"
            >
              View All Collections <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {hotelData.rooms.slice(0, 3).map((room, index) => (
              <motion.div 
                key={room.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/5] rounded-2xl mb-8 shadow-xl">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {room.available < 3 && (
                    <div className="absolute top-6 right-6 bg-red-600/90 backdrop-blur-md text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-widest z-10">
                      Limited Availability
                    </div>
                  )}
                  <div className="absolute bottom-8 left-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <Link
                      to={`/book?room=${room.id}`}
                      className="w-full bg-white text-stone-900 py-4 text-center text-xs font-bold tracking-widest uppercase rounded-full shadow-2xl block hover:bg-amber-50 transition-colors"
                    >
                      Reserve Now
                    </Link>
                  </div>
                </div>
                <div className="px-2">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-serif text-stone-900 dark:text-white mb-1 group-hover:text-amber-700 dark:group-hover:text-amber-500 transition-colors">
                        {room.name}
                      </h3>
                      <div className="flex items-center gap-4 text-[10px] text-stone-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1.5">
                          <Users size={12} /> {room.capacity} Guests
                        </span>
                        <span className="flex items-center gap-1.5">
                          <LucideIcons.Maximize size={12} /> {room.size}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-stone-400 block uppercase tracking-widest mb-1">From</span>
                      <span className="text-xl font-medium text-stone-900 dark:text-white">
                        ₹{room.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 text-stone-900 dark:text-white font-bold hover:text-amber-700 dark:hover:text-amber-500 transition-colors uppercase tracking-widest text-xs border-b border-stone-200 dark:border-stone-700 pb-1"
            >
              View All Collections <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="relative py-32 bg-stone-900 overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear" }}
          className="absolute inset-0 opacity-30"
        >
          <img
            src={hotelData.gallery[2].url}
            alt="Spa"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-amber-500 text-sm font-bold tracking-[0.4em] uppercase mb-6 block">
              Exclusive Privilege
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
              A Journey <br />
              <span className="italic">Beyond Luxury</span>
            </h2>
            <p className="text-stone-300 text-xl mb-12 font-light leading-relaxed">
              Book a 3-night stay in our Maharaja Suite and receive a complimentary private sunrise boat tour and a traditional Ayurvedic wellness consultation.
            </p>
            <Link
              to="/book"
              className="inline-block bg-amber-700 text-white px-10 py-5 text-sm font-bold tracking-[0.2em] uppercase hover:bg-amber-600 transition-all rounded-full shadow-2xl hover:shadow-amber-900/40 hover:-translate-y-1"
            >
              Claim Your Privilege
            </Link>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-24 bg-stone-50 dark:bg-stone-900/50 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-700 dark:text-amber-500 text-sm font-bold tracking-widest uppercase mb-2 block">
            Amenities
          </span>
          <h2 className="text-4xl font-serif text-stone-900 dark:text-white mb-16">
            Hotel Facilities
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {hotelData.facilities.map((facility) => {
              const Icon =
                (LucideIcons as any)[facility.icon] || LucideIcons.Check;
              return (
                <div
                  key={facility.id}
                  className="flex flex-col items-center group"
                >
                  <div className="w-16 h-16 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:border-amber-700 group-hover:text-white transition-all duration-300 text-stone-600 dark:text-stone-400">
                    <Icon size={24} />
                  </div>
                  <span className="text-stone-800 dark:text-stone-200 font-medium">
                    {facility.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white dark:bg-stone-900 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-stone-900 dark:text-white mb-4">
              Guest Reviews
            </h2>
            <div className="flex items-center justify-center gap-2 text-amber-500 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
            <p className="text-stone-500 dark:text-stone-400">
              4.9/5 Average rating from 450+ reviews
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden px-4 py-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="bg-stone-50 dark:bg-stone-800 p-8 md:p-12 border border-stone-100 dark:border-stone-700 rounded-3xl shadow-xl"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="flex items-center gap-1 text-amber-500 mb-6">
                      {[...Array(hotelData.testimonials[currentReview].rating)].map((_, i) => (
                        <Star key={i} size={20} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-stone-700 dark:text-stone-200 italic text-xl md:text-2xl mb-8 leading-relaxed font-serif">
                      "{hotelData.testimonials[currentReview].text}"
                    </p>
                    <div className="w-12 h-px bg-amber-700 mb-6"></div>
                    <div>
                      <p className="font-bold text-stone-900 dark:text-white text-lg">
                        {hotelData.testimonials[currentReview].name}
                      </p>
                      <p className="text-sm text-stone-500 dark:text-stone-400 uppercase tracking-widest mt-1">
                        {hotelData.testimonials[currentReview].date} • {hotelData.testimonials[currentReview].source}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevReview}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-12 w-12 h-12 rounded-full bg-white dark:bg-stone-800 shadow-lg border border-stone-100 dark:border-stone-700 flex items-center justify-center text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-500 transition-all z-10"
              aria-label="Previous review"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextReview}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-12 w-12 h-12 rounded-full bg-white dark:bg-stone-800 shadow-lg border border-stone-100 dark:border-stone-700 flex items-center justify-center text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-500 transition-all z-10"
              aria-label="Next review"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-3 mt-8">
              {hotelData.testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentReview(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentReview === i 
                      ? "bg-amber-700 w-8" 
                      : "bg-stone-300 dark:bg-stone-700 hover:bg-stone-400"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location / Map Placeholder */}
      <section className="h-96 bg-stone-200 dark:bg-stone-800 relative flex items-center justify-center transition-colors duration-500">
        {/* In a real app, this would be a Google Map iframe */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
        <div className="relative z-10 bg-white dark:bg-stone-900 p-8 max-w-sm text-center shadow-2xl rounded-2xl border border-stone-100 dark:border-stone-800">
          <MapPin size={32} className="text-amber-700 dark:text-amber-500 mx-auto mb-4" />
          <h3 className="text-xl font-serif text-stone-900 dark:text-white mb-2">Find Us</h3>
          <p className="text-stone-600 dark:text-stone-400 mb-6">{hotelData.address}</p>
          <a
            href={`https://maps.google.com/?q=${hotelData.coordinates.lat},${hotelData.coordinates.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-stone-900 dark:bg-amber-700 text-white px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-stone-800 dark:hover:bg-amber-800 transition-all rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Get Directions
          </a>
        </div>
      </section>
    </div>
  );
}

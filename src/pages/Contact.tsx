import React, { useState } from "react";
import { motion } from "motion/react";
import { hotelData } from "../data/mockData";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 transition-colors duration-500">
      {/* Header */}
      <section className="bg-stone-900 dark:bg-black text-white py-32 px-4 text-center relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          className="absolute inset-0 z-0"
        >
          <img src={hotelData.gallery[1].url} className="w-full h-full object-cover" alt="Background" />
        </motion.div>
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber-500 text-sm font-bold tracking-[0.4em] uppercase mb-6 block"
          >
            Personalized Service
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif mb-6"
          >
            Contact <span className="italic">Concierge</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-stone-400 max-w-2xl mx-auto font-light text-lg"
          >
            Our dedicated team is at your service to ensure every detail of your stay is perfectly arranged.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif text-stone-900 dark:text-white mb-12">
              Reach Out to Us
            </h2>

            <div className="space-y-12 mb-16">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-amber-50 dark:bg-stone-900 rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={24} className="text-amber-700 dark:text-amber-500" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-white uppercase tracking-[0.2em] text-xs mb-2">
                    Our Estate
                  </h3>
                  <p className="text-stone-600 dark:text-stone-400 text-lg font-light leading-relaxed">{hotelData.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-amber-50 dark:bg-stone-900 rounded-full flex items-center justify-center shrink-0">
                  <Phone size={24} className="text-amber-700 dark:text-amber-500" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-white uppercase tracking-[0.2em] text-xs mb-2">
                    Reservations
                  </h3>
                  <p className="text-stone-600 dark:text-stone-400 text-lg font-light">{hotelData.phone}</p>
                  <p className="text-stone-400 text-xs mt-2 uppercase tracking-widest">
                    Available 24/7 for our guests
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-amber-50 dark:bg-stone-900 rounded-full flex items-center justify-center shrink-0">
                  <Mail size={24} className="text-amber-700 dark:text-amber-500" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-white uppercase tracking-[0.2em] text-xs mb-2">
                    Inquiries
                  </h3>
                  <p className="text-stone-600 dark:text-stone-400 text-lg font-light">{hotelData.email}</p>
                  <p className="text-stone-400 text-xs mt-2 uppercase tracking-widest">
                    Personal response within 12 hours
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href={`https://wa.me/${hotelData.whatsapp}?text=Hello, I would like to inquire about a room.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase transition-all rounded-full shadow-xl hover:-translate-y-1"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              Concierge on WhatsApp
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-stone-900 p-12 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] rounded-3xl border border-stone-100 dark:border-stone-800"
          >
            <h2 className="text-3xl font-serif text-stone-900 dark:text-white mb-8">
              Send a Request
            </h2>

            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-amber-50 dark:bg-stone-800 text-amber-900 dark:text-amber-100 p-10 rounded-2xl border border-amber-100 dark:border-stone-700 text-center"
              >
                <p className="font-serif text-2xl mb-4">Thank You</p>
                <p className="text-stone-600 dark:text-stone-400 font-light">
                  Your message has been received. Our concierge will contact you shortly to assist with your request.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-3">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border-b border-stone-200 dark:border-stone-700 py-3 focus:outline-none focus:border-amber-700 transition-colors bg-transparent text-stone-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-3">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border-b border-stone-200 dark:border-stone-700 py-3 focus:outline-none focus:border-amber-700 transition-colors bg-transparent text-stone-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-3">
                    Subject of Inquiry
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full border-b border-stone-200 dark:border-stone-700 py-3 focus:outline-none focus:border-amber-700 transition-colors bg-transparent text-stone-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-3">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full border-b border-stone-200 dark:border-stone-700 py-3 focus:outline-none focus:border-amber-700 transition-colors bg-transparent resize-none text-stone-900 dark:text-white"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-stone-900 dark:bg-amber-700 hover:bg-stone-800 dark:hover:bg-amber-800 text-white py-5 text-xs font-bold tracking-[0.2em] uppercase transition-all rounded-full shadow-xl hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-3"
                >
                  {isSubmitting ? "Processing..." : "Submit Request"}{" "}
                  <Send size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-stone-200 dark:bg-stone-800 relative transition-colors duration-500">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white dark:bg-stone-900 p-8 shadow-2xl rounded-2xl text-center border border-stone-100 dark:border-stone-800">
            <MapPin size={32} className="text-amber-700 dark:text-amber-500 mx-auto mb-2" />
            <p className="font-serif text-xl text-stone-900 dark:text-white mb-1">
              {hotelData.name}
            </p>
            <p className="text-stone-600 dark:text-stone-400 text-sm">{hotelData.address}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

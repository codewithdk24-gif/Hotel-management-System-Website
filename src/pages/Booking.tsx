import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { hotelData } from "../data/mockData";
import { Calendar, Users, CreditCard, CheckCircle, Info } from "lucide-react";

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialRoom = searchParams.get("room") || hotelData.rooms[0].id;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    roomType: initialRoom,
    guests: "2",
    specialRequests: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedRoomDetails =
    hotelData.rooms.find((r) => r.id === formData.roomType) ||
    hotelData.rooms[0];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Save to localStorage for the demo
    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      ...formData,
      roomName: selectedRoomDetails.name,
      amount: `₹${(selectedRoomDetails.price * 1.1).toLocaleString("en-IN")}`,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    const existingBookings = JSON.parse(localStorage.getItem("hotel_bookings") || "[]");
    localStorage.setItem("hotel_bookings", JSON.stringify([newBooking, ...existingBookings]));

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset form after 5 seconds
      setTimeout(() => {
        navigate("/");
      }, 5000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex items-center justify-center p-4 transition-colors duration-500">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-stone-900 p-12 max-w-md w-full text-center shadow-2xl rounded-3xl border border-stone-100 dark:border-stone-800"
        >
          <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-3xl font-serif text-stone-900 dark:text-white mb-4">
            Booking Confirmed!
          </h2>
          <p className="text-stone-600 dark:text-stone-400 mb-8">
            Thank you, {formData.firstName}. Your reservation for the{" "}
            {selectedRoomDetails.name} has been received. We've sent a
            confirmation email to {formData.email}.
          </p>
          <div className="bg-stone-50 dark:bg-stone-800 p-4 text-sm text-stone-500 dark:text-stone-400 mb-8 rounded">
            <p className="font-medium text-stone-900 dark:text-white mb-2">
              Reservation Details:
            </p>
            <p>Check-in: {formData.checkIn}</p>
            <p>Check-out: {formData.checkOut}</p>
            <p>Guests: {formData.guests}</p>
          </div>
          <p className="text-xs text-stone-400">Redirecting to home page...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif text-stone-900 dark:text-white mb-4">
            Complete Your Reservation
          </h1>
          <p className="text-stone-500 dark:text-stone-400">
            Secure your stay at {hotelData.name} in just a few steps.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form Section */}
          <div className="w-full lg:w-2/3">
            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-stone-900 p-8 shadow-xl rounded-2xl border border-stone-100 dark:border-stone-800"
            >
              <h2 className="text-xl font-serif text-stone-900 dark:text-white mb-6 border-b border-stone-100 dark:border-stone-800 pb-4">
                Guest Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors bg-transparent text-stone-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors bg-transparent text-stone-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors bg-transparent text-stone-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors bg-transparent text-stone-900 dark:text-white"
                  />
                </div>
              </div>

              <h2 className="text-xl font-serif text-stone-900 dark:text-white mb-6 border-b border-stone-100 dark:border-stone-800 pb-4">
                Stay Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                    Check-in Date *
                  </label>
                  <div className="relative">
                    <Calendar
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      type="date"
                      name="checkIn"
                      required
                      value={formData.checkIn}
                      onChange={handleChange}
                      className="w-full border border-stone-300 dark:border-stone-700 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors bg-transparent text-stone-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                    Check-out Date *
                  </label>
                  <div className="relative">
                    <Calendar
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      type="date"
                      name="checkOut"
                      required
                      value={formData.checkOut}
                      onChange={handleChange}
                      className="w-full border border-stone-300 dark:border-stone-700 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors bg-transparent text-stone-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                    Room Type *
                  </label>
                  <select
                    name="roomType"
                    required
                    value={formData.roomType}
                    onChange={handleChange}
                    className="w-full border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors bg-white dark:bg-stone-800 text-stone-900 dark:text-white"
                  >
                    {hotelData.rooms.map((room) => (
                      <option key={room.id} value={room.id} className="bg-white dark:bg-stone-800">
                        {room.name} - ₹{room.price.toLocaleString("en-IN")}/night
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                    Guests *
                  </label>
                  <div className="relative">
                    <Users
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <select
                      name="guests"
                      required
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full border border-stone-300 dark:border-stone-700 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors bg-white dark:bg-stone-800 text-stone-900 dark:text-white"
                    >
                      <option value="1" className="bg-white dark:bg-stone-800">1 Adult</option>
                      <option value="2" className="bg-white dark:bg-stone-800">2 Adults</option>
                      <option value="3" className="bg-white dark:bg-stone-800">3 Adults</option>
                      <option value="4" className="bg-white dark:bg-stone-800">4 Adults</option>
                      <option value="2+1" className="bg-white dark:bg-stone-800">2 Adults, 1 Child</option>
                      <option value="2+2" className="bg-white dark:bg-stone-800">2 Adults, 2 Children</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-xs font-bold tracking-wider text-stone-500 dark:text-stone-400 uppercase mb-2">
                  Special Requests (Optional)
                </label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={4}
                  className="w-full border border-stone-300 dark:border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors resize-none bg-transparent text-stone-900 dark:text-white"
                  placeholder="Any special requests or dietary requirements?"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-stone-900 dark:bg-amber-700 hover:bg-stone-800 dark:hover:bg-amber-800 text-white py-4 text-sm font-bold tracking-widest uppercase transition-all rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex justify-center items-center gap-2"
              >
                {isSubmitting ? "Processing..." : "Confirm Reservation"}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-stone-900 dark:bg-black text-white p-8 rounded-2xl shadow-2xl sticky top-24 border border-stone-800">
              <h2 className="text-xl font-serif mb-6 border-b border-stone-700 pb-4">
                Reservation Summary
              </h2>

              <div className="mb-6">
                <img
                  src={selectedRoomDetails.image}
                  alt={selectedRoomDetails.name}
                  className="w-full h-48 object-cover rounded-xl mb-4"
                  referrerPolicy="no-referrer"
                />
                <h3 className="text-lg font-medium">
                  {selectedRoomDetails.name}
                </h3>
                <p className="text-stone-400 text-sm mt-1">
                  {selectedRoomDetails.bedType} • {selectedRoomDetails.size}
                </p>
              </div>

              <div className="space-y-4 border-t border-stone-700 pt-6 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-400">Rate per night</span>
                  <span>₹{selectedRoomDetails.price.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-400">Taxes & Fees (10%)</span>
                  <span>₹{(selectedRoomDetails.price * 0.1).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="border-t border-stone-700 pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold tracking-wider uppercase">
                    Total Estimated
                  </span>
                  <span className="text-3xl font-serif text-amber-500">
                    ₹{(selectedRoomDetails.price * 1.1).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-2 text-right">
                  *Based on 1 night stay
                </p>
              </div>

              <div className="bg-stone-800 dark:bg-stone-900 p-4 rounded flex items-start gap-3 text-sm text-stone-300">
                <Info size={20} className="text-amber-500 shrink-0" />
                <p>
                  No payment required now. You will pay at the property during
                  check-in.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

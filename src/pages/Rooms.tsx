import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { hotelData } from "../data/mockData";
import { Users, Maximize, Check, ArrowRight } from "lucide-react";

export default function Rooms() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 transition-colors duration-500">
      {/* Header */}
      <section className="bg-stone-900 dark:bg-black text-white py-32 px-4 text-center relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          className="absolute inset-0 z-0"
        >
          <img src={hotelData.gallery[5].url} className="w-full h-full object-cover" alt="Background" />
        </motion.div>
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber-500 text-sm font-bold tracking-[0.4em] uppercase mb-6 block"
          >
            The Art of Living
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif mb-6"
          >
            Rooms & <span className="italic">Suites</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-stone-400 max-w-2xl mx-auto font-light text-lg"
          >
            Each room is a sanctuary of heritage elegance, designed to provide an unparalleled experience of comfort and tranquility.
          </motion.p>
        </div>
      </section>

      {/* Room List */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-40">
          {hotelData.rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-16 md:gap-24 items-center`}
            >
              {/* Image Container */}
              <div className="w-full md:w-3/5 relative group">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] aspect-[16/10]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Decorative background element */}
                <div className={`absolute -inset-4 bg-stone-100 dark:bg-stone-900 rounded-3xl -z-10 ${index % 2 === 1 ? "-rotate-2" : "rotate-2"}`}></div>
                
                {room.available < 3 && (
                  <div className="absolute top-8 left-8 bg-red-600/90 backdrop-blur-md text-white text-[10px] font-bold px-6 py-2 rounded-full uppercase tracking-[0.2em] z-20">
                    Limited Availability
                  </div>
                )}
              </div>

              {/* Content Container */}
              <div className="w-full md:w-2/5">
                <div className="mb-8">
                  <span className="text-amber-700 dark:text-amber-500 text-[10px] font-bold tracking-[0.4em] uppercase mb-4 block">
                    {room.size} • {room.capacity} Guests
                  </span>
                  <h2 className="text-4xl md:text-5xl font-serif text-stone-900 dark:text-white mb-6 leading-tight">
                    {room.name}
                  </h2>
                  <div className="flex items-baseline gap-3 mb-8">
                    <span className="text-3xl font-medium text-stone-900 dark:text-white">
                      ₹{room.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-stone-400 text-sm uppercase tracking-widest">/ Night</span>
                  </div>
                  <p className="text-stone-600 dark:text-stone-400 mb-10 leading-relaxed font-light text-lg">
                    Experience the pinnacle of heritage luxury with our {room.name.toLowerCase()}. Featuring {room.bedType.toLowerCase()} and a curated selection of premium amenities.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-12">
                  {room.amenities.slice(0, 4).map((amenity, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-stone-500 dark:text-stone-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-700 dark:bg-amber-500"></div>
                      {amenity}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  <Link
                    to={`/book?room=${room.id}`}
                    className="bg-stone-900 dark:bg-amber-700 hover:bg-stone-800 dark:hover:bg-amber-800 text-white px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-3 rounded-full shadow-xl hover:-translate-y-1"
                  >
                    Reserve Now <ArrowRight size={16} />
                  </Link>
                  <Link
                    to={`/gallery?filter=${room.id}`}
                    className="border border-stone-200 dark:border-stone-700 hover:border-stone-900 dark:hover:border-stone-500 text-stone-900 dark:text-white px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase transition-all rounded-full flex items-center justify-center hover:-translate-y-1"
                  >
                    View Gallery
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

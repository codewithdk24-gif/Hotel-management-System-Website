import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { hotelData } from "../data/mockData";
import { X } from "lucide-react";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<{
    url: string;
    category: string;
  } | null>(null);

  const categories = [
    "All",
    ...Array.from(new Set(hotelData.gallery.map((img) => img.category))),
  ];

  const filteredImages =
    filter === "All"
      ? hotelData.gallery
      : hotelData.gallery.filter((img) => img.category === filter);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 transition-colors duration-500">
      {/* Header */}
      <section className="bg-stone-900 dark:bg-black text-white py-32 px-4 text-center relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          className="absolute inset-0 z-0"
        >
          <img src={hotelData.gallery[0].url} className="w-full h-full object-cover" alt="Background" />
        </motion.div>
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber-500 text-sm font-bold tracking-[0.4em] uppercase mb-6 block"
          >
            Visual Journey
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif mb-6"
          >
            The <span className="italic">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-stone-400 max-w-2xl mx-auto font-light text-lg"
          >
            A curated collection of moments and spaces that define the essence of {hotelData.name}.
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-8 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs font-bold tracking-[0.3em] uppercase transition-all pb-2 border-b-2 ${
                filter === cat
                  ? "text-stone-900 dark:text-white border-amber-700"
                  : "text-stone-400 border-transparent hover:text-stone-600 dark:hover:text-stone-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid - Masonry-like with varied aspect ratios */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                key={image.id}
                className={`relative group cursor-pointer overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 ${
                  index % 4 === 0 ? "md:row-span-2 aspect-[3/4]" : "aspect-square"
                }`}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={image.category}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-white text-[10px] font-bold tracking-[0.4em] uppercase mb-2 block">
                      {image.category}
                    </span>
                    <div className="w-8 h-px bg-amber-500 mx-auto"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-amber-500 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage.url}
              alt={selectedImage.category}
              className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm font-bold tracking-widest uppercase">
              {selectedImage.category}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

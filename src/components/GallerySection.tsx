import React from "react";
import { motion } from "framer-motion";
import { galleryImages } from "../data/mockData";

const GallerySection: React.FC = () => {
  return (
    <section id="galerie" className="py-20 sm:py-28 bg-gradient-to-b from-[#FAF3E0] to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#8B0000] text-sm font-semibold tracking-widest uppercase">
            Galerie
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1C1C1C] mt-3">
            Moments de danse
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {galleryImages.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              className={`relative overflow-hidden rounded-xl sm:rounded-2xl shadow-lg ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto md:min-h-[400px]" : "aspect-square"
              }`}
            >
              <motion.img
                src={src}
                alt={`Galerie danse ${i + 1}`}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.7 }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/70 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-6"
              >
                <span className="text-white font-medium text-sm sm:text-base">
                  Studio Eclat Danse
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;

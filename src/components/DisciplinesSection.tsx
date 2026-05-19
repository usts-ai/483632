import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { disciplines } from "../data/mockData";

const DisciplinesSection: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="disciplines" className="py-20 sm:py-28 bg-[#FAF3E0] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFD1DC]/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <motion.div
        className="absolute bottom-0 left-0 w-72 h-72 bg-[#AEC6CF]/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#8B0000] text-sm font-semibold tracking-widest uppercase">
            Nos disciplines
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1C1C1C] mt-3 mb-4">
            Plus de 30 styles de danse
          </h2>
          <p className="text-[#333333]/70 max-w-2xl mx-auto text-base sm:text-lg">
            Du ballet classique au hip-hop, trouvez la discipline qui resonne avec votre passion.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {disciplines.map((d, i) => (
            <motion.button
              key={d.id}
              type="button"
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === i
                  ? "bg-gradient-to-r from-[#8B0000] to-[#FF6F00] text-white shadow-lg"
                  : "bg-white text-[#1C1C1C] hover:bg-[#FFD1DC]/50 border border-[#1C1C1C]/10"
              }`}
            >
              {d.title}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
              <motion.img
                src={disciplines[active].image}
                alt={disciplines[active].title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/60 to-transparent" />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-6 left-6 right-6"
              >
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {disciplines[active].title}
                </h3>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-[#333333]/80 text-lg leading-relaxed mb-8">
                {disciplines[active].description}
              </p>
              <motion.div
                className="flex flex-wrap gap-2 mb-8"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.1 } },
                }}
              >
                {disciplines[active].niveaux.map((n) => (
                  <motion.span
                    key={n}
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { opacity: 1, scale: 1 },
                    }}
                    className="px-4 py-2 bg-white rounded-full text-sm text-[#8B0000] font-medium border border-[#8B0000]/20"
                  >
                    {n}
                  </motion.span>
                ))}
              </motion.div>
              <motion.a
                href="#contact"
                whileHover={{ x: 5 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 text-[#8B0000] font-semibold group"
              >
                <span>Reserver un cours d essai</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  &rarr;
                </motion.span>
              </motion.a>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mt-16"
        >
          {disciplines.map((d, i) => (
            <motion.button
              key={d.id}
              type="button"
              onClick={() => setActive(i)}
              whileHover={{ y: -8 }}
              className={`relative aspect-square rounded-xl overflow-hidden cursor-pointer ${
                active === i ? "ring-4 ring-[#FF6F00]" : ""
              }`}
            >
              <img src={d.image} alt={d.title} className="w-full h-full object-cover" />
              <motion.div
                className="absolute inset-0 bg-[#1C1C1C]/50 flex items-end p-3"
                whileHover={{ backgroundColor: "rgba(139,0,0,0.6)" }}
              >
                <span className="text-white text-xs sm:text-sm font-medium">{d.title}</span>
              </motion.div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DisciplinesSection;

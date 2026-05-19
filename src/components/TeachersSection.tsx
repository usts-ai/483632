import React from "react";
import { motion } from "framer-motion";
import { teachers } from "../data/mockData";

const TeachersSection: React.FC = () => {
  return (
    <section id="professeurs" className="py-20 sm:py-28 bg-[#1C1C1C] relative overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -top-40 -right-40 w-80 h-80 border border-[#8B0000]/20 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -left-20 w-60 h-60 border border-[#FF6F00]/20 rounded-full"
      />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#FF6F00] text-sm font-semibold tracking-widest uppercase">
            Notre equipe
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            19 professeurs experts
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base sm:text-lg">
            Des artistes passionnes qui transmettent leur savoir avec bienveillance et exigence.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {teachers.map((teacher) => (
            <motion.article
              key={teacher.id}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -12 }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <motion.img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-[#8B0000] via-[#1C1C1C]/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  className="absolute bottom-0 left-0 right-0 p-5 sm:p-6"
                >
                  <h3 className="text-xl font-bold text-white">{teacher.name}</h3>
                  <p className="text-[#FFD1DC] text-sm mt-1">{teacher.specialty}</p>
                  <motion.div
                    className="flex items-center gap-2 mt-3"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                  >
                    <span className="h-0.5 flex-1 bg-[#FF6F00]" />
                    <span className="text-white/70 text-xs">{teacher.experience}</span>
                  </motion.div>
                </motion.div>
              </div>
              <motion.div
                className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#8B0000] to-[#FF6F00] opacity-0 group-hover:opacity-30 -z-10 blur-xl transition-opacity duration-500"
              />
            </motion.article>
          ))}
        </div>

        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
          }}
          className="text-center mt-12"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block px-8 py-3 border-2 border-[#FF6F00] text-[#FF6F00] font-semibold rounded-full hover:bg-[#FF6F00] hover:text-white transition-colors"
          >
            Voir tous les professeurs
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default TeachersSection;

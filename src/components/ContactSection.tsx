import React from "react";
import { motion } from "framer-motion";

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#8B0000]/80 to-[#1C1C1C]" />
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #FFD1DC 0%, transparent 50%), radial-gradient(circle at 80% 50%, #FF6F00 0%, transparent 50%)",
          backgroundSize: "200% 200%",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#FFD1DC] text-sm font-semibold tracking-widest uppercase">
              Contact
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
              Rejoignez notre ecole
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Inscrivez-vous pour un cours d essai gratuit et decouvrez nos studios
              equipes au coeur de Paris.
            </p>

            <div className="space-y-4">
              {[
                { label: "Adresse", value: "42 rue de la Danse, 75011 Paris" },
                { label: "Telephone", value: "01 42 00 00 00" },
                { label: "Email", value: "contact@eclatdanse.fr" },
                { label: "Horaires", value: "Lun - Sam : 9h - 21h" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 8 }}
                  className="flex gap-4 items-start"
                >
                  <motion.div className="w-10 h-10 rounded-full bg-[#FF6F00]/20 flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#FF6F00]" />
                  </motion.div>
                  <motion.div>
                    <span className="text-[#FFD1DC] text-sm block">{item.label}</span>
                    <span className="text-white font-medium">{item.value}</span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 sm:p-8 border border-white/10"
          >
            <h3 className="text-xl font-bold text-white mb-6">Demande de cours d essai</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {[
                { id: "nom", label: "Nom complet", type: "text", placeholder: "Votre nom" },
                { id: "email", label: "Email", type: "email", placeholder: "votre@email.fr" },
                { id: "tel", label: "Telephone", type: "tel", placeholder: "06 00 00 00 00" },
              ].map((field, i) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <label htmlFor={field.id} className="text-white/70 text-sm block mb-2">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-[#FF6F00] focus:ring-2 focus:ring-[#FF6F00]/30 transition-all"
                  />
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <label htmlFor="discipline" className="text-white/70 text-sm block mb-2">
                  Discipline souhaitee
                </label>
                <select
                  id="discipline"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-[#FF6F00] transition-all appearance-none"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-[#1C1C1C]">
                    Choisir une discipline
                  </option>
                  <option value="ballet" className="bg-[#1C1C1C]">Ballet classique</option>
                  <option value="contemporain" className="bg-[#1C1C1C]">Contemporain</option>
                  <option value="jazz" className="bg-[#1C1C1C]">Jazz</option>
                  <option value="hiphop" className="bg-[#1C1C1C]">Hip-Hop</option>
                  <option value="salsa" className="bg-[#1C1C1C]">Salsa</option>
                </select>
              </motion.div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(255,111,0,0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-[#8B0000] to-[#FF6F00] text-white font-semibold rounded-xl mt-2"
              >
                Envoyer ma demande
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

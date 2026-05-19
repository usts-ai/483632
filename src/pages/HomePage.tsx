import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Hero from "../components/Hero";
import StatsSection from "../components/StatsSection";
import DisciplinesSection from "../components/DisciplinesSection";
import TeachersSection from "../components/TeachersSection";
import GallerySection from "../components/GallerySection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#1C1C1C] overflow-x-hidden"
    >
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <DisciplinesSection />
        <TeachersSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </motion.div>
  );
};

export default HomePage;

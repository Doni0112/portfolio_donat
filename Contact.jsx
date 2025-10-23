import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="text-center space-y-4">
      <motion.h2
        className="text-3xl font-semibold"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Kontakt
      </motion.h2>
      <motion.p
        className="text-gray-300"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        📧 donat.recica@hotmail.com  
        <br />
        📞 +41 78 771 16 81
      </motion.p>
    </section>
  );
}
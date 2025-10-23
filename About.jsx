import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="max-w-3xl mx-auto text-center">
      <motion.h2
        className="text-3xl font-semibold mb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Über mich
      </motion.h2>
      <motion.p
        className="text-gray-300 leading-relaxed"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Ich bin Donat Recica und besuche derzeit die WISS Schule Zürich, wo ich
        meine Ausbildung zum Informatiker EFZ mit Fachrichtung
        Applikationsentwicklung für Erwachsene absolviere. Ich bin hoch
        motiviert, diszipliniert und stets bestrebt, moderne und effiziente
        Anwendungen zu entwickeln, die Menschen wirklich nutzen.
      </motion.p>
    </section>
  );
}
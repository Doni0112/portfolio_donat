import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const skills = [
  {
    title: "Schnelles Auffassungsvermögen",
    description:
      "Ich erfasse komplexe Zusammenhänge rasch und kann neue Technologien oder Aufgabenfelder effizient verstehen und umsetzen.",
  },
  {
    title: "Motiviert",
    description:
      "Ich arbeite mit Begeisterung an neuen Herausforderungen und bringe stets Energie in meine Projekte ein.",
  },
  {
    title: "Diszipliniert",
    description:
      "Ich verfolge meine Ziele konsequent und arbeite strukturiert, um hohe Qualität sicherzustellen.",
  },
  {
    title: "Teamfähig",
    description:
      "Ich schätze die Zusammenarbeit im Team und trage aktiv zu einer produktiven und positiven Arbeitsatmosphäre bei.",
  },
  {
    title: "Zuverlässig",
    description:
      "Ich übernehme Verantwortung für meine Aufgaben und halte Termine und Erwartungen zuverlässig ein.",
  },
  {
    title: "Verantwortungsbewusst",
    description:
      "Ich denke vorausschauend und treffe Entscheidungen mit Rücksicht auf Qualität, Sicherheit und Teamziele.",
  },
];

export default function Skills() {
  const [active, setActive] = useState(null);

  return (
    <section id="skills" className="max-w-6xl mx-auto text-center py-16">
      <motion.h2
        className="text-4xl font-semibold mb-10 text-blue-400"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Stärken
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className={`relative rounded-3xl p-6 cursor-pointer bg-white/5 backdrop-blur-md border border-blue-400/20 shadow-[0_0_20px_rgba(56,189,248,0.15)] transition-all ${
              active === index ? "scale-105 border-blue-400/40 shadow-[0_0_30px_rgba(56,189,248,0.3)]" : "scale-100"
            }`}
            onClick={() => setActive(active === index ? null : index)}
            whileHover={{ scale: 1.03 }}
          >
            <h3 className="text-xl font-semibold text-blue-300 mb-2">
              {skill.title}
            </h3>
            <AnimatePresence>
              {active === index && (
                <motion.p
                  className="text-gray-300 text-sm mt-3 leading-relaxed"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {skill.description}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

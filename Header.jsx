import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

export default function Header() {
    const nameText = "Donat Recica";
    const roleText = "Applikationsentwickler in Ausbildung";

    const [displayedName, setDisplayedName] = useState("");
    const [displayedRole, setDisplayedRole] = useState("");
    const [showCursor, setShowCursor] = useState(true);
    const hasRun = useRef(false); // verhindert doppeltes Ausführen in Strict Mode

    useEffect(() => {
        if (hasRun.current) return; // blockiert zweiten Durchlauf
        hasRun.current = true;

        let nameIndex = 0;
        let roleIndex = 0;

        const typeChar = (text, setter, index, delay, next) => {
            if (index < text.length) {
                setter((prev) => prev + text[index]);
                setTimeout(() => typeChar(text, setter, index + 1, delay, next), delay);
            } else if (next) {
                setTimeout(next, 400);
            }
        };

        // Name zuerst tippen, dann Beruf
        typeChar(nameText, setDisplayedName, 0, 120, () => {
            typeChar(roleText, setDisplayedRole, 0, 80);
        });

        // Blinkenden Cursor simulieren
        const cursorBlink = setInterval(() => {
            setShowCursor((prev) => !prev);
        }, 500);

        return () => clearInterval(cursorBlink);
    }, []);

    return (
        <header className="flex flex-col items-center justify-center py-20 text-center">
            <motion.h1
                className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 drop-shadow-glow"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                {displayedName}
                <span
                    className={`text-blue-400 transition-opacity ${showCursor ? "opacity-100" : "opacity-0"
                        }`}
                >
                    
                </span>
            </motion.h1>
            <motion.p
                className="text-lg mt-4 text-blue-300 tracking-wide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
            >
                {displayedRole}
            </motion.p>
        </header>
    );
}

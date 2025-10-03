// src/components/JackFart.jsx
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function JackFart({ fartSignal }) {
  const [fartEvent, setFartEvent] = useState(false);

  // Déclenchement externe : toute variation de fartSignal => pet
  useEffect(() => {
    if (typeof fartSignal === "number") {
      setFartEvent(true);
      const t = setTimeout(() => setFartEvent(false), 2000);
      return () => clearTimeout(t);
    }
  }, [fartSignal]);

  // Si on ne reçoit pas de fartSignal, on garde ton timer (toutes les 7s)
  useEffect(() => {
    if (typeof fartSignal === "number") return; // piloté par l’extérieur
    const interval = setInterval(() => {
      setFartEvent(true);
      setTimeout(() => setFartEvent(false), 2000);
    }, 7000);
    return () => clearInterval(interval);
  }, [fartSignal]);

  // Petits pets permanents (4 sources en haut)
  const smokeSources = [
    { id: 1, x: -60, y: -90, dirX: -20, dirY: -60, delay: 0 },  // haut gauche
    { id: 2, x: -15, y: -100, dirX: 0,  dirY: -70, delay: 1 },  // haut tige
    { id: 3, x: 35,  y: -95,  dirX: 15, dirY: -60, delay: 2 },  // haut droit
    { id: 4, x: 10,  y: -80,  dirX: -10, dirY: -65, delay: 1.5 }
  ];

  return (
    <div className="relative flex items-center justify-center w-[500px] h-[500px]">
      {/* Petits pets permanents inclinés */}
      {smokeSources.map((s) => (
        <motion.img
          key={s.id}
          src="/assets/fartsmoke.png"
          alt="smoke"
          className="absolute w-10 opacity-70"
          style={{
            left: "50%",
            top: "30%",
            transform: `translate(${s.x}px, ${s.y}px)`,
          }}
          initial={{ opacity: 0, scale: 0.6, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 0],
            x: [0, s.dirX, s.dirX * 1.5],
            y: [0, s.dirY, s.dirY * 1.5],
            scale: [0.6, 1, 0.8],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Jack animé */}
      <motion.img
        src="/assets/jackmc.png"
        alt="JackFart"
        className="relative z-10 w-72"
        animate={{
          scale: [1, 1.04, 1],
          rotate: [0, -1.5, 1.5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Gros pet (événement) */}
      <AnimatePresence>
        {fartEvent && (
          <motion.img
            key="fart-event"
            src="/assets/grospet.png"
            alt="Big Fart"
            className="absolute opacity-85"
            style={{
              width: "160px",
              zIndex: 0,
              left: "48%",
              bottom: "35%", // ventre
              transform: "translateX(-50%)",
            }}
            initial={{ opacity: 0, scale: 0.7, y: 0, x: 0, rotate: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: -80, // monte
              x: 40,  // dérive à droite
              rotate: 15,
            }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}



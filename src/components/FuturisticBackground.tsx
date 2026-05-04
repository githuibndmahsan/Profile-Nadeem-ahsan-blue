import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const FuturisticBackground = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#0a0a0f] pointer-events-none">
      {/* Dynamic Mesh Gradient Base */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(circle at 0% 0%, #1e293b 0%, transparent 50%),
            radial-gradient(circle at 100% 0%, #334155 0%, transparent 50%),
            radial-gradient(circle at 100% 100%, #1e293b 0%, transparent 50%),
            radial-gradient(circle at 0% 100%, #0f172a 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, #1a1a2e 0%, transparent 50%)
          `
        }}
      />

      {/* Floating Vibrant Blobs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] bg-gold/10 blur-[120px] rounded-full"
      />
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-[10%] right-[10%] w-[35vw] h-[35vw] bg-slate-500/10 blur-[120px] rounded-full"
      />

      {/* Animated Grid with Glow */}
      <div 
        className="absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #475569 1px, transparent 1px),
            linear-gradient(to bottom, #475569 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black, transparent 90%)"
        }}
      />

      {/* High-Contrast Particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            scale: Math.random() * 0.5 + 0.5,
            opacity: Math.random() * 0.4 + 0.1,
            backgroundColor: i % 2 === 0 ? "#d4af37" : "#94a3b8"
          }}
          animate={{
            y: [null, (Math.random() - 0.5) * 300 + "px"],
            x: [null, (Math.random() - 0.5) * 300 + "px"],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            width: Math.random() * 3 + 2 + "px",
            height: Math.random() * 3 + 2 + "px",
            filter: "blur(0.5px)",
          }}
        />
      ))}

      {/* Vertical Scanning Pulse */}
      <motion.div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/20 to-transparent z-10"
        animate={{
          top: ["0%", "100%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};

import { motion } from "motion/react";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const ampersandVariants = {
    hidden: { opacity: 0, scale: 0.8, x: -20 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  const textLinesVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.6, duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`relative inline-block select-none filter drop-shadow-[0_4px_16px_rgba(30,80,179,0.08)] bg-white/40 p-8 sm:p-12 rounded-3xl backdrop-blur-[2px] border border-white/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] ${className}`}
      id="washed-renewed-logo"
    >
      {/* Light shimmer sweep animation */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            repeat: Infinity,
            repeatDelay: 5,
            duration: 1.8,
            ease: "easeInOut",
          }}
          className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
        />
      </div>

      <div className="flex items-start justify-center relative">
        {/* Ampersand with elegant serif style */}
        <motion.div
          variants={ampersandVariants}
          className="font-serif italic font-semibold leading-[0.75] text-[#221E1C] text-[7.5rem] sm:text-[10.5rem] md:text-[12rem] lg:text-[13rem] mr-2 -mt-1 sm:-mt-2 relative z-10 select-none cursor-default drop-shadow-[0_2px_4px_rgba(34,30,28,0.15)] hover:scale-105 transition-transform duration-300"
          title="Washed & Renewed"
        >
          &amp;
        </motion.div>

        {/* Word Stack (WASHED / RENEWED) */}
        <div className="flex flex-col relative z-20">
          <motion.div
            variants={textLinesVariants}
            className="font-sans font-black tracking-wide text-[#2e4ba4] leading-[0.78] text-[3.4rem] sm:text-[4.8rem] md:text-[5.5rem] lg:text-[6rem] relative group"
          >
            <span>WASHED</span>
            {/* Subtle cleaning mist or hover underline */}
            <span className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#2e4ba4] group-hover:w-full transition-all duration-300 rounded" />
          </motion.div>
          
          <motion.div
            variants={textLinesVariants}
            className="font-sans font-black tracking-wide text-[#2e4ba4] leading-[0.78] mt-1.5 sm:mt-2.5 text-[3.4rem] sm:text-[4.8rem] md:text-[5.5rem] lg:text-[6rem] relative group"
          >
            <span>RENEWED</span>
            {/* Subtle cleaning mist or hover underline */}
            <span className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#2e4ba4] group-hover:w-full transition-all duration-300 rounded" />
          </motion.div>
        </div>
      </div>

      {/* HOME DETAILING Subtitle */}
      <motion.div
        variants={subtitleVariants}
        className="w-full flex justify-end mt-2 md:mt-3 pr-1 sm:pr-2"
        id="logo-subtitle"
      >
        <span className="font-sans font-black tracking-[0.24em] md:tracking-[0.28em] text-[#362E2B] text-[0.8rem] sm:text-[1.1rem] md:text-[1.25rem] lg:text-[1.35rem] uppercase select-none">
          HOME DETAILING
        </span>
      </motion.div>
    </motion.div>
  );
}

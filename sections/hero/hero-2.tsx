"use client";

import { Calendar, MessageCircle } from "lucide-react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

const HeroSection = () => {
  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const fadeInUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const fadeInLeftVariants: Variants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const fadeInRightVariants: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const scaleInVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-stone-950">
      {/* Animated Background Gradient - Warm Earthy Tones */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-950 to-neutral-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(214,191,162,0.08),transparent_50%)]"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.2, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,162,158,0.08),transparent_50%)]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(231,229,228,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(231,229,228,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Floating Geometric Shapes - Earthy Outlines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-[10%] w-72 h-72 border border-stone-500/20 rounded-full"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 90, 0],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 right-[15%] w-96 h-96 border-2 border-orange-200/10 rounded-full"
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 right-[10%] w-32 h-32 bg-gradient-to-br from-stone-400/10 to-transparent rotate-45 blur-xl"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 left-[5%] w-48 h-48 bg-gradient-to-br from-orange-100/5 to-transparent rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 py-16 min-h-screen flex items-center">
        <motion.div
          className="w-full max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-12 items-center">
            {/* Left Column - Main Title & Info */}
            <div className="lg:col-span-6">
              {/* Top Badge Section */}
              <motion.div variants={fadeInUpVariants}>
                <motion.div
                  className="cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <span className="text-4xl lg:text-5xl text-orange-200/90 font-bold uppercase tracking-tighter bg-gradient-to-r from-stone-800/50 via-stone-700/50 to-stone-800/50 border border-stone-600/30">
                    Information & Communication Technology
                  </span>
                </motion.div>
              </motion.div>
              {/* Massive Year Display */}
              <motion.div
                className="relative mt-4"
                variants={fadeInLeftVariants}
              >
                <motion.h1
                  className="text-[8rem] lg:text-[10rem] font-black leading-none tracking-tighter"
                  initial={{ opacity: 0, scale: 0.5, rotateX: -90 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="bg-gradient-to-br from-stone-100 via-orange-100 to-stone-400 bg-clip-text text-transparent drop-shadow-2xl">
                    2026
                  </span>
                </motion.h1>
                <motion.div
                  className="absolute -bottom-12 left-0 flex items-center gap-4"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <span className="text-6xl lg:text-7xl font-black bg-gradient-to-r from-orange-200 via-stone-200 to-orange-200 bg-clip-text text-transparent">
                    A/L
                  </span>
                  <motion.div
                    className="h-2 w-32 bg-gradient-to-r from-orange-200 to-transparent rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    style={{ transformOrigin: "left" }}
                  />
                </motion.div>
              </motion.div>

              {/* Course Title */}
              <motion.div className="pt-16" variants={fadeInLeftVariants}>
                <motion.h2
                  className="flex items-center gap-3 text-4xl lg:text-6xl font-black text-white leading-none tracking-tight"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 1 }}
                >
                  REVISION
                  <motion.span
                    className="block bg-gradient-to-r from-stone-400 via-orange-200 to-stone-300 bg-clip-text text-transparent"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 1.1 }}
                  >
                    (ONLINE)
                  </motion.span>
                </motion.h2>
              </motion.div>

              {/* Instructor Card */}
              <motion.div
                className="mt-6 lg:mt-8 cursor-pointer"
                variants={scaleInVariants}
                whileHover={{
                  scale: 1.02,
                  borderColor: "rgba(231, 229, 228, 0.3)",
                  transition: { duration: 0.3 },
                }}
              >
                <h3 className="flex items-end gap-0 lg:gap-3 flex-wrap font-fm-basuru text-8xl lg:text-[8rem] font-bold text-white mb-2">
                  rúÿ
                  <span className="text-orange-200/90 text-5xl lg:text-7xl">
                    nKavdrkdhl
                  </span>
                </h3>
                <p className="font-fm-malithi text-stone-400 font-semibold text-lg lg:text-xl">
                  ysf;k foa fjkakE" fjk foa ys;d.kak nE'
                </p>
              </motion.div>
            </div>

            {/* Right Column - Date & CTA */}
            <div className="lg:col-span-6 space-y-8">
              {/* Date Card - Featured */}
              {/* Instructor Image Placeholder */}
              <motion.div
                className="relative h-full flex items-end justify-center lg:justify-end"
                variants={fadeInRightVariants}
              >
                <div className="relative w-full aspect-[3/4] lg:aspect-auto lg:h-[80vh] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
                  <Image
                    src="/persona.png"
                    alt="Instructor"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Glow Effect */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-stone-800/10 via-transparent to-transparent pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
      />
      <motion.div
        className="fixed bottom-6 left-6 right-6 z-50 lg:left-auto lg:right-12 lg:bottom-12 w-auto flex justify-center lg:justify-end point-events-auto"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8, type: "spring" }}
      >
        <motion.a
          href="https://wa.me/94701770040"
          target="_blank"
          className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-stone-200 via-orange-100 to-stone-200 text-stone-900 font-black text-lg rounded-full shadow-2xl shadow-stone-500/20 flex items-center gap-3"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 25px 50px -12px rgba(231, 229, 228, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-stone-100 to-orange-50"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <Image
            src="/whatsapp.svg"
            width={64}
            height={64}
            alt="WhatsApp"
            className="w-12 h-12 relative z-10"
          />
          <span className="font-heading text-3xl lg:text-4xl relative z-10 pt-1">
            070 177 0040
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;

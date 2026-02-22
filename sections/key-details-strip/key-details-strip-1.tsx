"use client";

import { Calendar, Clock, MonitorPlay, MapPin, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

const KeyDetailsStrip = () => {
  const details = [
    {
      icon: Calendar,
      label: "ආරම්භක දිනය",
      value: "2026 පෙබරවාරි 01",
      gradient: "from-brand-red-500 to-brand-amber-500",
      bgGlow: "bg-brand-red-500/10",
      borderColor: "border-brand-red-500/30",
    },
    {
      icon: Clock,
      label: "පන්ති වේලාව",
      value: "සෑම සෙනසුරාදාවකම ප.ව. 7:00 ට",
      gradient: "from-brand-amber-500 to-brand-yellow-400",
      bgGlow: "bg-brand-amber-500/10",
      borderColor: "border-brand-amber-500/30",
    },
    {
      icon: MonitorPlay,
      label: "මාධ්‍යය",
      value: "Online (Zoom)",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
      bgGlow: "bg-brand-yellow-500/10",
      borderColor: "border-brand-yellow-500/30",
    },
    {
      icon: MapPin,
      label: "වේදිකාව",
      value: "Zoom Meeting Link",
      gradient: "from-brand-amber-500 to-brand-red-500",
      bgGlow: "bg-brand-amber-500/10",
      borderColor: "border-brand-amber-500/30",
    },
    {
      icon: DollarSign,
      label: "පාඨමාලා ගාස්තුව",
      value: "රු. 2,500 / මසකට",
      gradient: "from-brand-red-400 to-brand-amber-400",
      bgGlow: "bg-brand-red-500/10",
      borderColor: "border-brand-red-400/30",
    },
  ];

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants: any = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative bg-theme-bg py-16 lg:py-24 overflow-hidden font-maname">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-theme-surface to-theme-bg" />

      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-brand-amber-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-red-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="inline-block mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-sm lg:text-base font-bold uppercase tracking-widest text-brand-amber-400/80 px-4 py-2 border border-brand-amber-400/30 rounded-full bg-brand-amber-500/5">
              පාඨමාලා තොරතුරු
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl lg:text-6xl font-black text-white tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-white via-brand-amber-100 to-brand-amber-400 bg-clip-text text-transparent font-notoserif">
              ප්‍රධාන විස්තර
            </span>
          </motion.h2>
        </motion.div>

        {/* Details Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {details.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group relative"
              >
                {/* Card Background with Border */}
                <div
                  className={`relative h-full bg-theme-surface/50 backdrop-blur-sm border ${detail.borderColor} rounded-2xl p-6 lg:p-8 overflow-hidden transition-all duration-300 group-hover:bg-theme-surface/70`}
                >
                  {/* Animated Glow Effect */}
                  <motion.div
                    className={`absolute inset-0 ${detail.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                  />

                  {/* Gradient Corner Accent */}
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${detail.gradient} opacity-5 rounded-bl-full`}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      className={`inline-flex p-3 lg:p-4 rounded-xl bg-gradient-to-br ${detail.gradient} mb-4 shadow-lg`}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon
                        className="w-6 h-6 lg:w-8 lg:h-8 text-theme-surface"
                        strokeWidth={2.5}
                      />
                    </motion.div>

                    {/* Label */}
                    <p className="text-xs lg:text-sm font-bold uppercase tracking-widest text-brand-amber-400/70 mb-2">
                      {detail.label}
                    </p>

                    {/* Value */}
                    <p className="text-xl lg:text-2xl font-black text-white leading-tight">
                      {detail.value}
                    </p>
                  </div>

                  {/* Bottom Accent Line */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${detail.gradient} opacity-0 group-hover:opacity-100`}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformOrigin: "left" }}
                  />
                </div>

                {/* Hover Shadow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${detail.gradient} opacity-0 group-hover:opacity-20 blur-xl rounded-2xl -z-10`}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.2 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Decorative Element */}
        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="h-1 w-16 bg-gradient-to-r from-transparent via-brand-amber-400 to-transparent rounded-full"
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="w-2 h-2 rounded-full bg-brand-amber-400" />
            <motion.div
              className="h-1 w-16 bg-gradient-to-r from-transparent via-brand-amber-400 to-transparent rounded-full"
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default KeyDetailsStrip;

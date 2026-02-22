"use client";

import { useState } from "react";
import { Calendar, Clock, Users, MapPin, Zap } from "lucide-react";
import { motion } from "framer-motion";

const ClassScheduleSection = () => {
  const [activeBatch, setActiveBatch] = useState(0);

  const batches = [
    {
      name: "සිද්ධාන්ත පන්තිය",
      level: "මූලික සහ උසස්",
      days: "සඳුදා සහ බ්‍රහස්පතින්දා",
      time: "ප.ව. 6:30 – 8:30",
      duration: "පැය 2",
      mode: "Online (Zoom)",
      seats: "තවත් සිසුන් 15ක් සඳහා ඉඩ ඇත",
      gradient: "from-brand-red-500 to-brand-amber-500",
      icon: Calendar,
    },
    {
      name: "පුනරීක්ෂණ පන්තිය",
      level: "විභාග කේන්ද්‍රීය",
      days: "සෑම සෙනසුරාදාවකම",
      time: "ප.ව. 7:00 – 9:00",
      duration: "පැය 2",
      mode: "Online (Zoom)",
      seats: "තවත් සිසුන් 12ක් සඳහා ඉඩ ඇත",
      gradient: "from-brand-amber-500 to-brand-yellow-400",
      icon: Zap,
    },
    {
      name: "සති අන්ත පන්තිය",
      level: "කෙටි කාලීන",
      days: "සෙනසුරාදා සහ ඉරිදා",
      time: "පෙ.ව. 10:00 – ප.ව. 1:00",
      duration: "පැය 3",
      mode: "Physical Class",
      seats: "තවත් සිසුන් 8ක් සඳහා ඉඩ ඇත",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
      icon: Users,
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

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden font-maname">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-theme-surface to-theme-bg" />

      {/* Animated Orbs */}
      <motion.div
        className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gradient-to-br from-brand-amber-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-gradient-to-br from-brand-red-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-16 lg:mb-20 text-center"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top Badge */}
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-sm lg:text-base font-bold uppercase tracking-widest text-brand-amber-400/80 px-4 py-2 border border-brand-amber-400/30 rounded-full bg-brand-amber-500/5">
                පවතින කණ්ඩායම්
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h2
              className="text-5xl lg:text-7xl font-black text-white tracking-tight leading-none mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-white via-brand-amber-100 to-brand-amber-400 bg-clip-text text-transparent">
                පන්ති
              </span>{" "}
              කාලසටහන
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-lg lg:text-xl text-theme-muted max-w-2xl mx-auto font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              ඔබට පහසු වේලාවකට අනුව කණ්ඩායමක් තෝරාගන්න.
            </motion.p>
          </motion.div>

          {/* Batch Tabs */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 lg:gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {batches.map((batch, index) => {
              const Icon = batch.icon;
              return (
                <motion.button
                  key={index}
                  onClick={() => setActiveBatch(index)}
                  className={`relative px-6 py-3 lg:px-8 lg:py-4 rounded-full font-bold text-sm lg:text-base transition-all duration-300 ${
                    activeBatch === index
                      ? "text-theme-surface"
                      : "text-white hover:text-brand-amber-400"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Background */}
                  {activeBatch === index ? (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${batch.gradient} rounded-full`}
                      layoutId="activeBatchBg"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-theme-surface-2/50 rounded-full border border-theme-border/50" />
                  )}

                  {/* Content */}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={2.5} />
                    {batch.name}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Active Batch Display */}
          <motion.div
            key={activeBatch}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative bg-theme-surface/50 backdrop-blur-sm border border-theme-surface-2/50 rounded-3xl p-8 lg:p-12 overflow-hidden">
              {/* Background Glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${batches[activeBatch].gradient} opacity-5`}
              />

              {/* Decorative Elements */}
              <motion.div
                className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br ${batches[activeBatch].gradient} opacity-10 rounded-full blur-3xl`}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.15, 0.1],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Batch Header */}
                <div className="mb-8 lg:mb-12 text-center">
                  <motion.div
                    className={`inline-flex items-center gap-3 mb-4 px-4 py-2 rounded-full bg-gradient-to-r ${batches[activeBatch].gradient}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    <span className="text-theme-surface font-black text-sm uppercase tracking-wider">
                      {batches[activeBatch].level}
                    </span>
                  </motion.div>

                  <h3 className="text-4xl lg:text-5xl font-black text-white mb-2">
                    {batches[activeBatch].name}
                  </h3>
                </div>

                {/* Schedule Grid */}
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {/* Days Card */}
                  <motion.div
                    variants={itemVariants}
                    className="group relative bg-theme-surface-2/50 backdrop-blur-sm border border-theme-border/50 rounded-2xl p-6 lg:p-8 hover:bg-theme-surface-2/70 hover:border-brand-amber-500/30 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${batches[activeBatch].gradient}`}
                      >
                        <Calendar
                          className="w-6 h-6 text-theme-surface"
                          strokeWidth={2.5}
                        />
                      </div>
                      <div>
                        <p className="text-sm text-theme-muted font-semibold uppercase tracking-wider mb-2">
                          Class Days
                        </p>
                        <p className="text-2xl lg:text-3xl font-black text-white">
                          {batches[activeBatch].days}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Time Card */}
                  <motion.div
                    variants={itemVariants}
                    className="group relative bg-theme-surface-2/50 backdrop-blur-sm border border-theme-border/50 rounded-2xl p-6 lg:p-8 hover:bg-theme-surface-2/70 hover:border-brand-amber-500/30 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${batches[activeBatch].gradient}`}
                      >
                        <Clock
                          className="w-6 h-6 text-theme-surface"
                          strokeWidth={2.5}
                        />
                      </div>
                      <div>
                        <p className="text-sm text-theme-muted font-semibold uppercase tracking-wider mb-2">
                          Timing
                        </p>
                        <p className="text-2xl lg:text-3xl font-black text-white">
                          {batches[activeBatch].time}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Duration Card */}
                  <motion.div
                    variants={itemVariants}
                    className="group relative bg-theme-surface-2/50 backdrop-blur-sm border border-theme-border/50 rounded-2xl p-6 lg:p-8 hover:bg-theme-surface-2/70 hover:border-brand-amber-500/30 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${batches[activeBatch].gradient}`}
                      >
                        <Zap
                          className="w-6 h-6 text-theme-surface"
                          strokeWidth={2.5}
                        />
                      </div>
                      <div>
                        <p className="text-sm text-theme-muted font-semibold uppercase tracking-wider mb-2">
                          Duration
                        </p>
                        <p className="text-2xl lg:text-3xl font-black text-white">
                          {batches[activeBatch].duration}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Mode Card */}
                  <motion.div
                    variants={itemVariants}
                    className="group relative bg-theme-surface-2/50 backdrop-blur-sm border border-theme-border/50 rounded-2xl p-6 lg:p-8 hover:bg-theme-surface-2/70 hover:border-brand-amber-500/30 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${batches[activeBatch].gradient}`}
                      >
                        <MapPin
                          className="w-6 h-6 text-theme-surface"
                          strokeWidth={2.5}
                        />
                      </div>
                      <div>
                        <p className="text-sm text-theme-muted font-semibold uppercase tracking-wider mb-2">
                          Class Mode
                        </p>
                        <p className="text-2xl lg:text-3xl font-black text-white">
                          {batches[activeBatch].mode}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Seats Available */}
                <motion.div
                  className="mt-8 lg:mt-10 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <div className="inline-flex items-center gap-3 px-6 py-3 bg-theme-surface-2/50 border border-brand-amber-400/30 rounded-full">
                    <Users
                      className="w-5 h-5 text-brand-amber-400"
                      strokeWidth={2.5}
                    />
                    <span className="text-white font-bold">
                      {batches[activeBatch].seats}
                    </span>
                    <motion.div
                      className="w-2 h-2 rounded-full bg-brand-amber-400"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.5, 1],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </motion.div>
              </div>

              {/* Bottom Accent */}
              <motion.div
                className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${batches[activeBatch].gradient}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                style={{ transformOrigin: "left" }}
              />
            </div>

            {/* Outer Glow */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-br ${batches[activeBatch].gradient} opacity-10 blur-2xl rounded-3xl -z-10`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.1 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>

          {/* Quick Reference Table */}
          <motion.div
            className="mt-16 overflow-hidden rounded-2xl border border-theme-surface-2/50"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-theme-surface/70 border-b border-theme-surface-2">
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-brand-amber-400">
                      Batch
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-brand-amber-400">
                      Days
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-brand-amber-400">
                      Time
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-brand-amber-400">
                      Mode
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-theme-surface/40">
                  {batches.map((batch, index) => (
                    <motion.tr
                      key={index}
                      className="border-b border-theme-surface-2/50 hover:bg-theme-surface-2/50 transition-colors cursor-pointer"
                      onClick={() => setActiveBatch(index)}
                      whileHover={{ backgroundColor: "rgba(15, 23, 42, 0.5)" }}
                    >
                      <td className="px-6 py-4 text-white font-bold">
                        {batch.name}
                      </td>
                      <td className="px-6 py-4 text-theme-body">
                        {batch.days}
                      </td>
                      <td className="px-6 py-4 text-theme-body">
                        {batch.time}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${batch.gradient} text-theme-surface`}
                        >
                          {batch.mode}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ClassScheduleSection;

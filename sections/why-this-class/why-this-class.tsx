"use client";

import {
  Users,
  FileText,
  MessageSquare,
  Video,
  Target,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

const WhyThisClassSection = () => {
  const benefits = [
    {
      icon: Users,
      title: "සීමිත සිසුන් සංඛ්‍යාවක්",
      description:
        "සෑම සිසුවෙකු කෙරෙහිම පෞද්ගලික අවධානය යොමු කිරීම සඳහා එක් කණ්ඩායමකට සීමිත සිසුන් සංඛ්‍යාවක් පමණක් බඳවා ගනු ලැබේ.",
      gradient: "from-brand-red-500 to-brand-amber-500",
      delay: 0.1,
    },
    {
      icon: FileText,
      title: "සතිපතා ප්‍රශ්න පත්‍ර",
      description:
        "විභාග රටාවට අනුකූලව සකස් කරන ලද ආදර්ශ ප්‍රශ්න පත්‍ර හරහා නිරන්තර පුහුණුව ලබා දීම.",
      gradient: "from-brand-amber-500 to-brand-yellow-400",
      delay: 0.2,
    },
    {
      icon: MessageSquare,
      title: "පසුගිය ප්‍රශ්න පත්‍ර සාකච්ඡාව",
      description:
        "පසුගිය වසරවල උසස් පෙළ විභාග ප්‍රශ්න පත්‍ර සහ ඒවායේ පිළිතුරු පිළිබඳ ගැඹුරු විශ්ලේෂණයක් සිදු කිරීම.",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
      delay: 0.3,
    },
    {
      icon: Video,
      title: "පන්ති පටිගත කිරීම් (Recordings)",
      description:
        "ඕනෑම වෙලාවක නැවත නැරඹිය හැකි පරිදි පන්ති පටිගත කිරීම් ලබා දීම.",
      gradient: "from-brand-amber-500 to-brand-red-500",
      delay: 0.4,
    },
    {
      icon: Target,
      title: "තනි තනිව අවධානය යොමු කිරීම",
      description:
        "ඔබේ ගැටලු සහ අපැහැදිලි තැන් නිරාකරණය කර ගැනීම සඳහා විශේෂ අවස්ථාවන් ලබා දීම.",
      gradient: "from-brand-red-400 to-brand-amber-400",
      delay: 0.5,
    },
  ];

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, x: -40, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden font-maname">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-theme-bg via-theme-surface to-brand-red-950/30" />

      {/* Floating Gradient Orbs */}
      <motion.div
        className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-brand-amber-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-br from-brand-red-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -50, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Geometric Accent */}
      <motion.div
        className="absolute top-20 left-[5%] w-64 h-64 border-2 border-brand-amber-500/10 rounded-full"
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-16 lg:mb-20"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top Badge */}
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <motion.div
                className="h-1 w-12 bg-gradient-to-r from-brand-amber-400 to-transparent rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ transformOrigin: "left" }}
              />
              <span className="text-sm lg:text-base font-bold uppercase tracking-widest text-brand-amber-400/80">
                අපේ විශේෂත්වය
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h2
              className="text-5xl lg:text-7xl font-black text-white tracking-tight leading-none mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              ඇයි මේ{" "}
              <span className="bg-gradient-to-r from-brand-amber-400 via-brand-yellow-400 to-brand-amber-500 bg-clip-text text-transparent">
                පන්තිය?
              </span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-lg lg:text-xl text-theme-muted max-w-2xl font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              ඔබේ උසස් පෙළ ජයග්‍රහණය වෙනුවෙන්ම සැකසූ සුවිශේෂී වැඩපිළිවෙළක්.
            </motion.p>
          </motion.div>

          {/* Benefits List */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group relative"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="relative flex items-start gap-6 lg:gap-8 bg-theme-surface/40 backdrop-blur-sm border border-theme-surface-2/50 rounded-2xl p-6 lg:p-8 overflow-hidden transition-all duration-300 group-hover:bg-theme-surface/60 group-hover:border-brand-amber-500/30">
                    {/* Hover Glow */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                    />

                    {/* Side Accent Bar */}
                    <motion.div
                      className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${benefit.gradient} opacity-0 group-hover:opacity-100`}
                      initial={{ scaleY: 0 }}
                      whileHover={{ scaleY: 1 }}
                      transition={{ duration: 0.3 }}
                      style={{ transformOrigin: "top" }}
                    />

                    {/* Icon Container */}
                    <motion.div
                      className={`flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-xl lg:rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center shadow-lg relative z-10`}
                      whileHover={{
                        scale: 1.1,
                        rotate: [0, -5, 5, 0],
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      <Icon
                        className="w-8 h-8 lg:w-10 lg:h-10 text-theme-surface"
                        strokeWidth={2.5}
                      />

                      {/* Icon Glow */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} rounded-xl lg:rounded-2xl blur-lg opacity-0 group-hover:opacity-50`}
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 0.5 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 relative z-10">
                      <h3 className="text-2xl lg:text-3xl font-black text-white mb-2 tracking-tight">
                        {benefit.title}
                      </h3>
                      <p className="text-base lg:text-lg text-theme-muted leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>

                    {/* Arrow Indicator */}
                    <motion.div
                      className="flex-shrink-0 relative z-10"
                      initial={{ x: 0, opacity: 0.5 }}
                      whileHover={{ x: 5, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Zap className="w-6 h-6 lg:w-8 lg:h-8 text-brand-amber-400/50 group-hover:text-brand-amber-400" />
                    </motion.div>

                    {/* Bottom Highlight */}
                    <motion.div
                      className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-100`}
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                      style={{ transformOrigin: "left" }}
                    />
                  </div>

                  {/* Outer Glow Effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-10 blur-xl rounded-2xl -z-10`}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom CTA Accent */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              className="inline-flex items-center gap-3 px-6 py-3 border border-brand-amber-400/30 rounded-full bg-brand-amber-500/5"
              whileHover={{
                scale: 1.05,
                borderColor: "rgba(251, 191, 36, 0.5)",
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 rounded-full bg-brand-amber-400"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-brand-amber-400 font-bold text-sm lg:text-base uppercase tracking-wider">
                  Excellence in Every Class
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyThisClassSection;

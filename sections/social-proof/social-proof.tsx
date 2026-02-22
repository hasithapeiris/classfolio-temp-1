"use client";

import { Award, TrendingUp, Users, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";

const SocialProofSection = () => {
  const results = [
    {
      stat: "85%",
      label: "A & B සාමාර්ථ",
      description: "2025 A/L කණ්ඩායම",
      gradient: "from-brand-amber-400 to-brand-yellow-500",
    },
    {
      stat: "120+",
      label: "සමත්වූ සිසුන්",
      description: "2020 සිට",
      gradient: "from-brand-red-400 to-brand-amber-400",
    },
    {
      stat: "4.8/5",
      label: "සාමාන්‍ය අගය",
      description: "සිසුන්ගේ අදහස්",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
    },
  ];

  const testimonials = [
    {
      name: "Kasun Perera",
      school: "Ananda College, Colombo",
      grade: "A Pass - 2025",
      quote:
        "සතිපතා ලැබුණු ආදර්ශ ප්‍රශ්න පත්‍ර සහ ගැටලු නිරාකරණය කිරීමේ සැසි මා හට විශාල පිටිවහලක් වුණා. සර්ගේ උගන්වන ක්‍රමය ඉතා පැහැදිලියි.",
    },
    {
      name: "Nethmi Silva",
      school: "Visakha Vidyalaya",
      grade: "A Pass - 2025",
      quote:
        "පසුගිය ප්‍රශ්න පත්‍ර සාකච්ඡා කිරීමෙන් විභාගයේදී ලකුණු ලැබෙන ආකාරය ගැන හොඳ අවබෝධයක් ලැබුණා. මාස 6ක් වැනි කෙටි කාලයකින් මා තුළ ලොකු විශ්වාසයක් ඇති වුණා.",
    },
    {
      name: "Ravindu Fernando",
      school: "Royal College",
      grade: "B Pass - 2025",
      quote:
        "කුඩා කණ්ඩායම් ලෙස ඉගැන්වීම නිසා ඕනෑම ප්‍රශ්නයක් නිදහසේ ඇසීමට අවස්ථාව ලැබුණා. පන්ති පටිගත කිරීම් විභාගයට පෙර නැවත පාඩම් බැලުމට ගොඩක් උදව් වුණා.",
    },
    {
      name: "Ishara Wickramasinghe",
      school: "Ladies' College, Colombo",
      grade: "A Pass - 2024",
      quote:
        "මම සහභාගී වූ හොඳම ICT පන්තිය. දත්ත සමුදාය වැනි සංකීර්ණ කොටස් සර් ඉතා සරලව පැහැදිලි කර දෙනවා. අනිවාර්යයෙන්ම නිර්දේශ කරනවා!",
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden font-maname">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-brand-red-950/20 to-theme-bg" />

      {/* Animated Background Orbs */}
      <motion.div
        className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-gradient-to-br from-brand-amber-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-br from-brand-red-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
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
                සාක්ෂි සහිත විශිෂ්ඨත්වය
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
              <span className="bg-gradient-to-r from-brand-amber-400 via-brand-yellow-400 to-brand-amber-500 bg-clip-text text-transparent">
                විශිෂ්ඨ ප්‍රතිඵල
              </span>{" "}
              ඉහළම මට්ටමෙන්
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-lg lg:text-xl text-theme-muted max-w-2xl mx-auto font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              අපගේ සිසුන්ගේ සැබෑ ජයග්‍රහණ සහ ඔවුන්ගේ අදහස්.
            </motion.p>
          </motion.div>

          {/* Results Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {results.map((result, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative"
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Card */}
                <div className="relative bg-theme-surface/50 backdrop-blur-sm border border-theme-surface-2/50 rounded-2xl p-8 lg:p-10 text-center overflow-hidden group-hover:bg-theme-surface/70 group-hover:border-brand-amber-500/30 transition-all duration-300">
                  {/* Background Glow */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${result.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  />

                  {/* Icon */}
                  <motion.div
                    className="inline-flex mb-4"
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <div
                      className={`p-4 rounded-xl bg-gradient-to-br ${result.gradient}`}
                    >
                      <Award
                        className="w-8 h-8 text-theme-surface"
                        strokeWidth={2.5}
                      />
                    </div>
                  </motion.div>

                  {/* Stat */}
                  <motion.div
                    className={`text-6xl lg:text-7xl font-black bg-gradient-to-r ${result.gradient} bg-clip-text text-transparent mb-3`}
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    {result.stat}
                  </motion.div>

                  {/* Label */}
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                    {result.label}
                  </h3>

                  {/* Description */}
                  <p className="text-sm lg:text-base text-theme-muted font-medium">
                    {result.description}
                  </p>

                  {/* Bottom Accent */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${result.gradient} opacity-0 group-hover:opacity-100`}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformOrigin: "center" }}
                  />
                </div>

                {/* Outer Glow */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${result.gradient} opacity-0 group-hover:opacity-10 blur-2xl rounded-2xl -z-10`}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl lg:text-4xl font-black text-white mb-2">
              Student{" "}
              <span className="bg-gradient-to-r from-brand-amber-400 to-brand-yellow-400 bg-clip-text text-transparent">
                Testimonials
              </span>
            </h3>
            <p className="text-theme-muted">
              Hear from our successful students
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Card */}
                <div className="relative bg-theme-surface/40 backdrop-blur-sm border border-theme-surface-2/50 rounded-2xl p-6 lg:p-8 overflow-hidden group-hover:bg-theme-surface/60 group-hover:border-brand-amber-500/20 transition-all duration-300">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                    <Quote
                      className="w-16 h-16 text-brand-amber-400"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                      >
                        <Star className="w-5 h-5 fill-brand-amber-400 text-brand-amber-400" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-theme-body text-base lg:text-lg leading-relaxed mb-6 relative z-10">
                    "{testimonial.quote}"
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-theme-border to-transparent mb-4" />

                  {/* Student Info */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">
                        {testimonial.name}
                      </h4>
                      <p className="text-theme-muted text-sm mb-1">
                        {testimonial.school}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="inline-block px-3 py-1 bg-gradient-to-r from-brand-amber-400/20 to-brand-yellow-400/20 border border-brand-amber-400/30 rounded-full text-brand-amber-400 text-xs font-bold">
                        {testimonial.grade}
                      </span>
                    </div>
                  </div>

                  {/* Hover Accent */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-amber-400 to-brand-yellow-400 opacity-0 group-hover:opacity-100"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformOrigin: "left" }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-theme-surface/50 backdrop-blur-sm border border-brand-amber-400/30 rounded-full">
              <TrendingUp
                className="w-5 h-5 text-brand-amber-400"
                strokeWidth={2.5}
              />
              <span className="text-white font-bold text-sm lg:text-base">
                Join our next successful batch
              </span>
              <div className="flex items-center gap-1">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-brand-amber-400"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;

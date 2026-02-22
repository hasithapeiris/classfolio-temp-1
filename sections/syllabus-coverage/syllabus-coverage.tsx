"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle2, BookOpen, Layers, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SyllabusCoverageSection = () => {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);

  const modules = [
    {
      title: "දත්ත සමුදාය කළමනාකරණ පද්ධති (DBMS)",
      icon: Layers,
      gradient: "from-brand-red-500 to-brand-amber-500",
      topics: [
        "දත්ත සමුදාය සැලසුම් කිරීම සහ ER සටහන්",
        "Normalization (1NF, 2NF, 3NF, BCNF)",
        "SQL විමසුම් සහ දත්ත හැසිරවීම",
        "ගනුදෙනු සහ ACID ලක්ෂණ",
        "දත්ත සමුදාය ආරක්ෂාව සහ ඒකාබද්ධතාවය",
      ],
    },
    {
      title: "ක්‍රමලේඛන සංකල්ප (Programming)",
      icon: Zap,
      gradient: "from-brand-amber-500 to-brand-yellow-400",
      topics: [
        "වස්තු නැඹුරු ක්‍රමලේඛනය (OOP)",
        "දත්ත ව්‍යුහයන් සහ ඇල්ගොරිතම",
        "ගැටලු විසඳීමේ තාක්ෂණික ක්‍රම",
        "Recursion සහ dynamic programming",
        "කේත ප්‍රශස්තකරණ උපාය මාර්ග",
      ],
    },
    {
      title: "පරිගණක නිර්මාණ ශිල්පය",
      icon: BookOpen,
      gradient: "from-brand-yellow-400 to-brand-amber-500",
      topics: [
        "CPU සංවිධානය සහ උපදෙස් චක්‍රය",
        "මතක ධුරාවලිය සහ Cache මතකය",
        "I/O පද්ධති සහ පර්යන්ත උපාංග",
        "Assembly භාෂාවේ මූලික කරුණු",
        "කාර්ය සාධන මිනුම්",
      ],
    },
    {
      title: "ජාලකරණය හා සන්නිවේදනය",
      icon: Layers,
      gradient: "from-brand-amber-500 to-brand-red-500",
      topics: [
        "OSI සහ TCP/IP ආකෘති",
        "ජාල කෙටුම්පත් සහ ප්‍රමිතීන්",
        "IP ලිපින සහ Subnetting",
        "ජාල ආරක්ෂණයේ මූලික කරුණු",
        "රැහැන් රහිත සහ ජංගම ජාල",
      ],
    },
    {
      title: "පසුගිය විභාග ප්‍රශ්න පත්‍ර ප්‍රගුණ කිරීම",
      icon: CheckCircle2,
      gradient: "from-brand-red-400 to-brand-amber-400",
      topics: [
        "2015-2025 පසුගිය ප්‍රශ්න පත්‍ර විශ්ලේෂණය",
        "පොදු ප්‍රශ්න රටාවන්",
        "විභාග උපාය මාර්ග සහ කාල කළමනාකරණය",
        "ලකුණු ලබා දීමේ ක්‍රමය අවබෝධ කර ගැනීම",
        "පුනරීක්ෂණ ක්‍රම",
      ],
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

  const moduleVariants: any = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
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
    <section className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden font-maname">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-theme-surface to-theme-bg" />

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-gradient-to-br from-brand-amber-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 100, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-gradient-to-br from-brand-red-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -100, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Floating Shapes */}
      <motion.div
        className="absolute top-1/4 right-[10%] w-40 h-40 border border-brand-amber-500/10 rotate-45"
        animate={{
          rotate: [45, 135, 45],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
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
                සම්පූර්ණ විෂය නිර්දේශය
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
                විෂය නිර්දේශය
              </span>{" "}
              බැලූ බැල්මට
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-lg lg:text-xl text-theme-muted max-w-2xl mx-auto font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              උසස් පෙළ තොරතුරු හා සන්නිවේදන තාක්ෂණ විෂය සඳහා ඔබ ඉගෙන ගත යුතු
              සියලුම දෑ.
            </motion.p>
          </motion.div>

          {/* Accordion Modules */}
          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {modules.map((module, index) => {
              const Icon = module.icon;
              const isExpanded = expandedModule === index;

              return (
                <motion.div
                  key={index}
                  variants={moduleVariants}
                  className="group relative"
                >
                  {/* Module Card */}
                  <motion.div
                    className={`relative bg-theme-surface/40 backdrop-blur-sm border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isExpanded
                        ? "border-brand-amber-500/50 bg-theme-surface/60"
                        : "border-theme-surface-2/50 hover:border-theme-border/50"
                    }`}
                    whileHover={{ scale: isExpanded ? 1 : 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Header - Always Visible */}
                    <button
                      onClick={() =>
                        setExpandedModule(isExpanded ? null : index)
                      }
                      className="w-full p-6 lg:p-8 flex items-center gap-6 text-left"
                    >
                      {/* Icon */}
                      <motion.div
                        className={`flex-shrink-0 w-14 h-14 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-br ${module.gradient} flex items-center justify-center shadow-lg`}
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon
                          className="w-7 h-7 lg:w-8 lg:h-8 text-theme-surface"
                          strokeWidth={2.5}
                        />
                      </motion.div>

                      {/* Title */}
                      <div className="flex-1">
                        <h3 className="text-2xl lg:text-3xl font-black text-white tracking-tight">
                          {module.title}
                        </h3>
                        <p className="text-sm lg:text-base text-theme-muted mt-1">
                          {module.topics.length} key topics covered
                        </p>
                      </div>

                      {/* Chevron */}
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown
                          className={`w-7 h-7 transition-colors duration-300 ${
                            isExpanded
                              ? "text-brand-amber-400"
                              : "text-theme-muted-2"
                          }`}
                          strokeWidth={3}
                        />
                      </motion.div>
                    </button>

                    {/* Expandable Content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 lg:px-8 pb-6 lg:pb-8 pt-2">
                            {/* Divider */}
                            <motion.div
                              className={`h-0.5 bg-gradient-to-r ${module.gradient} mb-6 rounded-full`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.5, delay: 0.1 }}
                              style={{ transformOrigin: "left" }}
                            />

                            {/* Topics Checklist */}
                            <div className="grid gap-3">
                              {module.topics.map((topic, topicIndex) => (
                                <motion.div
                                  key={topicIndex}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.4,
                                    delay: topicIndex * 0.05,
                                  }}
                                  className="flex items-start gap-4 group/item"
                                >
                                  {/* Checkmark */}
                                  <motion.div
                                    whileHover={{ scale: 1.2, rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                  >
                                    <CheckCircle2
                                      className={`w-6 h-6 flex-shrink-0 text-brand-amber-400 mt-0.5`}
                                      strokeWidth={2.5}
                                    />
                                  </motion.div>

                                  {/* Topic Text */}
                                  <span className="text-base lg:text-lg text-theme-body group-hover/item:text-white transition-colors duration-200">
                                    {topic}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Accent Line */}
                    <motion.div
                      className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${module.gradient}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isExpanded ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                      style={{ transformOrigin: "left" }}
                    />
                  </motion.div>

                  {/* Glow Effect */}
                  {isExpanded && (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${module.gradient} opacity-10 blur-xl rounded-2xl -z-10`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom Stats */}
          <motion.div
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {[
              {
                label: "Total Topics",
                value: "25+",
                gradient: "from-brand-red-500 to-brand-amber-500",
              },
              {
                label: "Past Papers",
                value: "10 Years",
                gradient: "from-brand-amber-500 to-brand-yellow-400",
              },
              {
                label: "Practice Tests",
                value: "Weekly",
                gradient: "from-brand-yellow-400 to-brand-amber-500",
              },
              {
                label: "Coverage",
                value: "100%",
                gradient: "from-brand-amber-500 to-brand-red-500",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-theme-surface/40 backdrop-blur-sm border border-theme-surface-2/50 rounded-xl hover:border-brand-amber-500/30 transition-colors duration-300"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div
                  className={`text-3xl lg:text-4xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}
                >
                  {stat.value}
                </div>
                <div className="text-sm lg:text-base text-theme-muted font-semibold uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SyllabusCoverageSection;

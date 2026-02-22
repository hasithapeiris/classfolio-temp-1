"use client";

import {
  Award,
  BookOpen,
  Users,
  TrendingUp,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const TeacherProfileSection = () => {
  const credentials = [
    {
      icon: GraduationCap,
      title: "BSc Computer Science",
      subtitle: "University of Colombo",
      gradient: "from-brand-red-500 to-brand-amber-500",
    },
    {
      icon: Briefcase,
      title: "Teaching Since 2018",
      subtitle: "8+ years experience",
      gradient: "from-brand-amber-500 to-brand-yellow-400",
    },
    {
      icon: Users,
      title: "500+ Students",
      subtitle: "Successfully taught",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
    },
    {
      icon: Award,
      title: "90% Success Rate",
      subtitle: "A & B passes",
      gradient: "from-brand-amber-500 to-brand-red-500",
    },
  ];

  const teachingApproach = [
    {
      icon: BookOpen,
      title: "Concept-First Learning",
      description: "Deep understanding over memorization",
    },
    {
      icon: TrendingUp,
      title: "Exam-Focused Strategy",
      description: "Past papers and marking schemes mastery",
    },
    {
      icon: Users,
      title: "Student-Centered Approach",
      description: "Individual attention and personalized support",
    },
  ];

  return (
    <section className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-theme-surface to-theme-bg" />

      {/* Animated Orbs */}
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
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-sm lg:text-base font-bold uppercase tracking-widest text-brand-amber-400/80 px-4 py-2 border border-brand-amber-400/30 rounded-full bg-brand-amber-500/5">
                Your Instructor
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h2
              className="text-5xl lg:text-7xl font-black text-white tracking-tight leading-none mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Meet Your{" "}
              <span className="bg-gradient-to-r from-brand-amber-400 via-brand-yellow-400 to-brand-amber-500 bg-clip-text text-transparent">
                Teacher
              </span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-lg lg:text-xl text-theme-muted max-w-2xl mx-auto font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Experienced educator dedicated to your A/L success
            </motion.p>
          </motion.div>

          {/* Main Profile Card */}
          <motion.div
            className="mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative bg-theme-surface/50 backdrop-blur-sm border border-theme-surface-2/50 rounded-3xl overflow-hidden">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-amber-500/5 via-transparent to-brand-red-500/5" />

              {/* Content Grid */}
              <div className="relative z-10 grid lg:grid-cols-5 gap-8 lg:gap-12 p-8 lg:p-12">
                {/* Photo Column */}
                <motion.div
                  className="lg:col-span-2 flex justify-center lg:justify-start"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="relative">
                    {/* Photo Container */}
                    <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden">
                      <Image
                        src="/persona.png"
                        alt="Teacher"
                        fill
                        className="object-cover"
                        priority
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-theme-surface/50 to-transparent" />
                    </div>

                    {/* Decorative Border */}
                    <motion.div
                      className="absolute -inset-4 border-2 border-brand-amber-500/20 rounded-3xl -z-10"
                      animate={{
                        rotate: [0, 2, 0],
                        scale: [1, 1.02, 1],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Corner Accent */}
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-brand-amber-400 to-brand-yellow-500 rounded-2xl -z-20 blur-xl opacity-50" />
                  </div>
                </motion.div>

                {/* Info Column */}
                <div className="lg:col-span-3 flex flex-col justify-center">
                  {/* Name - Sinhala */}
                  <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <h3 className="font-fm-basuru text-6xl lg:text-7xl font-bold text-white mb-2">
                      rúÿ nKavdrkdhl
                    </h3>
                    <p className="font-fm-malithi text-brand-red-400 font-semibold text-xl lg:text-2xl">
                      ysf;k foa fjkakE" fjk foa ys;d.kak nE'
                    </p>
                  </motion.div>

                  {/* Credentials Grid */}
                  <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    {credentials.map((cred, index) => {
                      const Icon = cred.icon;
                      return (
                        <motion.div
                          key={index}
                          className="group relative"
                          whileHover={{ scale: 1.03, y: -2 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="relative bg-theme-surface-2/50 backdrop-blur-sm border border-theme-border/50 rounded-xl p-4 overflow-hidden group-hover:border-brand-amber-500/30 transition-all duration-300">
                            {/* Hover Glow */}
                            <motion.div
                              className={`absolute inset-0 bg-gradient-to-br ${cred.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                            />

                            <div className="relative z-10 flex items-start gap-3">
                              <div
                                className={`p-2 rounded-lg bg-gradient-to-br ${cred.gradient}`}
                              >
                                <Icon
                                  className="w-5 h-5 text-theme-surface"
                                  strokeWidth={2.5}
                                />
                              </div>
                              <div>
                                <h4 className="text-white font-bold text-base lg:text-lg leading-tight mb-1">
                                  {cred.title}
                                </h4>
                                <p className="text-theme-muted text-sm font-medium">
                                  {cred.subtitle}
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>

                  {/* Quote/Philosophy */}
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <div className="border-l-4 border-brand-amber-400 pl-4 lg:pl-6">
                      <p className="text-theme-body text-base lg:text-lg italic leading-relaxed">
                        "My goal is not just to help you pass exams, but to
                        build a strong foundation in ICT that will serve you
                        throughout your career."
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Accent */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-red-500 via-brand-amber-400 to-brand-yellow-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.6 }}
                style={{ transformOrigin: "left" }}
              />
            </div>
          </motion.div>

          {/* Teaching Approach */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            {/* Section Title */}
            <motion.h3
              className="text-3xl lg:text-4xl font-black text-white text-center mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Teaching{" "}
              <span className="bg-gradient-to-r from-brand-amber-400 to-brand-yellow-400 bg-clip-text text-transparent">
                Philosophy
              </span>
            </motion.h3>

            {/* Approach Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teachingApproach.map((approach, index) => {
                const Icon = approach.icon;
                return (
                  <motion.div
                    key={index}
                    className="group relative"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -8 }}
                  >
                    <div className="relative bg-theme-surface/40 backdrop-blur-sm border border-theme-surface-2/50 rounded-2xl p-6 lg:p-8 text-center overflow-hidden group-hover:bg-theme-surface/60 group-hover:border-brand-amber-500/30 transition-all duration-300">
                      {/* Background Glow */}
                      <motion.div className="absolute inset-0 bg-gradient-to-br from-brand-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Icon */}
                      <motion.div
                        className="inline-flex p-4 rounded-xl bg-gradient-to-br from-brand-amber-400 to-brand-yellow-500 mb-4"
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon
                          className="w-8 h-8 text-theme-surface"
                          strokeWidth={2.5}
                        />
                      </motion.div>

                      {/* Title */}
                      <h4 className="text-xl lg:text-2xl font-black text-white mb-3">
                        {approach.title}
                      </h4>

                      {/* Description */}
                      <p className="text-theme-muted text-sm lg:text-base leading-relaxed">
                        {approach.description}
                      </p>

                      {/* Bottom Accent */}
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-amber-400 to-brand-yellow-500 opacity-0 group-hover:opacity-100"
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                        style={{ transformOrigin: "center" }}
                      />
                    </div>

                    {/* Outer Glow */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-brand-amber-400 to-brand-yellow-500 opacity-0 group-hover:opacity-10 blur-2xl rounded-2xl -z-10"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 0.1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TeacherProfileSection;


"use client";

import { Phone, MessageCircle, Edit3, Users, Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const CTASection = () => {
  const ctaButtons = [
    {
      icon: MessageCircle,
      label: "Join via WhatsApp",
      action: "070 177 0040",
      href: "https://wa.me/94701770040",
      gradient: "from-brand-green-500 to-brand-emerald-500",
      hoverGradient: "from-brand-green-400 to-brand-emerald-400",
      description: "Get instant response",
      primary: true,
    },
    {
      icon: Phone,
      label: "Call Teacher",
      action: "070 177 0040",
      href: "tel:+94701770040",
      gradient: "from-brand-amber-500 to-brand-yellow-500",
      hoverGradient: "from-brand-amber-400 to-brand-yellow-400",
      description: "Speak directly",
      primary: false,
    },
    {
      icon: Edit3,
      label: "Register Now",
      action: "Fill Application",
      href: "#register",
      gradient: "from-brand-red-500 to-brand-amber-500",
      hoverGradient: "from-brand-red-400 to-brand-amber-400",
      description: "Secure your seat",
      primary: false,
    },
  ];

  const urgencyItems = [
    {
      icon: Users,
      text: "Only 8 seats left",
      subtext: "in Theory Batch",
      gradient: "from-brand-red-500 to-brand-amber-500",
    },
    {
      icon: Clock,
      text: "New batch starts",
      subtext: "February 1st, 2026",
      gradient: "from-brand-amber-500 to-brand-yellow-400",
    },
    {
      icon: Zap,
      text: "Early bird discount",
      subtext: "Ends this week",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
    },
  ];

  return (
    <section className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden">
      {/* Dramatic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-red-950/30 via-theme-surface to-brand-amber-950/20" />

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-to-br from-brand-amber-500/20 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-brand-red-500/20 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.2, 0.3, 0.2],
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.8)_100%)]" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating Shapes */}
      <motion.div
        className="absolute top-1/4 right-[10%] w-48 h-48 border-2 border-brand-amber-500/20 rounded-full"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Urgency Banner */}
          <motion.div
            className="mb-12 lg:mb-16"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {urgencyItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="group relative"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="relative bg-theme-surface/60 backdrop-blur-sm border border-theme-surface-2/50 rounded-xl p-4 lg:p-5 overflow-hidden group-hover:border-brand-amber-500/30 transition-all duration-300">
                      {/* Background Glow */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                      />

                      <div className="relative z-10 flex items-center gap-3">
                        <div
                          className={`p-2 lg:p-3 rounded-lg bg-gradient-to-br ${item.gradient}`}
                        >
                          <Icon
                            className="w-5 h-5 lg:w-6 lg:h-6 text-theme-surface"
                            strokeWidth={2.5}
                          />
                        </div>
                        <div>
                          <p className="text-base lg:text-lg font-black text-white leading-tight">
                            {item.text}
                          </p>
                          <p className="text-xs lg:text-sm text-theme-muted font-medium">
                            {item.subtext}
                          </p>
                        </div>
                      </div>

                      {/* Pulsing Indicator */}
                      <motion.div
                        className={`absolute top-3 right-3 w-2 h-2 rounded-full bg-gradient-to-r ${item.gradient}`}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [1, 0.5, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Main CTA Content */}
          <motion.div
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge */}
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-brand-amber-400/30 rounded-full bg-brand-amber-500/10">
                <motion.div
                  className="w-2 h-2 rounded-full bg-brand-amber-400"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm lg:text-base font-bold uppercase tracking-widest text-brand-amber-400">
                  Don't Miss Out
                </span>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-5xl lg:text-7xl font-black text-white tracking-tight leading-none mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Ready to{" "}
              <span className="bg-gradient-to-r from-brand-amber-400 via-brand-yellow-400 to-brand-amber-500 bg-clip-text text-transparent">
                Excel
              </span>
              <br />
              in Your A/L?
            </motion.h2>

            {/* Subheading */}
            <motion.p
              className="text-xl lg:text-2xl text-theme-body font-medium max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Join hundreds of successful students. Limited seats available for
              the new batch starting{" "}
              <span className="text-brand-amber-400 font-bold">February 2026</span>
            </motion.p>
          </motion.div>

          {/* CTA Buttons Grid */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {ctaButtons.map((button, index) => {
              const Icon = button.icon;
              return (
                <motion.a
                  key={index}
                  href={button.href}
                  target={button.href.startsWith("http") ? "_blank" : "_self"}
                  rel={
                    button.href.startsWith("http") ? "noopener noreferrer" : ""
                  }
                  className={`group relative block ${
                    button.primary ? "lg:col-span-3" : ""
                  }`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className={`relative overflow-hidden rounded-2xl ${
                      button.primary ? "p-8 lg:p-12" : "p-6 lg:p-8"
                    }`}
                  >
                    {/* Animated Background */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${button.gradient}`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />

                    {/* Shimmer Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />

                    {/* Content */}
                    <div
                      className={`relative z-10 flex items-center ${
                        button.primary
                          ? "justify-center gap-6 lg:gap-8"
                          : "justify-between gap-4"
                      }`}
                    >
                      <div
                        className={button.primary ? "text-center" : "flex-1"}
                      >
                        {/* Icon for Primary */}
                        {button.primary &&
                          button.label === "Join via WhatsApp" && (
                            <motion.div
                              className="inline-block mb-4"
                              whileHover={{ rotate: [0, -10, 10, 0] }}
                              transition={{ duration: 0.5 }}
                            >
                              <Image
                                src="/whatsapp.svg"
                                width={64}
                                height={64}
                                alt="WhatsApp"
                                className="w-16 h-16 lg:w-20 lg:h-20"
                              />
                            </motion.div>
                          )}
                        {button.primary &&
                          button.label !== "Join via WhatsApp" && (
                            <motion.div
                              className="inline-flex p-4 lg:p-5 rounded-2xl bg-theme-surface/30 mb-4"
                              whileHover={{ rotate: [0, -10, 10, 0] }}
                              transition={{ duration: 0.5 }}
                            >
                              <Icon
                                className="w-10 h-10 lg:w-12 lg:h-12 text-theme-surface"
                                strokeWidth={2.5}
                              />
                            </motion.div>
                          )}

                        <h3
                          className={`font-black text-theme-surface ${
                            button.primary
                              ? "text-3xl lg:text-5xl mb-2"
                              : "text-xl lg:text-2xl mb-1"
                          }`}
                        >
                          {button.label}
                        </h3>
                        <p
                          className={`font-bold text-theme-surface-2 ${
                            button.primary
                              ? "text-2xl lg:text-3xl mb-2"
                              : "text-base lg:text-lg"
                          }`}
                        >
                          {button.action}
                        </p>
                        <p className="text-sm lg:text-base text-theme-border font-semibold">
                          {button.description}
                        </p>
                      </div>

                      {/* Icon for Non-Primary */}
                      {!button.primary && (
                        <motion.div
                          className="flex-shrink-0"
                          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <div className="p-3 lg:p-4 rounded-xl bg-theme-surface/30">
                            <Icon
                              className="w-8 h-8 lg:w-10 lg:h-10 text-theme-surface"
                              strokeWidth={2.5}
                            />
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Hover Glow */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${button.hoverGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    />
                  </div>

                  {/* Outer Shadow */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${button.gradient} opacity-0 group-hover:opacity-30 blur-2xl rounded-2xl -z-10`}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.3 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Bottom Reassurance */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-6 lg:gap-8 text-theme-muted">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-green-500 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="font-semibold">No Registration Fee</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-green-500 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="font-semibold">Free Trial Class</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-green-500 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="font-semibold">Pay Monthly</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;


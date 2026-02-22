"use client";

import { useState } from "react";
import {
  MapPin,
  Video,
  Download,
  Play,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

const LocationOnlineSection = () => {
  const [activeTab, setActiveTab] = useState<"online" | "physical">("online");

  const onlineFeatures = [
    {
      icon: Video,
      title: "Zoom Live Classes",
      description: "Interactive sessions with screen sharing and whiteboard",
      gradient: "from-brand-red-500 to-brand-amber-500",
    },
    {
      icon: Download,
      title: "Recorded Sessions",
      description: "Access all class recordings anytime for revision",
      gradient: "from-brand-amber-500 to-brand-yellow-400",
    },
    {
      icon: Globe,
      title: "Learning Portal",
      description: "Notes, model papers, and resources in one place",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
    },
  ];

  const physicalDetails = {
    address: "123 Galle Road, Colombo 03",
    landmark: "Near Royal College Main Gate",
    city: "Colombo, Sri Lanka",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.798467085374!2d79.8612397!3d6.9270786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae259692f3f3f3f%3A0x3f3f3f3f3f3f3f3f!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1234567890",
  };

  return (
    <section className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-theme-surface to-theme-bg" />

      {/* Animated Orbs */}
      <motion.div
        className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gradient-to-br from-brand-amber-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-gradient-to-br from-brand-red-500/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.3, 0.2],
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
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-sm lg:text-base font-bold uppercase tracking-widest text-brand-amber-400/80 px-4 py-2 border border-brand-amber-400/30 rounded-full bg-brand-amber-500/5">
                Where We Meet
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
              <span className="bg-gradient-to-r from-white via-brand-amber-100 to-brand-amber-400 bg-clip-text text-transparent">
                Class
              </span>{" "}
              Location
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-lg lg:text-xl text-theme-muted max-w-2xl mx-auto font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Choose between online convenience or in-person interaction
            </motion.p>
          </motion.div>

          {/* Tab Switcher */}
          <motion.div
            className="flex justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.button
              onClick={() => setActiveTab("online")}
              className={`relative px-8 py-4 rounded-full font-bold text-base lg:text-lg transition-all duration-300 ${
                activeTab === "online" ? "text-theme-surface" : "text-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeTab === "online" && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-brand-amber-400 to-brand-yellow-500 rounded-full"
                  layoutId="activeTabBg"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {activeTab !== "online" && (
                <div className="absolute inset-0 bg-theme-surface-2/50 rounded-full border border-theme-border/50" />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Video className="w-5 h-5" strokeWidth={2.5} />
                Online Classes
              </span>
            </motion.button>

            <motion.button
              onClick={() => setActiveTab("physical")}
              className={`relative px-8 py-4 rounded-full font-bold text-base lg:text-lg transition-all duration-300 ${
                activeTab === "physical" ? "text-theme-surface" : "text-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeTab === "physical" && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-brand-amber-400 to-brand-yellow-500 rounded-full"
                  layoutId="activeTabBg"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {activeTab !== "physical" && (
                <div className="absolute inset-0 bg-theme-surface-2/50 rounded-full border border-theme-border/50" />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <MapPin className="w-5 h-5" strokeWidth={2.5} />
                Physical Classes
              </span>
            </motion.button>
          </motion.div>

          {/* Content Area */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Online Content */}
            {activeTab === "online" && (
              <div>
                {/* Main Info Card */}
                <motion.div
                  className="relative bg-theme-surface/50 backdrop-blur-sm border border-theme-surface-2/50 rounded-3xl p-8 lg:p-12 mb-8 overflow-hidden"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-amber-500/5 to-transparent" />

                  {/* Content */}
                  <div className="relative z-10 text-center mb-8">
                    <motion.div
                      className="inline-flex p-6 rounded-2xl bg-gradient-to-br from-brand-amber-400 to-brand-yellow-500 mb-6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        delay: 0.2,
                      }}
                    >
                      <Video
                        className="w-12 h-12 lg:w-16 lg:h-16 text-theme-surface"
                        strokeWidth={2.5}
                      />
                    </motion.div>

                    <h3 className="text-3xl lg:text-4xl font-black text-white mb-3">
                      100% Online via Zoom
                    </h3>
                    <p className="text-lg lg:text-xl text-theme-muted max-w-2xl mx-auto">
                      Learn from anywhere with our interactive online classes.
                      All you need is a device and internet connection.
                    </p>
                  </div>

                  {/* Zoom Meeting Info */}
                  <motion.div
                    className="bg-theme-surface-2/50 border border-theme-border/50 rounded-2xl p-6 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div>
                        <p className="text-sm text-theme-muted font-semibold uppercase tracking-wider mb-1">
                          Meeting Link
                        </p>
                        <p className="text-xl lg:text-2xl font-bold text-brand-amber-400">
                          Sent via WhatsApp before class
                        </p>
                      </div>
                      <motion.div
                        className="flex items-center gap-2 px-4 py-2 bg-brand-green-500/10 border border-brand-green-500/30 rounded-full"
                        animate={{
                          scale: [1, 1.05, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <div className="w-2 h-2 rounded-full bg-brand-green-500" />
                        <span className="text-brand-green-400 font-bold text-sm">
                          Join Instantly
                        </span>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Bottom Accent */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-amber-400 to-brand-yellow-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{ transformOrigin: "left" }}
                  />
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {onlineFeatures.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <motion.div
                        key={index}
                        className="group relative"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -8 }}
                      >
                        <div className="relative bg-theme-surface/40 backdrop-blur-sm border border-theme-surface-2/50 rounded-2xl p-6 lg:p-8 overflow-hidden group-hover:bg-theme-surface/60 group-hover:border-brand-amber-500/30 transition-all duration-300">
                          {/* Hover Glow */}
                          <motion.div
                            className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                          />

                          {/* Icon */}
                          <motion.div
                            className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4`}
                            whileHover={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 0.5 }}
                          >
                            <Icon
                              className="w-7 h-7 text-theme-surface"
                              strokeWidth={2.5}
                            />
                          </motion.div>

                          {/* Title */}
                          <h4 className="text-xl lg:text-2xl font-black text-white mb-2">
                            {feature.title}
                          </h4>

                          {/* Description */}
                          <p className="text-theme-muted text-sm lg:text-base leading-relaxed">
                            {feature.description}
                          </p>

                          {/* Bottom Accent */}
                          <motion.div
                            className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100`}
                            initial={{ scaleX: 0 }}
                            whileHover={{ scaleX: 1 }}
                            transition={{ duration: 0.3 }}
                            style={{ transformOrigin: "center" }}
                          />
                        </div>

                        {/* Outer Glow */}
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 blur-2xl rounded-2xl -z-10`}
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 0.1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Physical Content */}
            {activeTab === "physical" && (
              <div>
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Map Column */}
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="relative bg-theme-surface/50 backdrop-blur-sm border border-theme-surface-2/50 rounded-2xl overflow-hidden h-full min-h-[400px]">
                      {/* Map Embed */}
                      <iframe
                        src={physicalDetails.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0, minHeight: "400px" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="rounded-2xl"
                      />
                    </div>
                  </motion.div>

                  {/* Details Column */}
                  <motion.div
                    className="flex flex-col justify-center"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    {/* Address Card */}
                    <div className="relative bg-theme-surface/50 backdrop-blur-sm border border-theme-surface-2/50 rounded-2xl p-8 mb-6 overflow-hidden">
                      {/* Background Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-amber-500/5 to-transparent" />

                      {/* Content */}
                      <div className="relative z-10">
                        <motion.div
                          className="inline-flex p-4 rounded-xl bg-gradient-to-br from-brand-red-500 to-brand-amber-500 mb-6"
                          whileHover={{ rotate: [0, -10, 10, 0] }}
                          transition={{ duration: 0.5 }}
                        >
                          <MapPin
                            className="w-8 h-8 text-theme-surface"
                            strokeWidth={2.5}
                          />
                        </motion.div>

                        <h3 className="text-2xl lg:text-3xl font-black text-white mb-4">
                          Class Location
                        </h3>

                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <CheckCircle2
                              className="w-5 h-5 text-brand-amber-400 flex-shrink-0 mt-1"
                              strokeWidth={2.5}
                            />
                            <p className="text-lg text-theme-body">
                              {physicalDetails.address}
                            </p>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle2
                              className="w-5 h-5 text-brand-amber-400 flex-shrink-0 mt-1"
                              strokeWidth={2.5}
                            />
                            <p className="text-lg text-theme-body">
                              {physicalDetails.landmark}
                            </p>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle2
                              className="w-5 h-5 text-brand-amber-400 flex-shrink-0 mt-1"
                              strokeWidth={2.5}
                            />
                            <p className="text-lg text-theme-body">
                              {physicalDetails.city}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Accent */}
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-red-500 to-brand-amber-500"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        style={{ transformOrigin: "left" }}
                      />
                    </div>

                    {/* Additional Info */}
                    <motion.div
                      className="grid grid-cols-2 gap-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="bg-theme-surface/40 backdrop-blur-sm border border-theme-surface-2/50 rounded-xl p-4 text-center">
                        <p className="text-sm text-theme-muted font-semibold uppercase tracking-wider mb-1">
                          Parking
                        </p>
                        <p className="text-lg font-bold text-white">
                          Available
                        </p>
                      </div>
                      <div className="bg-theme-surface/40 backdrop-blur-sm border border-theme-surface-2/50 rounded-xl p-4 text-center">
                        <p className="text-sm text-theme-muted font-semibold uppercase tracking-wider mb-1">
                          A/C Hall
                        </p>
                        <p className="text-lg font-bold text-white">Yes</p>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationOnlineSection;


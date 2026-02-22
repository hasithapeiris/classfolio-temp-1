"use client";

import { useState } from "react";
import {
  MapPin,
  Video,
  Download,
  Globe,
  CheckCircle2,
  MonitorPlay,
  MessageSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LocationOnlineSection = () => {
  const [activeTab, setActiveTab] = useState<"online" | "physical">("online");

  const onlineFeatures = [
    {
      icon: MonitorPlay,
      title: "සජීවී Zoom පන්ති",
      description:
        "සජීවීව ප්‍රශ්න ඇසීමට සහ අදහස් හුවමාරු කර ගැනීමට ඇති අවස්ථාව.",
      gradient: "from-brand-red-500 to-brand-amber-500",
    },
    {
      icon: Download,
      title: "පටිගත කිරීම් (Recordings)",
      description: "සෑම පන්තියකම පටිගත කිරීම් පන්තිය අවසන් වූ විගස ලබා දීම.",
      gradient: "from-brand-amber-500 to-brand-yellow-400",
    },
    {
      icon: MessageSquare,
      title: "විශේෂ WhatsApp සමූහය",
      description: "ඕනෑම වෙලාවක ගැටලු ඉදිරිපත් කිරීමට ඇති අවස්ථාව.",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
    },
  ];

  const physicalDetails = {
    address: "නො: 123, ගාලු පාර, කොළඹ 03",
    landmark: "රාජකීය විද්‍යාලය අසල",
    city: "කොළඹ, ශ්‍රී ලංකාව",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.798467085374!2d79.8612397!3d6.9270786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae259692f3f3f3f%3A0x3f3f3f3f3f3f3f3f!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1234567890",
  };

  return (
    <section
      className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden font-maname"
      id="location"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-theme-surface to-theme-bg" />

      {/* Animated Orbs */}
      <motion.div
        className="absolute top-1/4 left-0 w-96 h-96 bg-brand-amber-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <span className="inline-block text-sm lg:text-base font-bold uppercase tracking-widest text-brand-amber-400/80 px-4 py-2 border border-brand-amber-400/30 rounded-full bg-brand-amber-500/5 mb-6">
              පන්තිය පවත්වන ආකාරය
            </span>
            <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tight leading-none mb-4">
              පන්ති{" "}
              <span className="bg-gradient-to-r from-brand-amber-400 via-brand-yellow-400 to-brand-amber-500 bg-clip-text text-transparent">
                පවත්වන ස්ථානය
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-theme-muted max-w-2xl mx-auto font-medium">
              ඔබට පහසු පරිදි Online හෝ Physical පන්ති තෝරාගත හැකිය.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex justify-center gap-4 mb-16">
            <button
              onClick={() => setActiveTab("online")}
              className={`relative px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                activeTab === "online"
                  ? "text-theme-surface bg-brand-amber-400"
                  : "text-white bg-theme-surface/50 border border-theme-border/50"
              }`}
            >
              <div className="flex items-center gap-2">
                <Video size={20} />
                Online පන්තිය
              </div>
            </button>
            <button
              onClick={() => setActiveTab("physical")}
              className={`relative px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                activeTab === "physical"
                  ? "text-theme-surface bg-brand-amber-400"
                  : "text-white bg-theme-surface/50 border border-theme-border/50"
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                Physical පන්තිය
              </div>
            </button>
          </div>

          {/* Content Area */}
          <AnimatePresence mode="wait">
            {activeTab === "online" ? (
              <motion.div
                key="online"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {onlineFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-theme-surface/40 backdrop-blur-sm border border-theme-border/30 rounded-3xl p-8 hover:border-brand-amber-500/50 transition-all duration-300"
                  >
                    <div
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6`}
                    >
                      <feature.icon className="w-8 h-8 text-theme-surface" />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-4">
                      {feature.title}
                    </h4>
                    <p className="text-theme-muted leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="physical"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid lg:grid-cols-2 gap-12"
              >
                <div className="bg-theme-surface/40 backdrop-blur-sm border border-theme-border/30 rounded-3xl p-8 lg:p-12">
                  <div className="inline-flex p-4 rounded-2xl bg-brand-amber-500/10 text-brand-amber-400 mb-8">
                    <MapPin size={32} />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-6">
                    පන්ති පැවැත්වෙන ස්ථානය
                  </h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <CheckCircle2 className="text-brand-amber-400 shrink-0" />
                      <p className="text-xl text-white">
                        {physicalDetails.address}
                      </p>
                    </div>
                    <div className="flex gap-4">
                      <CheckCircle2 className="text-brand-amber-400 shrink-0" />
                      <p className="text-xl text-white">
                        {physicalDetails.landmark}
                      </p>
                    </div>
                    <div className="flex gap-4">
                      <CheckCircle2 className="text-brand-amber-400 shrink-0" />
                      <p className="text-xl text-white">
                        {physicalDetails.city}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-10">
                    <div className="p-4 bg-white/5 rounded-2xl text-center">
                      <p className="text-xs font-bold text-theme-muted uppercase mb-1">
                        වාහන නැවැත්වීම
                      </p>
                      <p className="text-white font-bold">පහසුකම් ඇත</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl text-center">
                      <p className="text-xs font-bold text-theme-muted uppercase mb-1">
                        දේශන ශාලාව
                      </p>
                      <p className="text-white font-bold">A/C සහිතයි</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl overflow-hidden border border-theme-border/30 h-[400px] lg:h-full">
                  <iframe
                    src={physicalDetails.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default LocationOnlineSection;

"use client";

import {
  Award,
  BookOpen,
  Users,
  Briefcase,
  GraduationCap,
  Target,
  Rocket,
} from "lucide-react";
import { motion } from "framer-motion";

const TeacherProfileSection = () => {
  const credentials = [
    {
      icon: GraduationCap,
      label: "අධ්‍යාපන සුදුසුකම්",
      value: "B.Sc. (Hons) in ICT - University of Sri Jayewardenepura",
      gradient: "from-brand-red-500 to-brand-amber-500",
    },
    {
      icon: Briefcase,
      label: "පළපුරුද්ද",
      value: "වසර 8කට අධික ගුරු සේවය",
      gradient: "from-brand-amber-500 to-brand-yellow-400",
    },
    {
      icon: Users,
      label: "සාර්ථකත්වය",
      value: "සිසුන් 5000+ කට අධික පිරිසකට මග පෙන්වා ඇත",
      gradient: "from-brand-yellow-400 to-brand-amber-500",
    },
    {
      icon: BookOpen,
      label: "විශේෂත්වය",
      value: "සරල ඉගැන්වීම් රටාව සහ ප්‍රයෝගික පුහුණුව",
      gradient: "from-brand-amber-500 to-brand-red-500",
    },
  ];

  const philosophy = [
    {
      icon: Target,
      title: "පැහැදිලි අවබෝධය",
      description:
        "විෂය කරුණු කටපාඩම් කරනවාට වඩා ඒවායේ මූලධර්ම නිවැරදිව අවබෝධ කර දීම.",
    },
    {
      icon: Rocket,
      title: "විභාග උපක්‍රම",
      description:
        "විභාගයට සාර්ථකව මුහුණ දීම සඳහා අවශ්‍ය කාල කළමනාකරණය සහ ලකුණු ලබා ගැනීමේ රහස්.",
    },
    {
      icon: Users,
      title: "සමීප මගපෙන්වීම",
      description:
        "සෑම සිසුවෙකුගේම දුර්වලතා හඳුනාගෙන ඒවා මගහරවා ගැනීමට පෞද්ගලිකව සහාය වීම.",
    },
  ];

  return (
    <section
      className="relative bg-theme-bg py-20 lg:py-32 overflow-hidden font-maname"
      id="teacher"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-tr from-theme-bg via-theme-surface to-brand-amber-950/20" />

      {/* Floating Elements */}
      <motion.div
        className="absolute top-1/4 right-[5%] w-64 h-64 bg-brand-amber-500/5 rounded-full blur-3xl"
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

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
            {/* Left: Image Container */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative z-10 aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 group">
                <img
                  src="/hero-instructor.webp" // Reusing the correct path from hero if available or staying placeholder
                  alt="Instructor"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-theme-bg via-transparent to-transparent opacity-60" />

                <motion.div
                  className="absolute bottom-6 left-6 right-6 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl"
                  whileHover={{ y: -5 }}
                >
                  <p className="text-brand-amber-400 font-bold text-sm uppercase tracking-widest mb-1">
                    ප්‍රධාන දේශක
                  </p>
                  <h4 className="text-white text-2xl font-black">
                    බවිඳු සේනානායක
                  </h4>
                </motion.div>
              </div>

              <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-brand-amber-500/20 rounded-tl-3xl" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-brand-amber-500/20 rounded-br-3xl" />
            </motion.div>

            {/* Right: Content Section */}
            <div className="space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="h-px w-8 bg-brand-amber-400" />
                  <span className="text-brand-amber-400 font-bold uppercase tracking-widest text-sm">
                    ඔබේ ගුරුවරයා
                  </span>
                </div>

                <h3 className="font-fm-basuru text-6xl lg:text-7xl font-bold text-white mb-2">
                  rúÿ nKavdrkdhl
                </h3>
                <p className="font-maname text-brand-red-400 font-semibold text-xl lg:text-2xl">
                  හිතෙන දේ වෙන්නෑ, වෙන දේ හිතාගන්න බෑ.
                </p>
              </motion.div>

              <motion.p
                className="text-lg text-theme-muted leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                තොරතුරු තාක්ෂණය යනු හුදෙක් විෂයයක් පමණක් නොව, එය හෙට දවසේ ලෝකය
                ජයගත හැකි ප්‍රබල මෙවලමකි. මගේ අරමුණ වන්නේ සෑම සිසුවෙකුටම මෙම
                විෂය සරලව සහ ප්‍රයෝගිකව අවබෝධ කර දී ඔවුන්ගේ උසස් පෙළ සිහිනය සැබෑ
                කර දීමයි.
              </motion.p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {credentials.map((cred, index) => {
                  const Icon = cred.icon;
                  return (
                    <motion.div
                      key={index}
                      className="bg-theme-surface/50 backdrop-blur-sm border border-theme-border/30 rounded-xl p-4 flex items-start gap-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-br ${cred.gradient}`}
                      >
                        <Icon className="w-5 h-5 text-theme-surface" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-sm mb-1">
                          {cred.label}
                        </h4>
                        <p className="text-theme-muted text-xs leading-tight">
                          {cred.value}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Philosophy Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-16">
              <h3 className="text-3xl lg:text-5xl font-black text-white mb-4">
                ඉගැන්වීමේ දර්ශනය
              </h3>
              <div className="h-1.5 w-24 bg-brand-amber-500 mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {philosophy.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="relative group p-8 bg-theme-surface/30 border border-theme-border/30 rounded-3xl text-center hover:border-brand-amber-500/50 transition-all duration-300"
                    whileHover={{ y: -10 }}
                  >
                    <div className="inline-flex p-4 rounded-2xl bg-brand-amber-500/10 text-brand-amber-400 mb-6 group-hover:bg-brand-amber-500 group-hover:text-theme-surface transition-colors duration-300">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-4">
                      {item.title}
                    </h4>
                    <p className="text-theme-muted leading-relaxed">
                      {item.description}
                    </p>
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

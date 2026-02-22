"use client";

import {
  Phone,
  MessageCircle,
  Clock,
  Zap,
  Users,
  ShieldCheck,
} from "lucide-react";
import { motion, Variants } from "framer-motion";

const CTASection = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      className="relative bg-theme-bg py-24 lg:py-40 overflow-hidden font-maname"
      id="join"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-t from-theme-bg via-brand-red-950/20 to-theme-bg" />

      {/* Animated Orbs */}
      <motion.div
        className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-brand-amber-500/5 rounded-full blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-5xl mx-auto rounded-[3rem] p-8 lg:p-20 relative overflow-hidden border border-brand-amber-500/10 group">
          {/* Internal Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-theme-surface via-theme-bg to-theme-surface opacity-90" />

          {/* Background Grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Floating Accents */}
          <motion.div
            className="absolute top-0 right-0 p-12 text-brand-amber-500/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <Zap size={120} />
          </motion.div>

          {/* Content */}
          <motion.div
            className="relative z-10 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Urgent Badge */}
            <motion.div className="mb-10" variants={itemVariants}>
              <span className="inline-flex items-center gap-2 bg-brand-red-500/10 border border-brand-red-500/20 text-brand-red-400 px-6 py-2 rounded-full text-sm lg:text-base font-bold uppercase tracking-widest animate-pulse">
                කණ්ඩායම සඳහා බඳවා ගැනීම් දැන් විවෘතයි
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-5xl lg:text-8xl font-black text-white mb-8 leading-tight tracking-tight"
              variants={itemVariants}
            >
              අදම ඔබගේ{" "}
              <span className="bg-gradient-to-r from-brand-amber-400 via-brand-yellow-400 to-brand-amber-500 bg-clip-text text-transparent">
                ආසනය
              </span>{" "}
              වෙන් කරවා ගන්න
            </motion.h2>

            <motion.p
              className="text-xl lg:text-2xl text-theme-muted mb-16 max-w-2xl mx-auto leading-relaxed"
              variants={itemVariants}
            >
              විශිෂ්ඨ ප්‍රතිඵලයක් කරා යන ඔබේ ගමන අදම අප සමඟින් අරඹන්න. සීමිත
              සිසුන් සංඛ්‍යාවක් පමණක් බඳවා ගනු ලැබේ.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            >
              <motion.a
                href="https://wa.me/94701770040"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-brand-green-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                <button className="relative w-full px-12 py-6 bg-brand-green-500 text-theme-bg font-black text-xl rounded-2xl shadow-2xl flex items-center justify-center gap-3">
                  <MessageCircle className="w-6 h-6" strokeWidth={2.5} />
                  WhatsApp හරහා සම්බන්ධ වන්න
                </button>
              </motion.a>

              <motion.a
                href="tel:+94701770040"
                className="w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <button className="w-full px-12 py-6 bg-white/5 backdrop-blur-sm border-2 border-brand-amber-500/30 text-brand-amber-400 font-bold text-xl rounded-2xl hover:bg-brand-amber-400/10 hover:border-brand-amber-400 transition-all flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5" />
                  අමතන්න
                </button>
              </motion.a>
            </motion.div>

            {/* Features/Trust Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
              variants={itemVariants}
            >
              {[
                {
                  icon: Users,
                  title: "5000+ සිසුන්",
                  description: "සාර්ථකව විභාගය ජයගත් සිසුන් සංඛ්‍යාව.",
                },
                {
                  icon: ShieldCheck,
                  title: "විසර්ජිත ඉගැන්වීම්",
                  description: "සෑම ඒකකයක් සඳහාම නිබන්ධන සහ ප්‍රශ්න පත්‍ර.",
                },
                {
                  icon: Clock,
                  title: "නම්‍යශීලී කාලය",
                  description:
                    "ඔබට පහසු වෙලාවක පන්ති සමඟ සම්බන්ධ විමේ හැකියාව.",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5"
                >
                  <div className="mt-1 p-2 rounded-lg bg-brand-amber-500/10 text-brand-amber-400">
                    <feature.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{feature.title}</h4>
                    <p className="text-theme-muted text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

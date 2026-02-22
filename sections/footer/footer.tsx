"use client";

import {
  MessageCircle,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";
import { motion, Variants } from "framer-motion";

const CTAFooterSection = () => {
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
    <section className="relative overflow-hidden bg-theme-bg font-maname">
      {/* Final CTA Section */}
      <div className="relative py-24 border-t border-white/5">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-brand-red-950/10 to-theme-bg" />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.1),transparent_70%)]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="mb-8">
              <span className="inline-flex items-center gap-2 px-6 py-2 bg-brand-amber-500/10 border border-brand-amber-500/20 rounded-full text-brand-amber-400 text-sm font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-brand-green-500 animate-pulse" />
                කණ්ඩායම සඳහා බඳවා ගැනීම් දැන් විවෘතයි
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight"
            >
              අදම ඔබගේ{" "}
              <span className="bg-gradient-to-r from-brand-amber-400 via-brand-yellow-400 to-brand-amber-500 bg-clip-text text-transparent">
                ආසනය
              </span>{" "}
              වෙන් කරවා ගන්න
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-xl text-theme-muted mb-12 max-w-2xl mx-auto"
            >
              සීමිත සිසුන් සංඛ්‍යාවක් පමණක් බඳවා ගන්නා බැවින් ඔබගේ අවස්ථාව අදම
              වෙන් කරවා ගන්න.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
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
          </motion.div>
        </div>
      </div>

      {/* Footer Content */}
      <footer className="relative pt-20 pb-10 bg-theme-bg overflow-hidden border-t border-white/5">
        <div className="relative z-10 container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <h3 className="text-3xl font-black text-white mb-6">
                <span className="text-brand-amber-400">2026 A/L</span> ICT
              </h3>
              <p className="text-theme-muted text-lg max-w-md leading-relaxed mb-8">
                විෂය නිර්දේශය මුල සිට සරලව සහ ප්‍රයෝගිකව ඉගෙන ගෙන ඔබගේ උසස් පෙළ
                සිහිනය සැබෑ කරගන්න.
              </p>
              <div className="flex items-center gap-4">
                {[
                  { icon: Facebook, href: "#" },
                  { icon: Youtube, href: "#" },
                  { icon: Instagram, href: "#" },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    className="w-12 h-12 rounded-xl bg-theme-surface border border-theme-border/50 flex items-center justify-center text-theme-muted hover:text-brand-amber-400 hover:border-brand-amber-400/50 transition-all"
                    whileHover={{ y: -5, scale: 1.1 }}
                  >
                    <social.icon size={22} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-white font-bold text-xl mb-6">Explore</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-theme-muted hover:text-brand-amber-400 transition-colors"
                  >
                    විෂය නිර්දේශය
                  </a>
                </li>
                <li>
                  <a
                    href="#teacher"
                    className="text-theme-muted hover:text-brand-amber-400 transition-colors"
                  >
                    දේශකයා
                  </a>
                </li>
                <li>
                  <a
                    href="#location"
                    className="text-theme-muted hover:text-brand-amber-400 transition-colors"
                  >
                    ස්ථානය
                  </a>
                </li>
                <li>
                  <a
                    href="#join"
                    className="text-theme-muted hover:text-brand-amber-400 transition-colors"
                  >
                    සම්බන්ධ වන්න
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="text-white font-bold text-xl mb-6">Contact</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-theme-muted">
                  <div className="mt-1 p-2 rounded-lg bg-brand-amber-500/10 text-brand-amber-400">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-theme-muted/50 mb-1">
                      දුරකථන
                    </p>
                    <p className="text-white font-medium">+94 77 123 4567</p>
                  </div>
                </li>
                <li className="flex items-start gap-4 text-theme-muted">
                  <div className="mt-1 p-2 rounded-lg bg-brand-amber-500/10 text-brand-amber-400">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-theme-muted/50 mb-1">
                      ඊමේල්
                    </p>
                    <p className="text-white font-medium">
                      info@classfolio.com
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-theme-muted text-sm text-center">
              © 2026 Classfolio. සියලුම හිමිකම් ඇවිරිණි.
            </p>
            <div className="flex items-center gap-2 text-theme-muted text-sm">
              දැනුම බෙදා දීම:
              <span className="text-brand-amber-400 font-semibold tracking-wide">
                බවිඳු සේනානායක
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-amber-500 to-transparent opacity-50" />
      </footer>
    </section>
  );
};

export default CTAFooterSection;

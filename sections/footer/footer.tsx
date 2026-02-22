"use client";

import { MessageCircle, Phone, Mail, Instagram, Facebook } from "lucide-react";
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
    <section className="relative overflow-hidden bg-theme-bg">
      {/* Final CTA Section */}
      <div className="relative">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-brand-red-950/20 to-theme-bg" />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.15),transparent_70%)]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative container mx-auto px-6 py-24">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-amber-400/10 border border-brand-amber-400/30 rounded-full text-brand-amber-400 text-sm font-semibold tracking-wider">
                <span className="w-2 h-2 rounded-full bg-brand-green-400 animate-pulse" />
                LIMITED SEATS AVAILABLE
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={itemVariants}
              className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight"
            >
              Ready to Excel in
              <span className="block mt-2 bg-gradient-to-r from-brand-amber-400 via-brand-yellow-400 to-brand-amber-500 bg-clip-text text-transparent">
                2025 A/L ICT?
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-xl text-white/70 mb-12 max-w-2xl mx-auto"
            >
              Join thousands of students who have transformed their
              understanding of ICT with expert guidance
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.a
                href="https://wa.me/94701770040"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-green-400 to-brand-green-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <button className="relative w-full px-10 py-6 bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white font-black text-lg rounded-2xl shadow-2xl shadow-brand-green-500/50 flex items-center justify-center gap-3">
                  <MessageCircle className="w-6 h-6" />
                  Message Now on WhatsApp
                </button>
              </motion.a>

              <motion.a
                href="tel:+94701770040"
                className="w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <button className="w-full px-10 py-6 bg-white/5 backdrop-blur-sm border-2 border-brand-amber-400/50 text-brand-amber-400 font-bold text-lg rounded-2xl hover:bg-brand-amber-400/10 hover:border-brand-amber-400 transition-all flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5" />
                  Call Us Direct
                </button>
              </motion.a>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={itemVariants}
              className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/60"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-green-400" />
                <span className="text-sm">5000+ Active Students</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-amber-400" />
                <span className="text-sm">4.9★ Average Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-blue-400" />
                <span className="text-sm">Expert Instruction</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-white/10">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-black text-white mb-4">
                <span className="text-brand-amber-400">2025 A/L</span> ICT
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Expert-led ICT revision classes designed to help you excel in
                your Advanced Level examinations.
              </p>
            </motion.div>

            {/* Contact Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                Contact Us
              </h4>
              <div className="space-y-3">
                <motion.a
                  href="tel:+94701770040"
                  className="flex items-center gap-3 text-white/80 hover:text-brand-amber-400 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 bg-brand-amber-400/10 rounded-lg group-hover:bg-brand-amber-400/20 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-semibold">070 177 0040</span>
                </motion.a>

                <motion.a
                  href="https://wa.me/94701770040"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/80 hover:text-brand-green-400 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 bg-brand-green-400/10 rounded-lg group-hover:bg-brand-green-400/20 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <span className="font-semibold">WhatsApp</span>
                </motion.a>

                <motion.a
                  href="mailto:info@example.com"
                  className="flex items-center gap-3 text-white/80 hover:text-brand-blue-400 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 bg-brand-blue-400/10 rounded-lg group-hover:bg-brand-blue-400/20 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="font-semibold">Email Us</span>
                </motion.a>
              </div>
            </motion.div>

            {/* Quick Links Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                Connect With Us
              </h4>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, color: "blue" },
                  { icon: Instagram, color: "pink" },
                  { icon: MessageCircle, color: "green" },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className={`p-3 bg-white/5 hover:bg-${social.color}-400/10 border border-white/10 hover:border-${social.color}-400/30 rounded-xl transition-all group`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon
                      className={`w-5 h-5 text-white/60 group-hover:text-${social.color}-400 transition-colors`}
                    />
                  </motion.a>
                ))}
              </div>

              <div className="mt-6 p-4 bg-brand-amber-400/5 border border-brand-amber-400/20 rounded-xl">
                <p className="text-brand-amber-400 text-xs font-semibold mb-2">
                  🔥 Quick Enroll
                </p>
                <motion.a
                  href="https://wa.me/94701770040"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white text-sm font-bold rounded-lg hover:from-brand-green-600 hover:to-brand-green-700 transition-all flex items-center justify-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Join via WhatsApp
                  </button>
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            className="pt-8 border-t border-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
              <p>© 2025 A/L ICT Revision. All rights reserved.</p>
              <p className="text-xs">
                Led by{" "}
                <span className="text-brand-amber-400 font-semibold">
                  Bavindu Senanayaka
                </span>
              </p>
            </div>

            {/* Disclaimer */}
            <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-xs text-white/40 leading-relaxed text-center">
                <span className="text-white/60 font-semibold">Disclaimer:</span>{" "}
                Results may vary based on individual effort and commitment. All
                course materials are designed to supplement your studies and
                should be used in conjunction with official syllabus materials.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Accent */}
        <div className="h-1 bg-gradient-to-r from-transparent via-brand-amber-400 to-transparent" />
      </footer>
    </section>
  );
};

export default CTAFooterSection;


"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";

export default function CTASection() {
  const { locale, t } = useLocale();
  const section = t("cta") as Record<string, string>;
  const showCn = locale === "zh";

  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent px-8 py-20 text-center backdrop-blur-sm"
      >
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          {showCn ? section.titleCn : section.title}
        </h2>
        <p className="mt-4 text-lg text-white/70">
          {showCn ? section.descriptionCn : section.description}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-accent/90"
          >
            {section.contact}
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-lg border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
          >
            {section.bookStudio}
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

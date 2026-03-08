"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";

const HERO_BG =
  "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1920&q=80";

export default function Hero() {
  const { locale, t } = useLocale();
  const hero = t("hero") as Record<string, string>;
  const showCn = locale === "zh";

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-6 lg:px-8">
      {/* Tech-inspired background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_BG}
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[#0a0a0a]/85"
          aria-hidden
        />
        {/* Subtle gradient overlay for depth */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40"
          aria-hidden
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {hero.titleCn}
        </h1>
        <p className="mt-3 text-lg font-normal text-white/70 sm:text-xl">
          {hero.title}
        </p>
        <p className="mt-3 text-base text-white/60 sm:text-lg">
          {showCn ? hero.subtitleCn : hero.subtitle}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
          {showCn ? hero.descriptionCn : hero.description}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-lg bg-[#0f172a] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#1e293b]"
          >
            {showCn ? hero.ctaPrimaryCn : hero.ctaPrimary}
          </motion.a>
          <motion.a
            href="#media"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-lg border-2 border-white/80 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/20"
          >
            {showCn ? hero.ctaSecondaryCn : hero.ctaSecondary}
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

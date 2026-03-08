"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";

const techCards = [
  { titleKey: "card1Title", titleCnKey: "card1TitleCn", descKey: "card1Desc", descCnKey: "card1DescCn" },
  { titleKey: "card2Title", titleCnKey: "card2TitleCn", descKey: "card2Desc", descCnKey: "card2DescCn" },
  { titleKey: "card3Title", titleCnKey: "card3TitleCn", descKey: "card3Desc", descCnKey: "card3DescCn" },
] as const;

export default function TechnologySection() {
  const { locale, t } = useLocale();
  const section = t("technology") as Record<string, string>;
  const showCn = locale === "zh";

  return (
    <section id="technology" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center text-3xl font-bold text-white sm:text-4xl"
        >
          {showCn ? section.titleCn : section.title}
        </motion.h2>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {techCards.map((card, i) => (
            <motion.article
              key={card.titleKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:border-white/20"
            >
              <h3 className="text-xl font-semibold text-white">
                {showCn ? section[card.titleCnKey] : section[card.titleKey]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {showCn ? section[card.descCnKey] : section[card.descKey]}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

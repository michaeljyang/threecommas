"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";

const iconVideo = (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const iconClapperboard = (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
  </svg>
);

const iconMonitor = (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const cards = [
  {
    key: "card1",
    titleKey: "card1Title",
    titleCnKey: "card1TitleCn",
    descKey: "card1Desc",
    descCnKey: "card1DescCn",
    btnKey: "card1Btn",
    btnCnKey: "card1BtnCn",
    href: "#media",
    icon: iconVideo,
  },
  {
    key: "card2",
    titleKey: "card2Title",
    titleCnKey: "card2TitleCn",
    descKey: "card2Desc",
    descCnKey: "card2DescCn",
    btnKey: "card2Btn",
    btnCnKey: "card2BtnCn",
    href: "#studio",
    icon: iconClapperboard,
  },
  {
    key: "card3",
    titleKey: "card3Title",
    titleCnKey: "card3TitleCn",
    descKey: "card3Desc",
    descCnKey: "card3DescCn",
    btnKey: "card3Btn",
    btnCnKey: "card3BtnCn",
    href: "#contact",
    icon: iconMonitor,
  },
] as const;

export default function WhatWeDo() {
  const { locale, t } = useLocale();
  const section = t("whatWeDo") as Record<string, string>;
  const showCn = locale === "zh";

  return (
    <section id="what-we-do" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {showCn ? section.titleCn : section.title}
        </motion.h2>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <motion.article
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-8 shadow-lg transition hover:bg-white/[0.08] hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white">
                {section[card.titleCnKey] ?? section[card.titleKey]}
              </h3>
              <p className="mt-1 text-sm font-normal text-white/60">
                {section[card.titleKey]}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                {showCn ? section[card.descCnKey] : section[card.descKey]}
              </p>
              <a
                href={card.href}
                className="mt-6 inline-block text-sm font-medium text-white transition hover:text-accent"
              >
                {showCn ? section[card.btnCnKey] : `${section[card.btnKey]} →`}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

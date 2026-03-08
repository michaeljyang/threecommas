"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";

const iconClapperboard = (
  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
  </svg>
);

const iconLayers = (
  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8c4-2 8-2 12 0M4 12c4-2 8-2 12 0M4 16c4-2 8-2 12 0" />
  </svg>
);

const iconBroadcast = (
  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
  </svg>
);

const services = [
  {
    titleKey: "service1Title",
    titleCnKey: "service1TitleCn",
    descKey: "service1Desc",
    descCnKey: "service1DescCn",
    icon: iconClapperboard,
  },
  {
    titleKey: "service2Title",
    titleCnKey: "service2TitleCn",
    descKey: "service2Desc",
    descCnKey: "service2DescCn",
    icon: iconLayers,
  },
  {
    titleKey: "service3Title",
    titleCnKey: "service3TitleCn",
    descKey: "service3Desc",
    descCnKey: "service3DescCn",
    icon: iconBroadcast,
  },
] as const;

export default function StudioSection() {
  const { locale, t } = useLocale();
  const section = t("studio") as Record<string, string>;
  const showCn = locale === "zh";

  return (
    <section
      id="studio"
      className="scroll-mt-20 bg-[#0d1214] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {section.titleCn}
          </h2>
          <p className="mt-2 text-base font-normal text-white/60 sm:text-lg">
            {section.title}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-white/70 sm:text-base">
            {showCn ? section.descriptionCn : section.description}
          </p>
        </motion.header>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((srv, i) => (
            <motion.article
              key={srv.titleKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-8 shadow-lg transition hover:bg-white/[0.08]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-white">
                {srv.icon}
              </div>
              <h3 className="text-xl font-bold text-white">
                {section[srv.titleCnKey] ?? section[srv.titleKey]}
              </h3>
              <p className="mt-1 text-sm font-normal text-white/60">
                {section[srv.titleKey]}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                {showCn ? section[srv.descCnKey] : section[srv.descKey]}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="#contact"
            className="inline-block rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-accent/90"
          >
            {section.cta}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

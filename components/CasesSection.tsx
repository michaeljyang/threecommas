"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";
import casesData from "@/data/cases.json";

export default function CasesSection() {
  const { locale, t } = useLocale();
  const section = t("cases") as Record<string, string>;
  const showCn = locale === "zh";
  const cases = casesData as Array<{
    slug: string;
    title: string;
    videoUrl: string;
    thumbnailUrl: string;
    platform: string;
    category: string;
  }>;

  return (
    <section id="cases" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center text-3xl font-bold text-white sm:text-4xl"
        >
          {showCn ? section.titleCn : section.title}
        </motion.h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-white/60">
          {showCn ? section.category1Cn : section.category1} · {showCn ? section.category2Cn : section.category2} · {showCn ? section.category3Cn : section.category3}
        </p>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                href={`/cases/${c.slug}`}
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-white/20"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image
                    src={c.thumbnailUrl}
                    alt={c.title}
                    fill
                    className="object-cover transition group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition group-hover:opacity-100" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-accent">
                    {c.category}
                  </p>
                  <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-white group-hover:text-accent">
                    {c.title}
                  </h3>
                  <span className="mt-3 inline-block text-sm font-medium text-accent">
                    {section.viewCase} →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

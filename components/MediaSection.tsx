"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";

const platforms = [
  {
    key: "bilibili",
    nameKey: "bilibili",
    descKey: "bilibiliDesc",
    descCnKey: "bilibiliDescCn",
    href: "https://space.bilibili.com/527505576",
  },
  {
    key: "xiaohongshu",
    nameKey: "xiaohongshu",
    descKey: "xiaohongshuDesc",
    descCnKey: "xiaohongshuDescCn",
    href: "https://www.xiaohongshu.com/user/profile/5a4dfacd11be1048757abfa3",
  },
  {
    key: "douyin",
    nameKey: "douyin",
    descKey: "douyinDesc",
    descCnKey: "douyinDescCn",
    href: "https://www.douyin.com/user/MS4wLjABAAAA9Qs4Uuacc78W8-ILmqPdhTIhpD-FR2j23hcYBtR2Ldg",
  },
] as const;

export default function MediaSection() {
  const { locale, t } = useLocale();
  const section = t("media") as Record<string, string>;
  const showCn = locale === "zh";

  return (
    <section id="media" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center text-3xl font-bold text-white sm:text-4xl"
        >
          {showCn ? section.titleCn : section.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-4 max-w-2xl text-center text-white/70"
        >
          {showCn ? section.descriptionCn : section.description}
        </motion.p>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p, i) => (
            <motion.a
              key={p.key}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:border-accent/50 hover:bg-white/[0.07]"
            >
              <h3 className="text-xl font-semibold text-white group-hover:text-accent">
                {section[p.nameKey]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {showCn ? section[p.descCnKey] : section[p.descKey]}
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-accent">
                {section.watch} →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

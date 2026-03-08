"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";
import { useState } from "react";

const navItems = [
  { href: "#", labelKey: "home" as const },
  { href: "#media", labelKey: "media" as const },
  { href: "#studio", labelKey: "studio" as const },
  { href: "#cases", labelKey: "cases" as const },
  { href: "#contact", labelKey: "contact" as const },
];

export default function Header() {
  const { locale, setLocale, t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = t("nav") as Record<string, string>;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Three Commas Home">
          <Image
            src="/logo.png"
            alt="Three Commas"
            width={160}
            height={40}
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-8">
          {navItems.map(({ href, labelKey }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium text-white/80 transition hover:text-white"
            >
              {nav[labelKey] ?? labelKey}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex rounded-lg border border-white/20 p-0.5">
            <button
              type="button"
              onClick={() => setLocale("zh")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                locale === "zh" ? "bg-accent text-white" : "text-white/70 hover:text-white"
              }`}
              aria-label="中文"
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                locale === "en" ? "bg-accent text-white" : "text-white/70 hover:text-white"
              }`}
              aria-label="English"
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="md:hidden flex flex-col gap-1.5 p-2 text-white"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span className={`block h-0.5 w-6 bg-white transition ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-[#0a0a0a]"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {navItems.map(({ href, labelKey }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg py-2.5 text-sm font-medium text-white/90 hover:bg-white/5 hover:text-white"
                >
                  {nav[labelKey] ?? labelKey}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

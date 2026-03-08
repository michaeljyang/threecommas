"use client";

import Link from "next/link";
import { useLocale } from "@/lib/LocaleContext";
import { useState } from "react";

const navItems = [
  { href: "#", labelKey: "home" as const },
  { href: "#media", labelKey: "media" as const },
  { href: "#studio", labelKey: "studio" as const },
  { href: "#cases", labelKey: "cases" as const },
  { href: "#contact", labelKey: "contact" as const },
];

const socialLinks = [
  { label: "Bilibili", href: "https://space.bilibili.com/527505576" },
  { label: "小红书", href: "https://www.xiaohongshu.com/user/profile/5a4dfacd11be1048757abfa3" },
  { label: "抖音", href: "https://www.douyin.com/user/MS4wLjABAAAA9Qs4Uuacc78W8-ILmqPdhTIhpD-FR2j23hcYBtR2Ldg" },
];

export default function Footer() {
  const { locale, t } = useLocale();
  const footer = t("footer") as Record<string, string>;
  const nav = t("nav") as Record<string, string>;
  const showCn = locale === "zh";

  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phoneWechat: "",
    serviceNeeded: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Send failed");
      setFormState("success");
      setFormData({ name: "", company: "", email: "", phoneWechat: "", serviceNeeded: "", message: "" });
    } catch {
      setFormState("error");
    }
  };

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-white/10 bg-[#050505] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-xl font-semibold text-white">
              {showCn ? footer.companyNameCn : footer.companyName}
            </h3>
            <p className="mt-2 text-white/60">
              {showCn ? footer.locationCn : footer.location}
            </p>
            <nav className="mt-8 flex flex-wrap gap-6">
              {navItems.map(({ href, labelKey }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {nav[labelKey] ?? labelKey}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-accent hover:underline"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">
              {showCn ? "联系我们" : "Contact Us"}
            </h4>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm text-white/70">
                    {showCn ? footer.nameCn : footer.name}
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder={showCn ? "姓名" : "Name"}
                  />
                </div>
                <div>
                  <label htmlFor="company" className="mb-1 block text-sm text-white/70">
                    {showCn ? footer.companyCn : footer.company}
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder={showCn ? "公司" : "Company"}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm text-white/70">
                  {footer.email}
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label htmlFor="phoneWechat" className="mb-1 block text-sm text-white/70">
                  {showCn ? footer.phoneWechatCn : footer.phoneWechat}
                </label>
                <input
                  id="phoneWechat"
                  type="text"
                  value={formData.phoneWechat}
                  onChange={(e) => setFormData((p) => ({ ...p, phoneWechat: e.target.value }))}
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              <div>
                <label htmlFor="serviceNeeded" className="mb-1 block text-sm text-white/70">
                  {showCn ? footer.serviceNeededCn : footer.serviceNeeded}
                </label>
                <input
                  id="serviceNeeded"
                  type="text"
                  value={formData.serviceNeeded}
                  onChange={(e) => setFormData((p) => ({ ...p, serviceNeeded: e.target.value }))}
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm text-white/70">
                  {showCn ? footer.messageCn : footer.message}
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder={showCn ? "留言内容" : "Your message"}
                />
              </div>
              {formState === "success" && (
                <p className="text-sm text-green-400">{showCn ? footer.submitSuccessCn : footer.submitSuccess}</p>
              )}
              {formState === "error" && (
                <p className="text-sm text-red-400">{showCn ? footer.submitErrorCn : footer.submitError}</p>
              )}
              <button
                type="submit"
                disabled={formState === "loading"}
                className="rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-accent/90 disabled:opacity-50"
              >
                {formState === "loading" ? (showCn ? "发送中..." : "Sending...") : footer.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}

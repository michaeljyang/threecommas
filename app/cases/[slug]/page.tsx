import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import casesData from "@/data/cases.json";

type CaseItem = {
  slug: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  platform: string;
  platformLabel: string;
  category: string;
};

export async function generateStaticParams() {
  return (casesData as CaseItem[]).map((c) => ({ slug: c.slug }));
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cases = casesData as CaseItem[];
  const caseItem = cases.find((c) => c.slug === slug);
  if (!caseItem) notFound();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="border-b border-white/10 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-sm font-medium text-accent hover:underline">
            ← 返回首页
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <div className="relative aspect-video w-full">
            <Image
              src={caseItem.thumbnailUrl}
              alt={caseItem.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        <div className="mt-8">
          <p className="text-sm font-medium text-accent">{caseItem.category}</p>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            {caseItem.title}
          </h1>
          <p className="mt-2 text-white/60">{caseItem.platformLabel}</p>
          <a
            href={caseItem.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/90"
          >
            在 B 站观看 →
          </a>
        </div>
      </main>
    </div>
  );
}

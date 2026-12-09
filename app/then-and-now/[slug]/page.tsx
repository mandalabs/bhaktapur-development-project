import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ThenAndNowDetailPage from "@/components/pages/ThenAndNowDetailPage";
import { PAIRS } from "@/lib/data/then-and-now";

// Only the known slugs exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PAIRS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pair = PAIRS.find((p) => p.slug === slug);
  return { title: pair ? pair.title : "Then & Now" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!PAIRS.some((p) => p.slug === slug)) notFound();
  return <ThenAndNowDetailPage slug={slug} />;
}

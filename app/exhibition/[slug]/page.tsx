import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExhibitionPanelPage from "@/components/pages/ExhibitionPanelPage";
import { PANELS } from "@/lib/data/exhibition";

// Only the known slugs exist; anything else is a 404.
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PANELS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const panel = PANELS.find((p) => p.slug === slug);
  return { title: panel ? panel.title : "Exhibition panel" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!PANELS.some((p) => p.slug === slug)) notFound();
  return <ExhibitionPanelPage slug={slug} />;
}

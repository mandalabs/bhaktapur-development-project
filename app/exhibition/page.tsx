import type { Metadata } from "next";
import ExhibitionPage from "@/components/pages/ExhibitionPage";

export const metadata: Metadata = { title: "Exhibition" };

export default function Page() {
  return <ExhibitionPage />;
}

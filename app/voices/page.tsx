import type { Metadata } from "next";
import VoicesPage from "@/components/pages/VoicesPage";

export const metadata: Metadata = { title: "Voices" };

export default function Page() {
  return <VoicesPage />;
}

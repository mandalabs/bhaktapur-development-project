import type { Metadata } from "next";
import ResourcesPage from "@/components/pages/ResourcesPage";

export const metadata: Metadata = { title: "Resources" };

export default function Page() {
  return <ResourcesPage />;
}

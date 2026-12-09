import type { Metadata } from "next";
import ThenAndNowPage from "@/components/pages/ThenAndNowPage";

export const metadata: Metadata = { title: "Then & Now" };

export default function Page() {
  return <ThenAndNowPage />;
}

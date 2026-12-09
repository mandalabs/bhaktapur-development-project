import type { Metadata } from "next";
import PhotoArchivePage from "@/components/pages/PhotoArchivePage";

export const metadata: Metadata = { title: "Photo Archive" };

export default function Page() {
  return <PhotoArchivePage />;
}

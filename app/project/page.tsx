import type { Metadata } from "next";
import ProjectPage from "@/components/pages/ProjectPage";

export const metadata: Metadata = { title: "Project" };

export default function Page() {
  return <ProjectPage />;
}

import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";

export const metadata: Metadata = { title: { absolute: "Every Brick Tells a Story | Bhaktapur Development Project" } };

export default function Page() { return <HomePage />; }

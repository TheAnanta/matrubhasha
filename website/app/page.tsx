import type { Metadata } from "next";
import Story from "../components/Story";
import { en } from "../lib/i18n";

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  alternates: { canonical: "/", languages: { en: "/", te: "/te" } },
};

export default function Home() {
  return <Story t={en} />;
}

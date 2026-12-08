import type { Metadata } from "next";
import Story from "../../components/Story";
import { te } from "../../lib/i18n";

export const metadata: Metadata = {
  title: te.meta.title,
  description: te.meta.description,
  alternates: { canonical: "/te", languages: { en: "/", te: "/te" } },
  openGraph: { locale: "te_IN" },
};

export default function TeluguHome() {
  return <Story t={te} />;
}

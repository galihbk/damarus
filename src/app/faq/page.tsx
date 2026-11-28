import type { Metadata } from "next";
import FAQClient from "./FAQClient";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan yang sering diajukan seputar produk, distribusi, dan kerja sama dengan Damarus Food Indonesia.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ | Damarus Food",
    description:
      "Pertanyaan yang sering diajukan seputar produk, distribusi, dan kerja sama dengan Damarus Food Indonesia.",
    url: "/faq",
  },
};

export default function FAQPage() {
  return <FAQClient />;
}

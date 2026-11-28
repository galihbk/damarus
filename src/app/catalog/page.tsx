import type { Metadata } from "next";
import CatalogClient from "./CatalogClient";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description:
    "Jelajahi katalog lengkap produk camilan Damarus Food: Chitop, Ikako, Minari, Robustar, dan lainnya dengan cita rasa khas Indonesia.",
  alternates: {
    canonical: "/catalog",
  },
  openGraph: {
    title: "Katalog Produk | Damarus Food",
    description:
      "Jelajahi katalog lengkap produk camilan Damarus Food dengan cita rasa khas Indonesia.",
    url: "/catalog",
  },
};

export default function CatalogPage() {
  return <CatalogClient />;
}

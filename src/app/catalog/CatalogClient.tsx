"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLang } from "@/context/LanguageContext";
import { dictionary } from "@/context/dictionary";
import Image from "next/image";
import { products as catalogItems } from "@/lib/products";

export default function CatalogClient() {
  const { lang } = useLang();
  const t = dictionary[lang];

  return (
    <>
      <Header />

      <main className="pt-28 min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-950 dark:to-gray-950">
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            {lang === "en" ? "Product Catalog" : "Katalog Produk"}
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-xl">
            {lang === "en"
              ? "Browse our complete catalog of snack products."
              : "Jelajahi katalog lengkap produk camilan kami."}
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {catalogItems.map((item, i) => (
              <div
                key={i}
                className="
                  bg-white dark:bg-gray-900
                  rounded-2xl
                  shadow-md
                  hover:shadow-xl
                  transition
                  overflow-hidden
                  group
                "
              >
                <div className="relative h-48 bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-6 group-hover:scale-105 transition"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

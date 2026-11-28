"use client";

import { useLang } from "@/context/LanguageContext";
import { dictionary } from "@/context/dictionary";
import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "@/lib/products";

export default function Products() {
  const { lang } = useLang();
  const t = dictionary[lang];
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const card = scroller.children[index] as HTMLElement | undefined;
    if (!card) return;

    scroller.scrollTo({
      left:
        card.offsetLeft -
        scroller.clientWidth / 2 +
        card.clientWidth / 2,
      behavior: "smooth",
    });
    setActive(index);
  };

  const prev = () => scrollToIndex(Math.max(active - 1, 0));
  const next = () => scrollToIndex(Math.min(active + 1, products.length - 1));

  return (
    <section className="py-24 bg-white dark:bg-gray-950" id="products">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            {t.productsTitle}
          </h2>

          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">{t.productsDesc}</p>
        </div>

        <div className="relative">
          <button
            onClick={prev}
            disabled={active === 0}
            className="
              absolute left-0 top-1/2 -translate-y-1/2 z-10
              -ml-2 md:ml-0
              rounded-full bg-white dark:bg-gray-800 p-3 shadow-lg
              transition-all duration-300
              disabled:opacity-40 disabled:cursor-not-allowed
              hover:bg-gray-50 dark:hover:bg-gray-700 hover:shadow-xl
            "
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5 text-gray-600 dark:text-gray-300" />
          </button>

          <button
            onClick={next}
            disabled={active === products.length - 1}
            className="
              absolute right-0 top-1/2 -translate-y-1/2 z-10
              -mr-2 md:mr-0
              rounded-full bg-white dark:bg-gray-800 p-3 shadow-lg
              transition-all duration-300
              disabled:opacity-40 disabled:cursor-not-allowed
              hover:bg-gray-50 dark:hover:bg-gray-700 hover:shadow-xl
            "
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5 text-gray-600 dark:text-gray-300" />
          </button>

          <div
            ref={scrollerRef}
            className="
              flex gap-6
              overflow-x-auto overflow-y-hidden
              scroll-smooth
              px-12 py-4
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
            style={{ scrollSnapType: "x mandatory" }}
          >
            {products.map((p, i) => (
              <div
                key={p.name}
                className="
                  group flex-none w-64
                  bg-gradient-to-b from-white to-orange-50
                  dark:from-gray-900 dark:to-gray-900
                  rounded-2xl p-6 shadow-md
                  hover:shadow-xl hover:-translate-y-2
                  transition-all duration-500
                  flex flex-col
                "
                style={{ scrollSnapAlign: "center" }}
              >
                <div className="h-40 flex items-center justify-center mb-6">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="max-h-full max-w-[160px] object-contain group-hover:scale-110 transition duration-500"
                  />
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 text-center">
                  {p.name}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-400 text-center leading-relaxed">
                  {p.desc[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center space-x-2">
            {products.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active === i
                    ? "w-6 bg-orange-500"
                    : "w-2 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="py-10 text-center">
          <Link
            href="/catalog"
            className="px-10 py-4 rounded-lg bg-orange-500 text-white font-semibold shadow-md hover:bg-orange-600 transition"
          >
            {t.catalog}
          </Link>
        </div>
      </div>
    </section>
  );
}

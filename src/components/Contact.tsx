"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { dictionary } from "@/context/dictionary";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { Mail, Phone, SendHorizontal } from "lucide-react";

export default function Contact() {
  const { lang } = useLang();
  const t = dictionary[lang];

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | "success" | "error">(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (formRef.current) {
      formRef.current.dataset.started = String(Date.now());
    }
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);

    const form = e.currentTarget;

    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      started: form.dataset.started,
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
    }

    setLoading(false);
  }

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900" id="contact">
      <div className="max-w-6xl mx-auto px-6">
        <div className="overflow-hidden rounded-2xl bg-white dark:bg-gray-950 shadow-xl">
          <div className="flex flex-col md:flex-row">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-8 text-white md:w-1/2 md:p-12">
              <h2 className="mb-6 text-2xl md:text-3xl font-bold">
                {t.contactTitle}
              </h2>

              <p className="mb-8 leading-relaxed opacity-90">
                {t.contactDesc}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">{t.email}</h4>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="opacity-90 hover:opacity-100 hover:underline"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">{t.phoneLabel}</h4>
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-90 hover:opacity-100 hover:underline"
                    >
                      {CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-4 p-8 md:w-1/2 md:p-12"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  {t.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder={t.name}
                  className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2 text-black dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  {t.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2 text-black dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  {t.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder={t.message}
                  className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2 text-black dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              {/* Honeypot */}
              <input
                type="text"
                name="company"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <button
                type="submit"
                disabled={loading}
                className={`flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 font-medium text-white shadow-sm transition-colors ${
                  loading
                    ? "bg-orange-300 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600"
                }`}
              >
                <SendHorizontal className="h-5 w-5" />
                {loading ? t.sending : t.send}
              </button>

              {status === "success" && (
                <div className="text-green-600 dark:text-green-400 font-medium">
                  ✅ Message sent successfully!
                </div>
              )}

              {status === "error" && (
                <div className="text-red-600 dark:text-red-400 font-medium">
                  ❌ Failed to send message
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

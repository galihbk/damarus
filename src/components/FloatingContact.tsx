"use client";

import { useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT, whatsappLink } from "@/lib/contact";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 select-none">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        tabIndex={open ? 0 : -1}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all duration-300 ${
          open
            ? "opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 translate-y-4"
        }`}
      >
        <Phone className="h-7 w-7" />
      </a>

      <a
        href={`mailto:${CONTACT.email}`}
        aria-label="Email"
        tabIndex={open ? 0 : -1}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition-all duration-300 ${
          open
            ? "opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 translate-y-4"
        }`}
      >
        <Mail className="h-7 w-7" />
      </a>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Contact"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg transition-transform duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-orange-400"
      >
        <MessageCircle className="h-8 w-8" />
      </button>
    </div>
  );
}

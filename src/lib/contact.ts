export const CONTACT = {
  email: "infodamarusfood@gmail.com",
  phoneDisplay: "+62 8213-8810-853",
  whatsappNumber: "6282138810853",
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

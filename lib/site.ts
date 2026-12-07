// Single source of truth for business details used across the site.
export const SITE = {
  name: "Encore Fitness",
  location: "Pepsicola, Kathmandu-32",
  phone: "+977-9841000000",
  phoneHref: "tel:+9779841000000",
  email: "encorefit83@gmail.com",
  emailHref: "mailto:encorefit83@gmail.com",
  hours: "6:00 AM - 9:00 PM",
  // International format, digits only, as required by wa.me links.
  whatsapp: "9779841000000",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

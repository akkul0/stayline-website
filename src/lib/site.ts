/** Brand + contact constants. Single source of truth for non-translatable bits. */
export const SITE_NAME = "StayLine";
export const CONTACT_EMAIL = "info@stayline.net";

/**
 * İşletenin yasal kimliği. Yasal sayfaların iletişim bölümünde gösterilir;
 * boş bırakılan satır görünmez. Aydınlatma metni ve e-ticaret mevzuatı için
 * adres, telefon, vergi numarası ve KEP adresi de yazılmalı.
 */
export const LEGAL_ENTITY: Record<"operator" | "address" | "phone" | "kep" | "tax", string> = {
  operator: "İsmail Akkul (StayLine)",
  address: "",
  phone: "",
  kep: "",
  tax: "",
};

export { API_URL } from "./api-url";

/** Primary navigation (labels come from the `nav` message namespace). */
export const NAV_LINKS = [
  { key: "features", href: "/features" },
  { key: "demo", href: "/demo" },
  { key: "faq", href: "/faq" },
  { key: "contact", href: "/contact" },
] as const;

/** Legal links rendered in the footer (labels from the `nav` namespace). */
export const LEGAL_LINKS = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
  { key: "kvkk", href: "/kvkk" },
  { key: "cookies", href: "/cookies" },
  { key: "dataDeletion", href: "/data-deletion" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];
export type LegalLink = (typeof LEGAL_LINKS)[number];

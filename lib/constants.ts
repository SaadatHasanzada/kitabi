import { Compass, Library } from "lucide-react";

import { routing } from "@/i18n/routing";

export const EMAIL_PLACEHOLDER = "you@gmail.com";

export const QUOTE_MARKS = {
  open: "“",
  close: "”",
} as const;

export const languageNames: Record<(typeof routing.locales)[number], string> = {
  en: "English",
  az: "Azərbaycanca",
} as const;

export const navItems = [
  {
    id: 1,
    url: "/",
    key: "explore",
    icon: Compass,
  },
  { id: 2, url: "/my-books", key: "myBooks", icon: Library },
] as const;

export const LOGIN_QUOTE_AUTHOR = "Clarissa Pinkola Estés";

export const RESEND_COOLDOWN_SECONDS = 60;

export const LINK_TYPES = new Set(["recovery", "signup"]);

export const SECTION_PADDING_X = "px-4 md:px-10 desktop:px-14";
export const SECTION_PADDING_Y = "py-4 md:py-6";

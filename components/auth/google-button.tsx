"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

import googleIcon from "@/assets/images/google-icon.svg";
import { Button } from "@/components/ui/button";
import { signInWithGoogle } from "@/lib/actions/auth";

export function GoogleButton() {
  const t = useTranslations("Auth");
  const locale = useLocale();

  return (
    <Button
      onClick={() => signInWithGoogle(locale)}
      type="submit"
      variant="outline"
      size="lg"
      className="w-full items-center gap-3 bg-card font-bold text-foreground hover:text-foreground"
    >
      <Image className="size-5" src={googleIcon} alt="" />
      {t("continueWithGoogle")}
    </Button>
  );
}

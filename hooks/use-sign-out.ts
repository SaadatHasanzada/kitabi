import { useTransition } from "react";
import { useLocale } from "next-intl";

import { signOut as signOutAction } from "@/lib/actions/auth";

export function useSignOut() {
  const locale = useLocale();
  const [isSigningOut, startSignOut] = useTransition();

  const signOut = () => startSignOut(() => signOutAction(locale));

  return { isSigningOut, signOut };
}

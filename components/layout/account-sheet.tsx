"use client";

import { useTranslations } from "next-intl";

import { Loader, LogOutIcon, SettingsIcon } from "lucide-react";

import { AccountSummary } from "@/components/layout/account-summary";
import { AccountTrigger } from "@/components/layout/account-trigger";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerSwipeHandle,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useSignOut } from "@/hooks/use-sign-out";
import { Link } from "@/i18n/navigation";
import type { UserProfile } from "@/lib/auth";
import { cn } from "@/lib/utils";

const itemClassName =
  "flex w-full cursor-pointer items-center gap-4 py-4 text-base font-medium text-foreground disabled:opacity-60 [&_svg]:size-5";

export function AccountSheet(profile: Readonly<UserProfile>) {
  const t = useTranslations("Nav");
  const ta = useTranslations("Auth");
  const { isSigningOut, signOut } = useSignOut();

  return (
    <Drawer>
      <DrawerTrigger
        render={
          <AccountTrigger
            avatarText={profile.avatarText}
            avatarPhoto={profile.avatarPhoto}
          />
        }
      />
      <DrawerContent className="px-6 pb-[env(safe-area-inset-bottom,0px)] shadow-float data-[swipe-direction=down]:rounded-t-[28px] data-[swipe-direction=down]:border-t-0">
        <DrawerSwipeHandle className="mb-5 after:bg-brand/15 group-data-[swipe-axis=y]/drawer-popup:after:w-10" />
        <AccountSummary
          {...profile}
          nameAs={DrawerTitle}
          className="gap-4 pb-5 text-base"
          avatarClassName="size-12 text-lg"
        />
        <div className="divide-y divide-border border-t">
          <DrawerClose
            nativeButton={false}
            render={<Link href="/settings" className={itemClassName} />}
          >
            <SettingsIcon />
            {t("settings")}
          </DrawerClose>
          <Button
            variant="ghost"
            className={cn(
              itemClassName,
              "h-auto justify-start rounded-md px-0 text-destructive hover:bg-transparent hover:text-destructive dark:hover:bg-transparent [&_svg:not([class*='size-'])]:size-5",
            )}
            disabled={isSigningOut}
            onClick={signOut}
          >
            {isSigningOut ? (
              <Loader className="animate-spin" />
            ) : (
              <LogOutIcon />
            )}
            {ta("signOut")}
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

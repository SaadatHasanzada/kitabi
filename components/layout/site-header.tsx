import { AccountMenu } from "@/components/layout/account-menu";
import { AccountSheet } from "@/components/layout/account-sheet";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { Logo } from "@/components/layout/logo";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { NavLinks } from "@/components/layout/nav-links";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SignInButton } from "@/components/layout/sign-in-button";
import { getAuthContext, getUserProfile } from "@/lib/auth";

export async function SiteHeader() {
  const { claims, locale } = await getAuthContext();
  const profile = claims ? getUserProfile(claims, locale) : null;

  return (
    <SectionWrapper as="header" className="w-full pt-8 md:pt-8">
      <nav className="flex w-full items-center justify-between gap-2 md:gap-8">
        <Logo />
        <NavLinks className="hidden gap-10 md:flex" />
        <div className="flex items-center gap-4">
          <LocaleSwitcher />
          {profile ? (
            <>
              <div className="hidden md:block">
                <AccountMenu {...profile} />
              </div>
              <div className="md:hidden">
                <AccountSheet {...profile} />
              </div>
            </>
          ) : (
            <SignInButton />
          )}
        </div>
      </nav>
      <MobileTabBar />
    </SectionWrapper>
  );
}

import { getTranslations } from "next-intl/server";

import { requireUser } from "@/lib/auth";

export default async function MyBooksPage() {
  await requireUser();

  const t = await getTranslations("MyBooksPage");

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center px-4 py-5 md:px-10 md:py-8 desktop:px-20">
      <p className="text-lg text-brand">{t("comingSoon")}</p>
    </div>
  );
}

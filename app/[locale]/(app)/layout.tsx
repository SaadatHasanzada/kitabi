import { SiteHeader } from "@/components/layout/site-header";

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <SiteHeader />
      <main className="flex flex-1 flex-col pb-[calc(88px+max(14px,env(safe-area-inset-bottom)))] md:pb-0">
        {children}
      </main>
    </div>
  );
}

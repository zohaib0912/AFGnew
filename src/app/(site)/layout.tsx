import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyCta, StickyCall } from "@/components/layout/StickyCall";
import { CookieBanner } from "@/components/ui/CookieBanner";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="min-w-0 flex-1 overflow-x-clip pb-[calc(3.75rem+env(safe-area-inset-bottom))] lg:pb-0">
        {children}
      </main>
      <Footer />
      <StickyCall />
      <MobileStickyCta />
      <CookieBanner />
    </>
  );
}

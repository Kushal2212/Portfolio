import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { CursorSpotlight } from "@/components/aceternity/cursor-spotlight";
import { PageTransition } from "@/components/shared/page-transition";
import { getSettings } from "@/lib/settings";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>
      <CursorSpotlight />
      <Navbar location={settings.hometown} name={settings.fullName} />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <div aria-hidden="true" className="page-sweep" />
    </>
  );
}

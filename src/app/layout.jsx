import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "./globals.css";
import { getContent } from "@/lib/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import { BackToTop } from "@/components/Chrome";

export const metadata = {
  title: "RCCG Glory of God Parish, Exeter",
  description:
    "Sunday Worship 10:00am, Midweek Service Wednesday 6:30pm. Glory House, 37 Northernhay Street, Exeter EX4 3ER.",
  icons: { icon: "/brand/icon-192.png", apple: "/brand/icon-512.png" }
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#121735" };

export default async function RootLayout({ children }) {
  const { site, media } = await getContent();
  return (
    <html lang="en-GB">
      <body>
        <a className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[999] focus:bg-gold-bright focus:px-4 focus:py-2 focus:text-ink" href="#main">Skip to content</a>
        <Header site={site} media={media} />
        <main id="main">{children}</main>
        <Footer site={site} />
        <BackToTop />
        <Effects />
      </body>
    </html>
  );
}

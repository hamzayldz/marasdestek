import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import SiteHeader from "@/app/components/site-header";
import "./globals.css";

const siteUrl = "https://marasdestek.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Maraş Destek | İhtiyacınıza uygun hizmet, tek noktada",
    template: "%s | Maraş Destek",
  },
  description:
    "Kahramanmaraş'ta temizlik, tesisat, evde bakım, ortaokul ve lise özel dersleri, yeminli tercümanlık, Osmanlıca transkripsiyon, e-ticaret, yazılım ve yapay zekâ otomasyonu için bağımsız uzmanlarla buluşun.",
  applicationName: "Maraş Destek",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName: "Maraş Destek",
    title: "Maraş Destek | İhtiyacınıza uygun hizmet, tek noktada",
    description:
      "Kahramanmaraş'ta farklı alanlardaki hizmet ihtiyaçlarınızı doğru hizmet sağlayıcılarla buluşturan platform. Özel ders, yeminli tercümanlık ve Osmanlıca transkripsiyon seçeneklerini keşfedin.",
  },
  twitter: {
    card: "summary",
    title: "Maraş Destek | İhtiyacınıza uygun hizmet, tek noktada",
    description:
      "Kahramanmaraş'ta farklı alanlardaki hizmet ihtiyaçlarınızı doğru hizmet sağlayıcılarla buluşturan platform. Özel ders, yeminli tercümanlık ve Osmanlıca transkripsiyon seçeneklerini keşfedin.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f5ef",
  colorScheme: "light",
};

function Brand() {
  return (
    <Link aria-label="Maraş Destek ana sayfa" className="brand" href="/">
      <span className="brand-mark" aria-hidden="true">m.</span>
      <span className="brand-name">maraş<span>destek</span></span>
    </Link>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-scroll-behavior="smooth">
      <body>
        <div className="announcement">
          <span className="announcement-dot" aria-hidden="true" />
          İhtiyacınız için doğru uzmanı bulmanın kolay yolu
        </div>
        <SiteHeader />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand />
              <p>Farklı ihtiyaçlar, doğru uzmanlarla. Hizmet bulmayı daha anlaşılır hale getiriyoruz.</p>
            </div>
            <div className="footer-links">
              <span className="footer-heading">Hizmet alanları</span>
              {services.map((service) => (
                <Link href={`/hizmetler/${service.slug}`} key={service.slug}>
                  {service.shortName}
                </Link>
              ))}
            </div>
            <div className="footer-links footer-info">
              <span className="footer-heading">Maraş Destek</span>
              <Link href="/#nasil-calisir">Nasıl çalışır?</Link>
              <Link href="/#hakkimizda">Hakkımızda</Link>
              <Link href="/#hizmetler">Hizmetleri keşfet</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Maraş Destek</span>
            <span>Bağımsız hizmet sağlayıcılarıyla buluşturan platform.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

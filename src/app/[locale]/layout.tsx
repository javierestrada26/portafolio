import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Instrument_Sans, Source_Code_Pro, Wix_Madefor_Display } from "next/font/google";
import "../globals.css";

const displayFont = Wix_Madefor_Display({
  weight: ["600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-wix-madefor-display",
});

const bodyFont = Instrument_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-sans",
});

const monoFont = Source_Code_Pro({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "Rodrigo Estrada | Backend · DevOps · Security",
  description: "Portfolio profesional de Rodrigo Estrada: backend development, DevOps e information security.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
};

export function generateStaticParams() {
  return [{ locale: "es" }, { locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!["es", "en"].includes(locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} dark scroll-smooth`}
    >
      <body className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased selection:bg-dark-primary-container selection:text-dark-on-primary-container">
        {/* Material Symbols Outlined no está disponible en next/font/google
            en esta versión de Next; se carga igual que en la referencia,
            con display=block para evitar el flash de nombres de icono. */}
        <link
          rel="stylesheet"
          precedence="default"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
        {children}
      </body>
    </html>
  );
}

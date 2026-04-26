import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ChatAgent from "@/components/ChatAgent";

const geistSans = localFont({
  src: "./fonts/GeistSans.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});

const geistMono = localFont({
  src: "./fonts/GeistMono.woff2",
  variable: "--font-mono",
  weight: "100 900",
  display: "swap",
  fallback: ["SFMono-Regular", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://singcloud.ga"),
  title: "SingCloud — Infrastructure Cloud au Gabon | SING",
  description:
    "SingCloud, filiale cloud de SING (Société d'Incubation Numérique du Gabon). Hébergement VPS, serveurs dédiés, noms de domaine, messagerie, sécurité et infogérance pour les entreprises gabonaises et africaines.",
  keywords: [
    "cloud Gabon",
    "VPS Gabon",
    "hébergement web Gabon",
    "SING",
    "SingCloud",
    "serveur dédié",
    "infogérance",
    "domaine .ga",
  ],
  openGraph: {
    title: "SingCloud — Infrastructure Cloud au Gabon",
    description: "Hébergement, VPS, Bare Metal, Messagerie, Sécurité et Infogérance pour les entreprises en Afrique.",
    url: "https://singcloud.ga",
    siteName: "SingCloud",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <ChatAgent />
      </body>
    </html>
  );
}

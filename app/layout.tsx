import type { Metadata, Viewport } from "next";
import { Great_Vibes, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CurtainProvider } from "@/components/CurtainProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ragiandsaurabh.in"),
  title: "Ragi & Saurabh — A Bollywood Wedding Premiere",
  description:
    "Join Ragi Nandha and Saurabh Singh for a Bollywood-inspired wedding celebration in Rajkot on 17 January 2027. Vows, vintage glamour and a little movie magic.",
  keywords: [
    "Ragi Nandha",
    "Saurabh Singh",
    "wedding invitation",
    "Rajkot wedding",
    "Bollywood wedding",
    "17 January 2027",
  ],
  openGraph: {
    title: "Ragi & Saurabh — A Bollywood Wedding Premiere",
    description:
      "A love story, now showing. Join us in Rajkot on 17 January 2027 for vows, vintage glamour and a little Bollywood magic.",
    type: "website",
    images: [
      {
        url: "/images/2.webp",
        width: 896,
        height: 1200,
        alt: "Ragi and Saurabh beneath a glowing floral arch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ragi & Saurabh — A Bollywood Wedding Premiere",
    description: "A love story, now showing. 17 January 2027 · Rajkot.",
    images: ["/images/2.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#7A0F2E",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${greatVibes.variable} ${montserrat.variable}`}
    >
      <body>
        <CurtainProvider>{children}</CurtainProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}

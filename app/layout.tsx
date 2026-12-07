import type { Metadata } from "next";
import { Instrument_Sans, Newsreader, Poppins } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-sans",
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins-var",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drdeoclides.com.br"),
  title: {
    template: "%s · Dr. Deoclides",
    default: "Neurocirurgião de Coluna em Recife | Escoliose e Hérnia de Disco · Dr. Deoclides",
  },
  description:
    "Dr. Deoclides, neurocirurgião especialista em coluna em Recife: escoliose, hérnia de disco, estenose e casos complexos. Atende 13 planos de saúde e particular. CRM-PE 17015 · RQE 1548.",
  keywords: [
    "neurocirurgião de coluna Recife",
    "especialista em escoliose Recife",
    "cirurgia de coluna Recife",
    "hérnia de disco Recife",
    "neurocirurgião plano de saúde Recife",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Dr. Deoclides",
    images: [
      {
        url: "/images/hero-image.png",
        width: 3840,
        height: 1482,
        alt: "Dr. Deoclides, neurocirurgião de coluna em Recife",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
    languages: { "pt-BR": "/" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${instrumentSans.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

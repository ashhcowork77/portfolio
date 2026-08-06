import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-gules-mu-16.vercel.app"),
  title: "Aston Rodriguez — Data Science Student & ML Product Builder",
  description:
    "Aston Rodriguez builds machine-learning systems, data products, and polished digital experiences.",
  authors: [{ name: "Aston Rodriguez" }],
  openGraph: {
    title: "Aston Rodriguez — Data Science Student & ML Product Builder",
    description: "Machine learning, analytics, and product engineering portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aston Rodriguez | Data Scientist & ML Engineer",
  description: "Portfolio of Aston Rodriguez - Data Scientist specializing in Machine Learning, Statistical Analysis, and Data Visualization. Based in Karnataka, India.",
  keywords: ["Data Scientist", "Machine Learning", "ML Engineer", "Python", "Portfolio"],
  authors: [{ name: "Aston Rodriguez" }],
  openGraph: {
    title: "Aston Rodriguez | Data Scientist & ML Engineer",
    description: "Data Scientist specializing in ML, statistical analysis, and data visualization.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>" />
      </head>
      <body className={`${syne.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}

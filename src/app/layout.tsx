import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aston-rodrigues.vercel.app"),
  title: "Aston Rodrigues — Data Science Student & ML Product Builder",
  description:
    "Aston Rodrigues builds machine-learning systems, data products, and polished digital experiences.",
  authors: [{ name: "Aston Rodrigues" }],
  openGraph: {
    title: "Aston Rodrigues — Data Science Student & ML Product Builder",
    description: "Machine learning, analytics, and product engineering portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={manrope.variable}>
        {children}
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var stored=localStorage.getItem('portfolio-theme');var theme=stored==='light'||stored==='dark'?stored:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;}catch(e){document.documentElement.dataset.theme='light';}})();`}
        </Script>
      </body>
    </html>
  );
}

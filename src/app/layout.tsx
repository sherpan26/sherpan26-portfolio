import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nima Sherpa — Software Engineer",
  description:
    "Growing ideas into reliable software. Rutgers CS student and software engineer building AI-powered tools, backend systems, and data pipelines. Incoming Java Developer Intern at Fiserv.",
  keywords: [
    "Nima Sherpa",
    "Software Engineer",
    "Rutgers",
    "Full-Stack Developer",
    "AI",
    "Portfolio",
  ],
  openGraph: {
    title: "Nima Sherpa — Software Engineer",
    description:
      "Growing ideas into reliable software. Rutgers CS student building AI + full-stack tools.",
    type: "website",
  },
};

/**
 * Applies the saved (or system) theme before paint to avoid a flash
 * of the wrong color scheme.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { loadBundle } from "@/lib/content";
import "./globals.css";

const sans = Inter_Tight({
  variable: "--font-sans-face",
  subsets: ["latin"],
});

const display = Instrument_Serif({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
});

export const revalidate = 60;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06080d" },
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await loadBundle();
  return {
    title: {
      default: settings.seo_title || settings.name,
      template: `%s · ${settings.name}`,
    },
    description: settings.seo_description || settings.intro,
  };
}

/** Runs before paint so the saved theme never flashes. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}document.documentElement.classList.add("js")})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${sans.variable} ${display.variable} ${mono.variable} antialiased`}>{children}</body>
    </html>
  );
}

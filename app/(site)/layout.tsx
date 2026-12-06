import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { EraseOverlay } from "@/components/EraseOverlay";
import { profile } from "@/lib/content";
import "./globals.css";

const bricolage = localFont({
  src: "./fonts/bricolage.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const caveat = localFont({
  src: [
    { path: "./fonts/caveat-500.woff2", weight: "500" },
    { path: "./fonts/caveat-700.woff2", weight: "700" },
  ],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-theta-neon-45.vercel.app"),
  title: { default: `${profile.name}, ${profile.role}`, template: `%s | ${profile.name}` },
  description: profile.description,
  openGraph: { type: "website", siteName: profile.name },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#1d2b27" },
  ],
};

// Runs before first paint: saved choice wins, otherwise follow the device.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <EraseOverlay />
        <Analytics />
      </body>
    </html>
  );
}

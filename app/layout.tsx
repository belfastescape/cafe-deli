import type { Metadata } from "next";
import { Archivo, Yellowtail, Hanken_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "800", "900"],
  variable: "--font-archivo",
});

const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-yellowtail",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: "Penny Lane — Big sandwiches, good coffee.",
  description:
    "A proper corner deli — piled-high toasties, fresh bakes and a strong brew. Six things on the board, all of them the good stuff.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${yellowtail.variable} ${hanken.variable}`}
    >
      <body className="antialiased font-[family-name:var(--font-hanken)] bg-[#f6efe0] text-[#2a1f18]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

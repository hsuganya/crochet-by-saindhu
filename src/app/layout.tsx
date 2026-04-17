import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import AppFrame from "@/components/AppFrame";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Crochet Class Manager",
  description: "Track student attendance and invoices for crochet classes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <AppFrame>{children}</AppFrame>
      </body>
    </html>
  );
}

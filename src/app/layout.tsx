import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HideOn } from "@/components/layout/HideOn";

const bueno = localFont({
  src: "./fonts/Bueno-VF.ttf",
  variable: "--font-bueno",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Studio: Product, Graphic & Interior Design",
    template: "%s · Studio",
  },
  description: "Product design, graphic design and interior design studio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bueno.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        {/* The Projects panels fill the screen, so that page has no footer. */}
        <HideOn paths={["/projects"]}>
          <Footer />
        </HideOn>
      </body>
    </html>
  );
}

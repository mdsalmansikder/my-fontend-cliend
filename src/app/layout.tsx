import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers/app-providers";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kindora — Together We Make a Difference",
    template: "%s | Kindora",
  },
  description:
    "Discover local volunteering opportunities, create community service events, and connect with neighbors to make a lasting social impact.",
  keywords: [
    "volunteering",
    "community service",
    "social development",
    "nonprofit",
    "charity events",
    "Kindora",
  ],
  openGraph: {
    title: "Kindora — Together We Make a Difference",
    description:
      "Small Actions. Big Changes. Stronger Communities. Discover local volunteering opportunities and become part of something meaningful.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FAF9F6] text-[#111827] dark:bg-[#0B120E] dark:text-[#F3F4F6]">
        <AppProviders>
          <Suspense
            fallback={
              <div className="h-16 w-full border-b border-[#E5E7EB]/80 bg-[#FAF9F6]/90 dark:border-[#22352A]/80 dark:bg-[#0B120E]/90" />
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}

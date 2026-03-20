import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import DemoBanner from "@/components/DemoBanner";
import Nav from "@/components/Nav";
import { buildMeta } from "@/lib/seo";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = buildMeta({
  title: "Your Health, Our Priority",
  description:
    "Clearview Medical provides compassionate, patient-centered primary care, pediatrics, and preventive health services for the whole family.",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <DemoBanner />
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-200 mt-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Clearview Medical. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/services" className="hover:text-gray-700 transition-colors">
                Services
              </Link>
              <Link href="/providers" className="hover:text-gray-700 transition-colors">
                Providers
              </Link>
              <Link href="/patients" className="hover:text-gray-700 transition-colors">
                Patient Resources
              </Link>
              <Link href="/contact" className="hover:text-gray-700 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { ApolloWrapper } from "@/lib/apollo-wrapper";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Tastio — Taste the world, one dish at a time",
  description:
    "Find top-rated restaurants near you, explore menus, read real reviews, and book your table — all in one place.",
  keywords: "restaurant, food, chef, booking, review, tastio",
  openGraph: {
    title: "Tastio",
    description: "Discover incredible food near you",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <ApolloWrapper>
          <Navbar />
          <main>{children}</main>
        </ApolloWrapper>
      </body>
    </html>
  );
}

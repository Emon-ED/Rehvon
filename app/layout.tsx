import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rehvon - Luxury in Every Thread",
    template: "%s | Rehvon",
  },
  description:
    "Discover premium men's fashion at Rehvon. Curated collections of luxury shirts, trousers, blazers, and accessories for the modern gentleman.",
  keywords: [
    "men's fashion",
    "luxury clothing",
    "premium shirts",
    "blazers",
    "designer menswear",
    "Rehvon",
  ],
  openGraph: {
    title: "Rehvon - Luxury in Every Thread",
    description: "Premium men's fashion for the modern gentleman.",
    type: "website",
    locale: "en_IN",
    siteName: "Rehvon",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>{children}</WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

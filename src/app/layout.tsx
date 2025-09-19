import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import "./globals.css";
import MobileFooter from "@/components/mobile-footer";
import { CartProvider } from "@/hooks/use-cart";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "The Best and Oldest in the Community | Orders/Cards",
  description:
    "Your one-stop hub for the best deals on digital goods and electronics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          "font-body bg-background text-foreground antialiased",
          roboto.variable
        )}
      >
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <main className="flex-grow">{children}</main>
            <MobileFooter />
          </div>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}

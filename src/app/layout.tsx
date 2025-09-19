import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import "./globals.css";
import MobileFooter from "@/components/mobile-footer";
import { CartProvider } from "@/hooks/use-cart";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn("font-body bg-background text-foreground antialiased")}>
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

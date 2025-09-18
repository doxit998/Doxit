import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import { deals as dealData, Deal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShoppingBag, Instagram, Mail, Phone } from "lucide-react";
import { FaTelegramPlane } from 'react-icons/fa';


function TelegramIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
        </svg>
    )
}

export default function Home() {
  return (
    <div className="w-full">
      <Header />
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <section className="text-center py-16 md:py-24">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
            Unbeatable Deals, Every Day
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
            Your one-stop hub for the best deals on digital goods, electronics, and more. Dive in and start saving!
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="#deals" passHref>
              <Button size="lg" className="text-lg">
                <ShoppingBag className="mr-2" />
                Shop Deals
              </Button>
            </Link>
          </div>
        </section>

        <div id="deals" className="mb-16">
          <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl mb-8">
            Trending
          </h1>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {dealData.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </div>
        
        <footer className="w-full py-12 bg-card/50 rounded-lg">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tighter text-white">Contact Us</h2>
            <p className="mt-2 text-muted-foreground">
              Have questions? We're here to help.
            </p>
            <div className="mt-6 flex justify-center gap-6">
              <Link href="https://www.instagram.com/doxit_carder?utm_source=ig_web_button_share_sheet&igsh=ZzExMDd0aHZlZ3o0" target="_blank">
                <Button variant="ghost" size="icon">
                  <Instagram className="h-7 w-7 text-primary" />
                  <span className="sr-only">Instagram</span>
                </Button>
              </Link>
              <Link href="https://t.me/your_telegram_channel" target="_blank">
                <Button variant="ghost" size="icon">
                  <TelegramIcon className="h-7 w-7 text-primary" />
                  <span className="sr-only">Telegram</span>
                </Button>
              </Link>
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              © {new Date().getFullYear()} doxitcarder. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

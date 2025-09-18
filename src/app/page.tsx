import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import { deals as dealData, Deal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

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

        <div id="deals">
          <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl mb-8">
            Today's Deals
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {dealData.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

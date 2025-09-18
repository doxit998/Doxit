import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import { deals as dealData, Deal } from "@/lib/data";

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <Header />
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl mb-8">
          Today's Deals
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {dealData.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      </main>
    </div>
  );
}

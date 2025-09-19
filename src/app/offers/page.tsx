import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import { deals as dealData, Deal } from "@/lib/data";

const specialOffers: Deal[] = dealData.filter(deal => 
    deal.id === 'credit-card-1' || 
    deal.id === 'phone-1' ||
    deal.id === 'amazon-3' ||
    deal.id === 'uc-3'
);

export default function OffersPage() {
  return (
    <div className="min-h-screen w-full">
      <Header />
      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl">Special Offers</h2>
            <p className="mt-4 text-lg text-muted-foreground">Hand-picked deals just for you.</p>
        </div>
        <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl mb-8">
          Trending
        </h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {specialOffers.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      </main>
    </div>
  );
}

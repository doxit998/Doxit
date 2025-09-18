import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import { deals as dealData, Deal } from "@/lib/data";

const categoryNames: { [key: string]: string } = {
    "prepaid": "Prepaid Cards",
    "smartphones": "Smartphones",
    "uc": "PUBG UC",
    "amazon": "Amazon Orders",
    "game-currency": "Game Currency",
};

export default function CategoryPage({ params }: { params: { categoryName: string } }) {
  const { categoryName } = params;
  const deals = dealData.filter((deal) => deal.category === categoryName);
  const pageTitle = categoryNames[categoryName] || "Category";

  return (
    <div className="w-full">
      <Header />
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl">{pageTitle}</h1>
            <p className="mt-4 text-lg text-muted-foreground">Browse deals in the {pageTitle} category.</p>
        </div>
        {deals.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {deals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">No deals found in this category.</p>
        )}
      </main>
    </div>
  );
}
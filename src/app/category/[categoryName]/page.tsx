import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import { deals as dealData, Deal } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, DollarSign } from "lucide-react";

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

        {categoryName === 'smartphones' && (
            <div className="grid md:grid-cols-2 gap-6 mb-12">
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Smartphone className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">Trending iPhones</h3>
                            <p className="text-muted-foreground">The hottest iPhone deals right now.</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Smartphone className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">Trending Androids</h3>
                            <p className="text-muted-foreground">Top-selling Androids at great prices.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )}

        {deals.length > 0 ? (
          <div>
            <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl mb-8">
              Trending
            </h1>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {deals.map((deal) => (
                <DealCard key={deal.id} deal={deal} />
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-muted-foreground">No deals found in this category.</p>
        )}
      </main>
    </div>
  );
}

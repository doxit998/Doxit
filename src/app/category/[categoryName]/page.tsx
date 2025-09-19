import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import { deals as dealData, Deal } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, DollarSign, Gift, Box, Gamepad2, ShoppingCart } from "lucide-react";

const categoryNames: { [key: string]: string } = {
    "credit-cards": "Credit cards",
    "smartphones": "Smartphones",
    "uc": "PUBG UC",
    "amazon": "Amazon Orders",
    "game-currency": "Game Currency",
};

export default function CategoryPage({ params }: { params: { categoryName: string } }) {
  const categoryName = params.categoryName;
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

        {categoryName === 'credit-cards' && (
            <div className="grid md:grid-cols-2 gap-6 mb-12">
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Gift className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">Cheapest Card: ₹1,500</h3>
                            <p className="text-muted-foreground">Get ₹32,000 Balance</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Gift className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">Best Value: ₹2,000</h3>
                            <p className="text-muted-foreground">Get ₹40,000 Balance</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )}

        {categoryName === 'uc' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Gamepad2 className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">73,000 UC Pack</h3>
                            <p className="text-muted-foreground">Price: ₹2,200</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Gamepad2 className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">100,000 UC Pack</h3>
                            <p className="text-muted-foreground">Price: ₹2,600</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Gamepad2 className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">150,000 UC Pack</h3>
                            <p className="text-muted-foreground">Price: ₹3,500</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )}

        {categoryName === 'amazon' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Box className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">Order Value: ₹30,000</h3>
                            <p className="text-muted-foreground">Price: ₹1,000</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Box className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">Order Value: ₹1,00,000</h3>
                            <p className="text-muted-foreground">Price: ₹5,000</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Box className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">Order Value: ₹5,00,000</h3>
                            <p className="text-muted-foreground">Price: ₹10,000</p>
                        </div>
                    </CardContent>
                </Card>
                 <Card className="bg-card/50 border-primary">
                    <CardContent className="p-6 flex items-center gap-4">
                        <Box className="h-10 w-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold">Order Value: ₹10,00,000</h3>
                            <p className="text-muted-foreground">Price: ₹20,000</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )}
        
        {categoryName === 'game-currency' && (
            <p className="text-center text-lg text-muted-foreground mb-12">Top up your favorite games with discounted currency.</p>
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

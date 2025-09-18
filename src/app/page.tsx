import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { deals as dealData, Deal } from "@/lib/data";

const categories = [
  { value: "prepaid", label: "Prepaid Cards" },
  { value: "smartphones", label: "Smartphones" },
  { value: "uc", label: "PUBG UC" },
  { value: "amazon", label: "Amazon Orders" },
  { value: "game-currency", label: "Game Currency" },
];

export default function Home() {
  const getDealsByCategory = (category: string): Deal[] => {
    return dealData.filter((deal) => deal.category === category);
  };

  return (
    <div className="min-h-screen w-full">
      <Header />
      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <Tabs defaultValue="prepaid" className="w-full">
          <div className="flex justify-center">
            <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
              {categories.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value}>
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          {categories.map((cat) => (
            <TabsContent key={cat.value} value={cat.value} className="mt-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {getDealsByCategory(cat.value).map((deal) => (
                  <DealCard key={deal.id} deal={deal} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}

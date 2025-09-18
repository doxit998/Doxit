import DealCard from "@/components/deal-card";
import Header from "@/components/header";
import { deals as dealData } from "@/lib/data";
import { Suspense } from "react";

function SearchResults({ query }: { query: string }) {
  const filteredDeals = dealData.filter(deal =>
    deal.title.toLowerCase().includes(query.toLowerCase()) ||
    deal.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl">Search Results</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          {filteredDeals.length > 0 ? `Showing results for "${query}"` : `No results found for "${query}"`}
        </p>
      </div>
      {filteredDeals.length > 0 && (
        <div>
          <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl mb-8">
            Trending
          </h1>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const query = typeof searchParams?.q === "string" ? searchParams.q : "";

  return (
    <div className="w-full">
      <Header />
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Suspense fallback={<p>Loading search results...</p>}>
          <SearchResults query={query} />
        </Suspense>
      </main>
    </div>
  );
}

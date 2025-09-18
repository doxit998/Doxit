import { Gem, Ticket } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-border/50 bg-background/50 px-4 py-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <Link href="/" className="flex items-center gap-3">
        <Gem className="h-8 w-8" />
        <h1 className="font-headline text-4xl font-bold tracking-tighter text-white">
          BargainHub
        </h1>
      </Link>
      <nav>
        <Link href="/offers">
          <Button variant="outline">
            <Ticket className="mr-2" />
            Special Offers
          </Button>
        </Link>
      </nav>
    </header>
  );
}

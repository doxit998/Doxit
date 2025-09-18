import { Gem, Search, ShoppingCart, Ticket, User } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/50 px-4 py-3 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <Gem className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-3xl font-bold tracking-tighter text-white hidden md:block">
            BargainHub
          </h1>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-4">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search BargainHub..."
              className="w-full pl-4 pr-12 h-10 rounded-full bg-card border-border focus:ring-primary"
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-primary hover:bg-primary/80"
            >
              <Search className="h-4 w-4 text-primary-foreground" />
              <span className="sr-only">Search</span>
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link href="/offers" passHref>
            <Button variant="ghost" className="hidden sm:inline-flex">
              <Ticket className="mr-2" />
              Offers
            </Button>
          </Link>
          <Button variant="ghost" size="icon">
            <User />
            <span className="sr-only">Account</span>
          </Button>
          <Button variant="ghost" size="icon">
            <ShoppingCart />
            <span className="sr-only">Cart</span>
          </Button>
        </nav>
      </div>
    </header>
  );
}

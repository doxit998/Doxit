import { Gem, MapPin, Menu, Search, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const categories = [
  { href: "/category/prepaid", label: "Prepaid Cards" },
  { href: "/category/smartphones", label: "Smartphones" },
  { href: "/category/uc", label: "PUBG UC" },
  { href: "/category/amazon", label: "Amazon Orders" },
  { href: "/category/game-currency", label: "Game Currency" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm">
      <div className="border-b border-border/50">
        <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex flex-shrink-0 items-center gap-2">
            <Gem className="h-8 w-8 text-primary" />
            <span className="hidden text-3xl font-bold tracking-tighter text-white md:block">
              BargainHub
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-3xl mx-4">
            <div className="relative">
               <Button
                variant="outline"
                className="absolute left-0 top-0 h-full rounded-r-none rounded-l-full border-r-0"
              >
                All <span className="ml-1 hidden sm:inline">▼</span>
              </Button>
              <Input
                type="search"
                placeholder="Search BargainHub..."
                className="h-12 w-full rounded-full bg-card pl-20 pr-14 sm:pl-24 focus:ring-primary"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-primary hover:bg-primary/80"
              >
                <Search className="h-5 w-5 text-primary-foreground" />
                <span className="sr-only">Search</span>
              </Button>
            </div>
          </div>

          {/* User Navigation */}
          <nav className="flex items-center gap-2 sm:gap-4">
            <Link href="/offers" passHref>
              <Button variant="ghost" className="hidden lg:inline-flex text-white">
                <div className="text-left">
                  <p className="text-xs">Hello, sign in</p>
                  <p className="font-bold">Account & Lists</p>
                </div>
              </Button>
            </Link>
             <Link href="/offers" passHref>
              <Button variant="ghost" className="hidden lg:inline-flex text-white">
                <div className="text-left">
                  <p className="text-xs">Returns</p>
                  <p className="font-bold">& Orders</p>
                </div>
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="text-white relative">
              <ShoppingCart className="h-8 w-8" />
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">0</span>
              <span className="sr-only">Cart</span>
            </Button>
          </nav>
        </div>
      </div>
      <div className="border-b border-border/50 bg-background/80">
         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <nav className="flex items-center justify-center gap-4 text-sm font-medium h-10 overflow-x-auto">
              <Button variant="ghost" size="sm" className="text-white flex items-center gap-1">
                <Menu className="h-5 w-5"/>
                All
              </Button>
              {categories.map((cat) => (
                <Link key={cat.href} href={cat.href} className="text-white whitespace-nowrap hover:text-primary transition-colors">
                    {cat.label}
                </Link>
              ))}
            </nav>
         </div>
      </div>
    </header>
  );
}

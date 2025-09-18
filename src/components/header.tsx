'use client';

import { Menu, Search, ShoppingCart, Camera, Mic } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { useCart } from "@/hooks/use-cart";
import Image from "next/image";

const categories = [
  { href: "/category/prepaid", label: "Prepaid Cards" },
  { href: "/category/smartphones", label: "Smartphones" },
  { href: "/category/uc", label: "PUBG UC" },
  { href: "/category/amazon", label: "Amazon Orders" },
  { href: "/category/game-currency", label: "Game Currency" },
];

export default function Header() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const { items } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };
  
  const handleSearchOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`, { scroll: false });
    } else {
      router.push(`/`, { scroll: false });
    }
  }


  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-lg rounded-b-lg">
      <div className="border-b border-border/50">
        <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex flex-shrink-0 items-center gap-2 md:hidden">
            <Image src="/logo.jpg" alt="doxitcarder logo" width={32} height={32} className="h-8 w-8 rounded-full" />
          </Link>

          <Link href="/" className="hidden flex-shrink-0 items-center gap-2 md:flex">
            <Image src="/logo.jpg" alt="doxitcarder logo" width={32} height={32} className="h-8 w-8 rounded-full" />
            <span className="hidden text-3xl font-bold tracking-tighter text-white md:block">
              doxitcarder
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-3xl mx-auto">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search doxitcarder..."
                className="h-12 w-full rounded-full bg-card pl-10 pr-20 focus:ring-primary"
                value={searchQuery}
                onChange={handleSearchOnChange}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                 <button type="submit" className="p-2 -m-2">
                   <Search className="h-5 w-5 text-muted-foreground" />
                 </button>
                 <Camera className="h-5 w-5 text-muted-foreground" />
                 <Mic className="h-5 w-5 text-muted-foreground" />
              </div>
            </form>
          </div>

          {/* User Navigation (Desktop) */}
          <nav className="hidden md:flex items-center gap-2 sm:gap-4">
             <Link href="/offers" passHref>
              <Button variant="ghost" className="text-white">
                Offers
              </Button>
            </Link>
            <Link href="/cart" passHref>
              <Button variant="ghost" size="icon" className="text-white relative">
                <ShoppingCart className="h-6 w-6" />
                {isClient && items.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {items.length}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </Button>
            </Link>
          </nav>
        </div>
      </div>
      <div className="border-b border-border/50 bg-transparent">
         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <nav className="flex items-center justify-start md:justify-center gap-4 text-sm font-medium h-10 overflow-x-auto">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-white flex items-center gap-1 md:hidden">
                    <Menu className="h-5 w-5"/>
                    All
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <SheetHeader>
                        <SheetTitle>Categories</SheetTitle>
                    </SheetHeader>
                   <nav className="flex flex-col gap-4 mt-8">
                      {categories.map((cat) => (
                        <Link key={cat.href} href={cat.href} className="text-white whitespace-nowrap hover:text-primary transition-colors text-lg">
                            {cat.label}
                        </Link>
                      ))}
                    </nav>
                </SheetContent>
              </Sheet>
              <div className="hidden md:flex items-center gap-4">
                {categories.map((cat) => (
                  <Link key={cat.href} href={cat.href} className="text-white whitespace-nowrap hover:text-primary transition-colors">
                      {cat.label}
                  </Link>
                ))}
              </div>
            </nav>
         </div>
      </div>
    </header>
  );
}

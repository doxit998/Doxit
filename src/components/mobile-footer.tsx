'use client';
import Link from 'next/link';
import { Home, User, ShoppingCart, Menu as MenuIcon, LayoutGrid } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { useCart } from '@/hooks/use-cart';
import { useState, useEffect } from 'react';

const categories = [
  { href: "/category/credit-cards", label: "Credit cards" },
  { href: "/category/smartphones", label: "Smartphones" },
  { href: "/category/uc", label: "PUBG UC" },
  { href: "/category/amazon", label: "Amazon Orders" },
  { href: "/category/game-currency", label: "Game Currency" },
];

export default function MobileFooter() {
  const { items } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-sm md:hidden">
      <nav className="flex h-16 items-center justify-around">
        <Link href="/" passHref>
          <Button variant="ghost" className="flex flex-col h-full justify-center items-center text-white">
            <Home className="h-6 w-6" />
            <span className="text-xs">Home</span>
          </Button>
        </Link>
        <Link href="/offers" passHref>
          <Button variant="ghost" className="flex flex-col h-full justify-center items-center text-white">
            <LayoutGrid className="h-6 w-6" />
            <span className="text-xs">Offers</span>
          </Button>
        </Link>
        <Link href="/cart" passHref>
          <Button variant="ghost" className="flex flex-col h-full justify-center items-center text-white relative">
            <ShoppingCart className="h-6 w-6" />
            <span className="text-xs">Cart</span>
            {isClient && items.length > 0 && (
              <span className="absolute top-1 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {items.length}
              </span>
            )}
          </Button>
        </Link>
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" className="flex flex-col h-full justify-center items-center text-white">
                    <MenuIcon className="h-6 w-6" />
                    <span className="text-xs">Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle className="text-2xl font-bold text-white mb-4">Categories</SheetTitle>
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
      </nav>
    </footer>
  );
}

import Link from 'next/link';
import { Home, User, ShoppingCart, Menu, LayoutGrid } from 'lucide-react';
import { Button } from './ui/button';

export default function MobileFooter() {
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
        <Link href="/offers" passHref>
          <Button variant="ghost" className="flex flex-col h-full justify-center items-center text-white">
            <User className="h-6 w-6" />
            <span className="text-xs">Account</span>
          </Button>
        </Link>
        <Button variant="ghost" className="flex flex-col h-full justify-center items-center text-white relative">
          <ShoppingCart className="h-6 w-6" />
          <span className="text-xs">Cart</span>
           <span className="absolute top-1 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">0</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-full justify-center items-center text-white">
          <Menu className="h-6 w-6" />
          <span className="text-xs">Menu</span>
        </Button>
      </nav>
    </footer>
  );
}

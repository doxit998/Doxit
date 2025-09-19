'use client';

import Image from "next/image";
import type { Deal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";

type DealCardProps = {
  deal: Deal;
};

export default function DealCard({ deal }: DealCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem(deal);
    toast({
      title: "Added to cart!",
      description: `${deal.title} has been added to your cart.`,
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden border-border bg-card shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-foreground/20">
      <CardHeader className="p-0">
        <div className="relative aspect-square w-full">
          <Image
            src={deal.imageUrl}
            alt={deal.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
            data-ai-hint={deal.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-2 md:p-4">
        <h3 className="font-headline text-base md:text-lg font-bold leading-tight line-clamp-1 md:line-clamp-2">
          {deal.title}
        </h3>
        <p className="mt-1 text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-2">
          {deal.description}
        </p>
      </CardContent>
      <CardFooter className="mt-auto flex items-center justify-between p-2 md:p-4">
        <div>
          {deal.originalPrice && (
            <p className="text-xs md:text-sm text-muted-foreground line-through">
              ₹{deal.originalPrice.toLocaleString()}
            </p>
          )}
          <p className="text-lg md:text-xl font-bold text-primary">
            ₹{deal.price.toLocaleString()}
          </p>
        </div>
        <Button variant="default" onClick={handleAddToCart}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Buy
        </Button>
      </CardFooter>
    </Card>
  );
}

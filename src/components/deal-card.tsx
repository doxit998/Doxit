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

type DealCardProps = {
  deal: Deal;
};

export default function DealCard({ deal }: DealCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden border-border bg-card shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-foreground/20">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={deal.imageUrl}
            alt={deal.title}
            fill
            className="object-cover"
            data-ai-hint={deal.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <h3 className="font-headline text-lg font-bold leading-tight">
          {deal.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {deal.description}
        </p>
      </CardContent>
      <CardFooter className="mt-auto flex items-center justify-between p-4">
        <div>
          {deal.originalPrice && (
            <p className="text-sm text-muted-foreground line-through">
              ₹{deal.originalPrice.toLocaleString()}
            </p>
          )}
          <p className="text-xl font-bold text-primary">
            ₹{deal.price.toLocaleString()}
          </p>
        </div>
        <Button variant="default">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Buy
        </Button>
      </CardFooter>
    </Card>
  );
}

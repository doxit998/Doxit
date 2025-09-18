'use client';

import Header from "@/components/header";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { X, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";


export default function CartPage() {
  const { items, removeItem, clearCart } = useCart();
  const { toast } = useToast();

  const total = items.reduce((acc, item) => acc + item.price, 0);

  const handleRemoveItem = (itemId: string, itemTitle: string) => {
    removeItem(itemId);
    toast({
      title: "Item removed",
      description: `${itemTitle} has been removed from your cart.`,
      variant: 'destructive'
    });
  };
  
  const handleClearCart = () => {
    clearCart();
    toast({
        title: "Cart cleared",
        description: "All items have been removed from your cart.",
        variant: 'destructive'
    });
  };

  return (
    <div className="w-full">
      <Header />
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl">Your Cart</h1>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <div className="flex justify-end mb-4">
                    <Button variant="outline" onClick={handleClearCart}>
                        Clear Cart
                    </Button>
                </div>
              <Card className="bg-card/50">
                <CardContent className="p-0">
                  <div className="flex flex-col divide-y divide-border">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center p-4">
                        <div className="relative h-20 w-20 rounded-md overflow-hidden">
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="ml-4 flex-grow">
                          <h3 className="font-bold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                          <p className="text-lg font-bold text-primary mt-1">₹{item.price.toLocaleString()}</p>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id, item.title)}>
                          <X className="h-5 w-5" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="bg-card/50 sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between">
                    <p>Subtotal</p>
                    <p>₹{total.toLocaleString()}</p>
                  </div>
                   <div className="flex justify-between mt-2 text-muted-foreground">
                    <p>Shipping</p>
                    <p>Free</p>
                  </div>
                  <Separator className="my-4" />
                  <div className="flex justify-between font-bold text-lg">
                    <p>Total</p>
                    <p>₹{total.toLocaleString()}</p>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href="https://www.instagram.com/doxit_carder?utm_source=ig_web_button_share_sheet&igsh=ZzExMDd0aHZlZ3o0" target="_blank" className="w-full">
                    <Button className="w-full" size="lg">Proceed to Checkout</Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-8">Your cart is empty.</p>
            <Link href="/" passHref>
              <Button size="lg">
                <ShoppingCart className="mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

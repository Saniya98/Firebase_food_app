"use client";

import Image from "next/image";
import type { Dish } from "@/lib/types";
import { useCart } from "@/context/CartProvider";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Utensils } from "lucide-react";

interface MenuItemCardProps {
  dish: Dish;
}

export function MenuItemCard({ dish }: MenuItemCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(dish);
    toast({
      title: "Added to cart!",
      description: `${dish.name} is waiting for you.`,
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-56 w-full">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint={dish.dataAiHint}
          />
        </div>
        <div className="p-6 pb-2">
          <CardTitle className="font-headline text-2xl">{dish.name}</CardTitle>
          <CardDescription className="mt-2 h-10">{dish.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-2">
        
      </CardContent>
      <CardFooter className="flex justify-between items-center p-6 pt-0">
        <p className="text-2xl font-bold text-primary">${dish.price.toFixed(2)}</p>
        <Button onClick={handleAddToCart} className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Utensils className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}

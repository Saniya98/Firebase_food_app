"use client";

import { useCart } from "@/context/CartProvider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CartItem } from "./CartItem";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart } from "lucide-react";

const DELIVERY_FEE = 5.0;
const TAX_RATE = 0.08;

export function CartSheet() {
  const {
    cartItems,
    isCartOpen,
    toggleCart,
    cartTotal,
    estimatedDeliveryTime,
  } = useCart();
  const { toast } = useToast();

  const taxAmount = cartTotal * TAX_RATE;
  const totalAmount = cartTotal + DELIVERY_FEE + taxAmount;

  const handleCheckout = () => {
    toast({
      title: "Coming Soon!",
      description: "Checkout functionality is not yet implemented.",
    });
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={toggleCart}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Your Order</SheetTitle>
        </SheetHeader>
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow pr-4">
              <div className="flex flex-col">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto flex flex-col gap-4 pt-4">
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">
                  Estimated Delivery:{" "}
                  <span className="font-semibold text-foreground">
                    {estimatedDeliveryTime} mins
                  </span>
                </p>
                <Separator />
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery Fee</span>
                  <span>${DELIVERY_FEE.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Taxes</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </Button>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <ShoppingCart className="w-24 h-24 text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold">Your cart is empty</h3>
            <p className="text-muted-foreground mt-2">Add some delicious food to get started!</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

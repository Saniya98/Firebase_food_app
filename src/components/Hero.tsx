import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative w-full h-[60vh] text-white">
      <div className="absolute inset-0 bg-black/60 z-10" />
      <Image
        src="https://placehold.co/1600x900.png"
        alt="Assortment of tandoori dishes"
        fill
        sizes="100vw"
        className="object-cover"
        priority
        data-ai-hint="indian food platter"
      />
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="font-headline text-5xl md:text-7xl font-bold drop-shadow-lg">
          Taste the Tradition of Tandoor
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl font-body drop-shadow-md">
          Experience authentic flavors cooked to perfection in our traditional clay oven. Fresh ingredients, rich spices, delivered to your door.
        </p>
        <Button size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6 px-8">
          Order Now
        </Button>
      </div>
    </section>
  );
}

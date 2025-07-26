import { menuData } from "@/lib/menu-data";
import { MenuItemCard } from "./MenuItemCard";

export function Menu() {
  const dishes = menuData;

  return (
    <section id="menu" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl sm:text-5xl font-bold text-foreground">
            Our Menu
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Each dish is a masterpiece, crafted with passion and the finest ingredients.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <MenuItemCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
}

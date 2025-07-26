import { UtensilsCrossed, Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <Link href="/" className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <UtensilsCrossed className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold">
                Farhan's Tandoor House
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">123 Spice Street, Flavor Town, 12345</p>
            <p className="text-sm text-muted-foreground">(123) 456-7890</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-6 w-6 hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="h-6 w-6 hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>
        <div className="border-t border-border/20 mt-8 pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Farhan's Tandoor House. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

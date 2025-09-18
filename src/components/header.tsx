import { Gem } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-center gap-3 border-b border-border/50 bg-background/50 py-6 backdrop-blur-sm">
      <Gem className="h-8 w-8" />
      <h1 className="font-headline text-4xl font-bold tracking-tighter text-white">
        BargainHub
      </h1>
    </header>
  );
}

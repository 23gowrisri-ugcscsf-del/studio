import { FdCalculator } from "@/components/fd-calculator";

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <nav className="text-sm text-muted-foreground flex items-center gap-6">
          <a href="#" className="hover:text-foreground">
            Fixed Deposit
          </a>
          <a
            href="#"
            className="text-foreground font-semibold border-b-2 border-primary pb-1"
          >
            FD Calculator
          </a>
          <a href="#" className="hover:text-foreground">
            Explore
          </a>
        </nav>
      </header>
      <h1 className="text-4xl font-bold font-headline tracking-tight text-foreground mb-8">
        FD Calculator
      </h1>
      <FdCalculator />
    </main>
  );
}

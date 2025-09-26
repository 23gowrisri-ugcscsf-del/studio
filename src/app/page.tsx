import { FdCalculator } from "@/components/fd-calculator";

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold font-headline tracking-tight text-foreground mb-8 text-center">
        FD Calculator
      </h1>
      <FdCalculator />
    </main>
  );
}

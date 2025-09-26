import { Calculator } from "@/components/calculator";
import { Landmark } from "lucide-react";

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="text-center mb-8">
        <div className="inline-flex items-center justify-center bg-primary text-primary-foreground rounded-full w-16 h-16 mb-4">
          <Landmark className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold font-headline tracking-tight text-foreground">
          Easy FD Calculator
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Calculate your Fixed Deposit returns and get AI-powered financial advice.
        </p>
      </header>
      <Calculator />
    </main>
  );
}

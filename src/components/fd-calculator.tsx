
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { PieChart, Pie, Cell } from "recharts";

const chartConfig = {
  principal: {
    label: "Principal",
    color: "hsl(var(--chart-1))",
  },
  interest: {
    label: "Interest",
    color: "hsl(var(--chart-2))",
  },
};

export function FdCalculator() {
  const [amount, setAmount] = useState(100000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [period, setPeriod] = useState(5);
  const [currency, setCurrency] = useState("INR");
  const [payout, setPayout] =
    useState<"on_maturity" | "monthly" | "quarterly">("on_maturity");

  const [maturityAmount, setMaturityAmount] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  useEffect(() => {
    const principal = amount;
    const rate = interestRate / 100;
    const years = period;

    let n = 1; // Compounding frequency
    if (payout === "quarterly") {
      n = 4;
    } else if (payout === "monthly") {
      n = 12;
    }
    // 'on_maturity' is typically compounded quarterly or annually. Let's assume annually for simplicity if not quarterly/monthly.
    if (payout === 'on_maturity') {
        n = 4; // Assuming quarterly compounding for 'on maturity' for a standard calculation
    }


    const calculatedMaturityAmount = principal * Math.pow(1 + rate / n, n * years);
    const calculatedTotalInterest = calculatedMaturityAmount - principal;

    setMaturityAmount(calculatedMaturityAmount);
    setTotalInterest(calculatedTotalInterest);
  }, [amount, interestRate, period, payout]);

  const chartData = [
    { name: "Principal", value: amount, fill: "hsl(var(--chart-1))" },
    {
      name: "Interest",
      value: totalInterest > 0 ? totalInterest : 1,
      fill: "hsl(var(--chart-2))",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="amount">Investment Amount</Label>
            <div className="flex items-center gap-2">
               <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="w-24">
                  <SelectValue placeholder="Currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INR">₹ (INR)</SelectItem>
                  <SelectItem value="USD">$ (USD)</SelectItem>
                </SelectContent>
              </Select>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                placeholder="e.g., 100000"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="interestRate">Annual Interest Rate (%)</Label>
            <Input
              id="interestRate"
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              placeholder="e.g., 6.5"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="period">Period (in years)</Label>
          <Input
            id="period"
            type="number"
            value={period}
            onChange={(e) => setPeriod(Number(e.target.value))}
            placeholder="e.g., 5"
          />
        </div>

        <div>
          <Label>Interest Payout</Label>
           <Tabs
            defaultValue="on_maturity"
            onValueChange={(value) => setPayout(value as "on_maturity" | "monthly" | "quarterly")}
            className="mt-2"
          >
            <TabsList>
              <TabsTrigger value="on_maturity">On Maturity</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Maturity Amount Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square h-[250px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent 
                    hideLabel
                    formatter={(value, name) => [formatCurrency(value as number), name]}
                  />}
                />
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  strokeWidth={5}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
      <Card className="bg-primary text-primary-foreground sticky top-8">
         <CardHeader>
          <CardTitle className="text-primary-foreground">Results</CardTitle>
          <CardDescription className="text-primary-foreground/80">
            Your estimated returns.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-primary-foreground/80">Principal Amount</span>
            <span className="font-semibold text-lg">{formatCurrency(amount)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-primary-foreground/80">Total Interest</span>
            <span className="font-semibold text-lg">{formatCurrency(totalInterest)}</span>
          </div>
          <div className="flex justify-between items-center text-xl">
            <span className="text-primary-foreground/80 font-semibold">Maturity Amount</span>
            <span className="font-bold">{formatCurrency(maturityAmount)}</span>
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <Button
            variant="secondary"
            className="w-full bg-white text-primary hover:bg-white/90"
          >
            GET STARTED NOW
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

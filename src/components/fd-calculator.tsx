"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Edit2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    currencyDisplay: "symbol",
  }).format(amount);
};

const chartData = [
  { name: "Principal", value: 1000000, fill: "hsl(var(--chart-1))" },
  { name: "Interest", value: 140086, fill: "hsl(var(--chart-2))" },
];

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
  const [amount, setAmount] = useState(1000000);

  const interestRate = 6.6;
  const effectiveYield = 6.99;
  const maturityAmount = 1140086;
  const totalInterest = 140086;
  const duration = "2Y 0M 1D";
  const maturityDate = new Date("2027-09-27");

  chartData[0].value = amount;
  chartData[1].value =
    maturityAmount - amount > 0 ? maturityAmount - amount : totalInterest;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <div>
          <label
            htmlFor="amount"
            className="text-sm font-medium text-foreground"
          >
            Amount to be saved
          </label>
          <div className="flex items-center gap-4 mt-2">
            <Slider
              id="amount"
              min={10000}
              max={5000000}
              step={10000}
              value={[amount]}
              onValueChange={(value) => setAmount(value[0])}
            />
            <div className="w-32 text-right border rounded-md px-3 py-1.5 text-sm">
              {formatCurrency(amount)}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-1 text-right w-32 ml-auto">
            {new Intl.NumberFormat("en-IN", {
              notation: "compact",
              compactDisplay: "long",
            })
              .format(amount)
              .replace("lakh", "Lakh")}
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground">
            Interest Payout
          </label>
          <Tabs defaultValue="on_maturity" className="mt-2">
            <TabsList>
              <TabsTrigger value="on_maturity">On Maturity</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div>
          <h3 className="text-sm font-medium text-foreground">
            Find the best interest rates and duration
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <Card className="hover:border-primary/50 cursor-pointer">
              <CardContent className="p-4">
                <p className="text-xl font-semibold">6.40%</p>
                <p className="text-xs text-muted-foreground">
                  For Tenure of 18M to 2Y
                </p>
              </CardContent>
            </Card>
            <Card className="border-primary ring-1 ring-primary relative">
              <Badge className="absolute -top-2 right-4 bg-green-500 text-white">
                HIGHEST
              </Badge>
              <CardContent className="p-4">
                <p className="text-xl font-semibold">6.60%</p>
                <p className="text-xs text-muted-foreground">
                  For Tenure of 2Y 1D to 10Y
                </p>
              </CardContent>
            </Card>
            <Card className="hover:border-primary/50 cursor-pointer">
              <CardContent className="p-4">
                <p className="text-xl font-semibold">6.60%</p>
                <p className="text-xs text-muted-foreground">
                  For Tenure of Tax Saver FD(5Y)
                </p>
              </CardContent>
            </Card>
          </div>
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
                  content={<ChartTooltipContent hideLabel />}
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
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-6 space-y-4">
          <div className="flex justify-between items-baseline">
            <p className="text-sm">Interest Rate:</p>
            <p className="text-2xl font-bold">
              {interestRate.toFixed(2)}%{" "}
              <span className="text-sm font-normal">Per Annum</span>
            </p>
          </div>
          <div className="flex justify-between items-baseline">
            <p className="text-sm">Effective Yield:</p>
            <p className="text-lg font-semibold">
              {effectiveYield.toFixed(2)}%{" "}
              <span className="text-sm font-normal">Per Annum</span>
            </p>
          </div>
          <div className="flex justify-between items-baseline">
            <p className="text-sm">Maturity Amount:</p>
            <p className="text-lg font-semibold">
              {formatCurrency(maturityAmount)}
            </p>
          </div>
          <div className="flex justify-between items-baseline">
            <p className="text-sm">Total Interest:</p>
            <p className="text-lg font-semibold">
              {formatCurrency(totalInterest)}
            </p>
          </div>
          <div className="flex justify-between items-baseline">
            <p className="text-sm">Duration:</p>
            <p className="text-lg font-semibold flex items-center gap-2">
              {duration}
              <Edit2 className="w-4 h-4 cursor-pointer" />
            </p>
          </div>
          <div className="flex justify-between items-baseline">
            <p className="text-sm">Maturity Date:</p>
            <p className="text-lg font-semibold flex items-center gap-2">
              {format(maturityDate, "dd MMM yyyy")}
              <CalendarIcon className="w-4 h-4 cursor-pointer" />
            </p>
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

"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CalculatorIcon, RefreshCw, Sparkles, TrendingUp } from "lucide-react";
import { Pie, PieChart, Cell } from "recharts";


import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

import { getAiProjections } from "@/app/actions";
import type { ProjectFutureRatesOutput } from "@/ai/flows/project-future-rates";

const formSchema = z.object({
  principal: z.coerce
    .number({ invalid_type_error: "Please enter a valid amount." })
    .min(100, "Investment amount must be at least 100."),
  rate: z.coerce
    .number({ invalid_type_error: "Please enter a valid rate." })
    .min(0.1, "Interest rate must be greater than 0.")
    .max(25, "Interest rate seems too high."),
  period: z.coerce
    .number({ invalid_type_error: "Please enter a valid period." })
    .int()
    .min(1, "Period must be at least 1 month."),
  compounding: z.enum(["quarterly", "annually"], {
    required_error: "You need to select a compounding frequency.",
  }),
});

type CalculationResult = {
  maturityAmount: number;
  totalInterest: number;
};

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

export function Calculator() {
  const { toast } = useToast();
  const [calculationResult, setCalculationResult] =
    useState<CalculationResult | null>(null);
  const [aiResult, setAiResult] = useState<ProjectFutureRatesOutput | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      principal: 100000,
      rate: 6.5,
      period: 12,
      compounding: "quarterly",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setCalculationResult(null);
    setAiResult(null);

    // Perform calculation
    const P = values.principal;
    const r = values.rate / 100;
    const t = values.period / 12;
    const n = values.compounding === "quarterly" ? 4 : 1;

    const maturityAmount = P * Math.pow(1 + r / n, n * t);
    const totalInterest = maturityAmount - P;

    setCalculationResult({ maturityAmount, totalInterest });

    // Get AI projections
    const { data, error } = await getAiProjections({
      fdAmount: values.principal,
      interestRate: values.rate,
      period: values.period,
      compoundingFrequency: values.compounding,
    });

    if (error) {
      toast({
        variant: "destructive",
        title: "AI Projection Failed",
        description: error,
      });
    }
    if (data) {
      setAiResult(data);
    }

    setIsSubmitting(false);
  }

  function handleReset() {
    form.reset();
    setCalculationResult(null);
    setAiResult(null);
  }
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      currencyDisplay: "symbol",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const chartData = calculationResult
  ? [
      { name: "Principal", value: form.getValues("principal"), fill: chartConfig.principal.color },
      { name: "Interest", value: calculationResult.totalInterest, fill: chartConfig.interest.color },
    ]
  : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-6xl mx-auto">
      <Card className="sticky top-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalculatorIcon className="w-6 h-6" />
            Investment Details
          </CardTitle>
          <CardDescription>
            Enter your fixed deposit details to calculate returns.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="principal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Investment Amount (INR)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 100000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                  control={form.control}
                  name="rate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Interest Rate (% p.a.)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" placeholder="e.g., 6.5" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="period"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Period (in months)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="compounding"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Compounding Frequency</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col sm:flex-row gap-4"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="quarterly" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Quarterly
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="annually" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Annually
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button type="button" variant="outline" onClick={handleReset}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Calculating...' : 'Calculate'}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="space-y-8">
        {(isSubmitting || calculationResult) && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6" />
                Calculation Results
              </CardTitle>
              <CardDescription>
                Here is the estimated return on your investment.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isSubmitting && !calculationResult ? (
                <>
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-8 w-1/2" />
                  <Skeleton className="h-8 w-2/3" />
                </>
              ) : calculationResult && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Invested Amount</p>
                      <p className="text-2xl font-semibold">{formatCurrency(form.getValues("principal"))}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Interest Earned</p>
                      <p className="text-2xl font-semibold text-green-600">{formatCurrency(calculationResult.totalInterest)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Maturity Amount</p>
                      <p className="text-3xl font-bold text-primary">{formatCurrency(calculationResult.maturityAmount)}</p>
                    </div>
                  </div>
                  <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
                    <PieChart>
                      <ChartTooltip
                        content={<ChartTooltipContent nameKey="name" formatter={(value) => formatCurrency(value)} />}
                      />
                      <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={50} labelLine={false} label={({
                          cx,
                          cy,
                          midAngle,
                          innerRadius,
                          outerRadius,
                          percent,
                        }) => {
                          const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                          const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                          const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                          return (
                            <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                              {`${(percent * 100).toFixed(0)}%`}
                            </text>
                          );
                        }}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <ChartLegend
                        content={<ChartLegendContent />}
                        layout="vertical"
                        verticalAlign="middle"
                        align="right"
                      />
                    </PieChart>
                  </ChartContainer>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {(isSubmitting || aiResult) && (
           <Card className="animate-fade-in style-normal animation-delay-200">
             <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" />
                AI Financial Advisor
              </CardTitle>
              <CardDescription>
                Projections and suggestions powered by generative AI.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               {isSubmitting && !aiResult ? (
                <div className="space-y-4">
                  <h4 className="font-semibold">Projected Rates</h4>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <h4 className="font-semibold pt-2">Suggested Terms</h4>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
              ) : aiResult && (
                <div className="space-y-4 text-sm text-foreground/90">
                  <div>
                    <h4 className="font-semibold mb-1">Projected Rates</h4>
                    <p className="whitespace-pre-wrap">{aiResult.projectedRates}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Suggested Terms</h4>
                    <p className="whitespace-pre-wrap">{aiResult.suggestedTerms}</p>
                  </div>
                </div>
              )}
            </CardContent>
           </Card>
        )}

        {!isSubmitting && !calculationResult && (
          <Card className="text-center flex flex-col items-center justify-center p-8 border-dashed">
            <CardHeader>
              <CardTitle>Your Results Await</CardTitle>
              <CardDescription>
                Fill out the form to see your potential earnings and AI insights.
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </div>
  );
}

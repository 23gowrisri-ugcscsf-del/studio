"use server";

import {
  projectFutureRates,
  type ProjectFutureRatesInput,
  type ProjectFutureRatesOutput,
} from "@/ai/flows/project-future-rates";
import { z } from "zod";

const actionSchema = z.object({
  fdAmount: z.number(),
  interestRate: z.number(),
  period: z.number(),
  compoundingFrequency: z.enum(["quarterly", "annually"]),
});

export async function getAiProjections(
  input: ProjectFutureRatesInput
): Promise<{ data?: ProjectFutureRatesOutput; error?: string }> {
  const parsedInput = actionSchema.safeParse(input);

  if (!parsedInput.success) {
    return { error: "Invalid input." };
  }

  try {
    const output = await projectFutureRates(parsedInput.data);
    return { data: output };
  } catch (error) {
    console.error("Error getting AI projections:", error);
    return { error: "An unexpected error occurred. Please try again." };
  }
}

'use server';

/**
 * @fileOverview Projects future fixed deposit rates and suggests better terms using generative AI.
 *
 * - projectFutureRates - A function that projects future rates and suggests better terms.
 * - ProjectFutureRatesInput - The input type for the projectFutureRates function.
 * - ProjectFutureRatesOutput - The return type for the projectFutureRates function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectFutureRatesInputSchema = z.object({
  fdAmount: z.number().describe('The amount invested in the fixed deposit.'),
  interestRate: z.number().describe('The current interest rate of the fixed deposit.'),
  period: z.number().describe('The period of the fixed deposit in months.'),
  compoundingFrequency: z
    .enum(['quarterly', 'annually'])
    .describe('The compounding frequency of the fixed deposit.'),
});

export type ProjectFutureRatesInput = z.infer<typeof ProjectFutureRatesInputSchema>;

const ProjectFutureRatesOutputSchema = z.object({
  projectedRates: z
    .string()
    .describe('A projection of future interest rates based on the input parameters.'),
  suggestedTerms: z
    .string()
    .describe('Suggestions for better fixed deposit terms based on the projection.'),
});

export type ProjectFutureRatesOutput = z.infer<typeof ProjectFutureRatesOutputSchema>;

export async function projectFutureRates(
  input: ProjectFutureRatesInput
): Promise<ProjectFutureRatesOutput> {
  return projectFutureRatesFlow(input);
}

const projectFutureRatesPrompt = ai.definePrompt({
  name: 'projectFutureRatesPrompt',
  input: {schema: ProjectFutureRatesInputSchema},
  output: {schema: ProjectFutureRatesOutputSchema},
  prompt: `You are an expert financial advisor specializing in fixed deposit investments.

  Based on the user's input, project future interest rates and suggest better terms for their fixed deposit.

  FD Amount: {{{fdAmount}}}
  Interest Rate: {{{interestRate}}}
  Period: {{{period}}} months
  Compounding Frequency: {{{compoundingFrequency}}}

  Consider current market conditions, economic trends, and historical data to provide accurate projections and valuable suggestions.
  Focus on providing likely projections.
  Projected Rates:
  Suggested Terms: `,
});

const projectFutureRatesFlow = ai.defineFlow(
  {
    name: 'projectFutureRatesFlow',
    inputSchema: ProjectFutureRatesInputSchema,
    outputSchema: ProjectFutureRatesOutputSchema,
  },
  async input => {
    const {output} = await projectFutureRatesPrompt(input);
    return output!;
  }
);

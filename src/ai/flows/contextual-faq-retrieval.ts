'use server';

/**
 * @fileOverview A contextual FAQ retrieval AI agent.
 *
 * - getContextualFaqs - A function that retrieves FAQs relevant to the current page.
 * - GetContextualFaqsInput - The input type for the getContextualFaqs function.
 * - GetContextualFaqsOutput - The return type for the getContextualFaqs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetContextualFaqsInputSchema = z.object({
  pageTopic: z
    .string()
    .describe('The topic of the current page, e.g., services, booking, rewards.'),
});
export type GetContextualFaqsInput = z.infer<typeof GetContextualFaqsInputSchema>;

const GetContextualFaqsOutputSchema = z.object({
  relevantFaqs: z
    .array(z.string())
    .describe('The FAQs relevant to the current page topic.'),
});
export type GetContextualFaqsOutput = z.infer<typeof GetContextualFaqsOutputSchema>;

export async function getContextualFaqs(input: GetContextualFaqsInput): Promise<GetContextualFaqsOutput> {
  return contextualFaqsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualFaqsPrompt',
  input: {schema: GetContextualFaqsInputSchema},
  output: {schema: GetContextualFaqsOutputSchema},
  prompt: `You are a helpful assistant designed to retrieve FAQs relevant to a specific page topic.

  Given the page topic: {{{pageTopic}}}

  Return a list of relevant FAQs.  These FAQs should be very specific to the topic.  Don't return FAQs that are general in nature.
  Ensure that all the FAQs are related to the current page topic.
  Do not include any introductory or concluding remarks, only the list of FAQs.
  Each FAQ should be in a separate line.
  `,
});

const contextualFaqsFlow = ai.defineFlow(
  {
    name: 'contextualFaqsFlow',
    inputSchema: GetContextualFaqsInputSchema,
    outputSchema: GetContextualFaqsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

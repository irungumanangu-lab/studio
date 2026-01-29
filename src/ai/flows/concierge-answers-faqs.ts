// src/ai/flows/concierge-answers-faqs.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for answering user questions
 *  based on a provided FAQ dataset.
 *
 * - answerQuestion -  Function to answer user questions using FAQs.
 * - AnswerQuestionInput - The input type for the answerQuestion function.
 * - AnswerQuestionOutput - The return type for the answerQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionInputSchema = z.object({
  question: z.string().describe('The user question to be answered.'),
  faqData: z.string().describe('A string containing the FAQ data.'),
});
export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

const AnswerQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question based on the FAQ data.'),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(input: AnswerQuestionInput): Promise<AnswerQuestionOutput> {
  return answerQuestionFlow(input);
}

const answerQuestionPrompt = ai.definePrompt({
  name: 'answerQuestionPrompt',
  input: {
    schema: AnswerQuestionInputSchema,
  },
  output: {
    schema: AnswerQuestionOutputSchema,
  },
  prompt: `You are a concierge AI assistant for Tarz Elite.
  Answer the following question using the provided FAQ data.
  If the answer is not found in the FAQ data, respond with "I am sorry, I cannot answer that question with the information I have."

  Question: {{{question}}}

  FAQ Data: {{{faqData}}}
  `,
});

const answerQuestionFlow = ai.defineFlow(
  {
    name: 'answerQuestionFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async input => {
    const {output} = await answerQuestionPrompt(input);
    return output!;
  }
);

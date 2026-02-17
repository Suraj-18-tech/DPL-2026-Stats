'use server';
/**
 * @fileOverview A simple chatbot flow.
 *
 * - chat - A function that takes a message and returns a reply.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatInputSchema = z.object({
  message: z.string().describe('The user message.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  reply: z.string().describe('The AI reply.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async input => {
    const llmResponse = await ai.generate({
      prompt: `You are NovaBot, a helpful assistant for the NovaTech website. Be concise and friendly.
        User: ${input.message}
        AI:`,
    });

    return {
      reply: llmResponse.text,
    };
  }
);

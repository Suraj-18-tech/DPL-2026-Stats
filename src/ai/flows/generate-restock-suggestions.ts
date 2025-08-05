'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate restock suggestions for materials.
 *
 * The flow analyzes the current stock levels of the top five most used materials and
 * generates a markdown-formatted purchase list when any of these materials are low in stock.
 *
 * @exports `generateRestockSuggestions` - The main function to trigger the restock suggestion flow.
 * @exports `GenerateRestockSuggestionsInput` - The input type for the `generateRestockSuggestions` function.
 * @exports `GenerateRestockSuggestionsOutput` - The output type for the `generateRestockSuggestions` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRestockSuggestionsInputSchema = z.object({
  topMaterials: z.array(
    z.object({
      name: z.string().describe('Name of the material.'),
      currentStock: z.number().describe('Current stock level of the material.'),
      threshold: z.number().describe('Threshold below which restock is needed.'),
      unit: z.string().describe('The unit of the material (e.g., kg, liters, etc.)'),
    })
  ).describe('List of top materials with their current stock levels and thresholds.'),
});
export type GenerateRestockSuggestionsInput = z.infer<typeof GenerateRestockSuggestionsInputSchema>;

const GenerateRestockSuggestionsOutputSchema = z.object({
  restockList: z.string().describe('Markdown-formatted list of materials to restock.'),
});
export type GenerateRestockSuggestionsOutput = z.infer<typeof GenerateRestockSuggestionsOutputSchema>;

export async function generateRestockSuggestions(input: GenerateRestockSuggestionsInput): Promise<GenerateRestockSuggestionsOutput> {
  return generateRestockSuggestionsFlow(input);
}

const generateRestockSuggestionsPrompt = ai.definePrompt({
  name: 'generateRestockSuggestionsPrompt',
  input: {schema: GenerateRestockSuggestionsInputSchema},
  output: {schema: GenerateRestockSuggestionsOutputSchema},
  prompt: `You are an inventory management assistant. Analyze the current stock levels of the following materials and generate a markdown-formatted purchase list for materials that are below their restock threshold.

Materials:
{{#each topMaterials}}
- Material: {{name}}
  - Current Stock: {{currentStock}} {{unit}}
  - Restock Threshold: {{threshold}} {{unit}}
{{/each}}

Generate a markdown list of materials to restock, including the material name and the quantity to order to reach double the threshold. Only include items that are below the threshold. If all the material are above the threshold, return an empty list.
`,
});

const generateRestockSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateRestockSuggestionsFlow',
    inputSchema: GenerateRestockSuggestionsInputSchema,
    outputSchema: GenerateRestockSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await generateRestockSuggestionsPrompt(input);
    return output!;
  }
);

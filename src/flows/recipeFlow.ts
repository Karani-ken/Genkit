import {RecipeInputSchema, RecipeSchema} from "../schemas/RecipeSchemas.js"
import {ai} from "../config/aiConfig.js"
//DEFINE RECIPE GENERATOR FLOW
export const recipeGeneratorFlow = ai.defineFlow(
    {
        name: 'recipeGeneratorFlow',
        inputSchema: RecipeInputSchema,
        outputSchema: RecipeSchema,
    },
    async (input) => {

        //create a prompt based on the input
        const prompt = `Create a recipe with the following requirements:
        Main ingredinets: ${input.ingredient}
        Dietary restrictions: ${input.dietaryRestrictions || 'none'}`;

        //Generate structured recipe data using the same schema
        const { output } = await ai.generate({
            prompt,
            output: { schema: RecipeSchema }
        })

        if(!output) throw new Error('Failed to generate recipe');

        return output;
    }
)
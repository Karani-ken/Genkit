import { genkit, z } from "genkit";
//Define Input schema
export const RecipeInputSchema = z.object({
    ingredient: z.string().describe("Main ingredient or cuisine type"),
    dietaryRestrictions: z.string().optional().describe('Any dietary restrictions'),
});

//DEFINE OUTPUT SCHEMA
export const RecipeSchema = z.object({
    title: z.string(),
    desciption: z.string(),
    prepTime: z.string(),
    cookTime: z.string(),
    servings: z.number(),
    ingredients: z.array(z.string()),
    instructions: z.array(z.string()),
    tips: z.array(z.string()).optional()
})


import { googleAI } from "@genkit-ai/google-genai";
import { genkit, z } from "genkit";
//INITIALIZE GENKIT WITH THE GOOGLE AI PLUGIN
export const ai = genkit({
    plugins: [googleAI()],
    model: googleAI.model('gemini-2.5-flash', {
        temperature: 0.8,
    }),
});

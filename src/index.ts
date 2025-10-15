import { recipeGeneratorFlow } from "./flows/recipeFlow.js";
async function main(){
    const recipe = await recipeGeneratorFlow({
        ingredient: 'Potatoes, Chicken ',
        dietaryRestrictions: ''
    })

    //console.log(recipe)  
}

main().catch(console.error);
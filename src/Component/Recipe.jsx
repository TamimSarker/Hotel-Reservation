import { use, useEffect, useState } from "react";
import RecipeDetail from "./RecipeDetail";
import RecipeList from "./RecipeList";


export default function Recipe() {
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        document.title = "Recipe Page";
        fetch("https://dummyjson.com/recipes")
        .then((recipe) => recipe.json())
        .then((data) => {
            console.log(data);
            setRecipes(data.recipes);
        });
    }, []);


    const list = [...recipes].map((item) => {
        return (
            
            <RecipeList recipe={item} key={item.id} />
            
        );
    })
  return (

    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-2 lg:mx-15">
        {list}
    </div>
  );
}

// recipes.map((recipe) =>{
//         <div className="flex mr-2 gap-x-1 md:grid md:bg-gray-100 "  key={recipe.id }>
//             <div className="w-1/3 rounded-lg lg:w-full h-full lg:flex justify-center items-center p-1 md:w-full lg:w-full">
//                 <img className="h-40 w-40 rounded-lg lg:h-full w-full" src={recipe.image} alt="" />
//             </div>
//             <div className="w-2/3 bg-gray-100 p-2 rounded-lg md:w-full lg:w-full">
//                 <h1 className="font-bold">{recipe.name}</h1>
//                 <p>{recipe.description}</p>
//                 <p>Origin: {recipe.cuisine}</p>
//                 <p>Difficulty: {recipe.difficulty}</p>
//                 <p>Ingredients: {recipe.tags.join(", ")}</p>
                
//             </div>
//         </div>
//         })
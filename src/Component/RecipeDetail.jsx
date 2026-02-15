
import { useParams } from "react-router-dom";

export default function RecipeDetail() {
    const {usr} = history.state;
    const {id, image, cuisine, mealType, difficulty, name, ingredients, instructions} = usr.recipe;
    console.log(usr);

    return (
        <>
            <div className="flex gap-2">
                <div className="w-1/3">
                    <img src={image} alt="" />
                </div>
                
                <div className="w-2/3 ml-10">
                    <h1><span className="font-bold">Name :  </span><span>{name}</span></h1>
                    <p></p>
                    <p><span className="font-bold">Dificulty :  </span><span>{difficulty}</span></p>
                    <p><span className="font-bold">Meal Type :  </span><span>{mealType}</span></p>
                    <h1 className="font-bold">Ingredients</h1>
                    <p>{ingredients.join(', ')}</p>
                    <h1 className="font-bold">Instructions</h1>
                    <p className="ml-8">{instructions.map((it, index)=>{
                        return <li key={index}>{it}</li>
                    })}</p>
                </div>
            </div>
        </>
    )
}
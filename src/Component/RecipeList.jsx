import { Link } from "react-router-dom"
import { AiOutlineClockCircle } from "react-icons/ai";


export default function RecipeList({recipe}) {
    return (
        <Link to={`/recipe/${recipe.id}`} state={{recipe: recipe}}>
            <div className="flex shadow-2xl/80 rounded-md shadow-black md:grid md:bg-gray-100 lg:w-15/16 lg:h-85 lg:m-5"  key={recipe.id }>
                
                <div className="w-1/3 rounded-lg lg:w-full lg:h-50 lg:flex justify-center items-center  md:w-full lg:w-full">
                    <img className="h-40 w-40 rounded-lg lg:h-full w-full" src={recipe.image} alt="" />
                </div>

                <div className="w-2/3 bg-gray-100 p-2 rounded-lg md:w-full lg:w-full">
                    <h1 className="font-bold text-lg">{recipe.name}</h1>
                    <p>{recipe.description}</p>
                    {/* <p>Origin: {recipe.cuisine}</p> */}
                    <div className="flex justify-between mt-10 ">
                        <p className="bg-green-400 w-18 h-8 flex justify-center items-center rounded-sm shadow-lg/20 shadow-black ">{recipe.difficulty}</p>
                        <p className="bg-yellow-400 flex justify-center items-center rounded-sm py-1 px-2">{<AiOutlineClockCircle/>}{recipe.prepTimeMinutes
                            } mins</p>
                    </div>
                
             </div>
        </div>
        </Link>
    )
}
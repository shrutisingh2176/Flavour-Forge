

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "./Header";
import { API_KEY } from "../utils/constants";
import CookingTimer from "./CookingTimer";
import { calculateIngredientAmount } from "../utils/ingredientHelper";

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState<any>(null);
  const [servings, setServings] = useState(1);

  useEffect(() => {
    fetchRecipe();
  }, [id]);

  useEffect(() => {
    if (recipe) {
      setServings(recipe.servings);
    }
  }, [recipe]);

  const fetchRecipe = async () => {
    try {
      const res = await fetch(
        `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
      );

      const data = await res.json();
      setRecipe(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!recipe) {
    return (
      <div>
        <Header />
        <h1 className="text-center text-3xl mt-20 font-bold text-green-700">
          Loading Recipe...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-lime-50 to-emerald-100 bg-fixed">
      <Header />

      
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="
            w-14 h-14
            flex items-center justify-center
            rounded-full
            bg-white
            text-green-700
            text-3xl
            shadow-lg
            border border-green-200
            hover:bg-green-700
            hover:text-white
            hover:scale-110
            hover:shadow-2xl
            transition-all
            duration-300
          "
        >
          ←
        </button>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

         
          <div className="grid md:grid-cols-2 gap-10 p-10">

            
            <div className="flex flex-col gap-6">

              <img
                src={recipe.image}
                alt={recipe.title}
                className="
                  w-full
                  rounded-3xl
                  shadow-xl
                  object-cover
                  hover:scale-[1.02]
                  transition-all
                  duration-500
                "
              />

              <CookingTimer
                minutes={recipe.readyInMinutes}
              />

            </div>

            
            <div
              className="
                bg-green-50
                rounded-3xl
                border
                border-green-100
                p-8
                shadow-lg
              "
            >
              <h1 className="text-5xl font-extrabold text-green-800 mb-6">
                {recipe.title}
              </h1>

              {recipe.summary && (
                <div
                  className="text-gray-700 leading-relaxed mb-8"
                  dangerouslySetInnerHTML={{
                    __html: recipe.summary,
                  }}
                />
              )}

              <div className="flex flex-wrap gap-3">

                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-xl font-semibold">
                  ⏱️ {recipe.readyInMinutes} min
                </span>

                <span className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-xl font-semibold">
                  🍽️ {recipe.servings} Servings
                </span>

                {recipe.healthScore && (
                  <span className="bg-lime-100 text-lime-800 px-4 py-2 rounded-xl font-semibold">
                    💚 {recipe.healthScore} Health Score
                  </span>
                )}

              </div>
            </div>

          </div>

         
          <div className="px-10 pb-10 flex justify-center">

            <div
              className="
                bg-white
                rounded-3xl
                shadow-lg
                border
                border-green-100
                p-8
                w-full
                max-w-5xl
              "
            >

              <div className="flex justify-between items-center mb-8">

                <h2 className="text-4xl font-bold text-green-700">
                  🥗 Ingredients
                </h2>

                <div className="flex items-center gap-3">

                  <button
                    onClick={() =>
                      setServings((prev) =>
                        Math.max(1, prev - 1)
                      )
                    }
                    className="
                      w-10
                      h-10
                      rounded-full
                      bg-red-500
                      text-white
                      font-bold
                      hover:bg-red-600
                    "
                  >
                    −
                  </button>

                  <div className="bg-green-100 px-5 py-2 rounded-xl font-semibold text-green-800">
                    👥 {servings}
                  </div>

                  <button
                    onClick={() =>
                      setServings((prev) =>
                        prev + 1
                      )
                    }
                    className="
                      w-10
                      h-10
                      rounded-full
                      bg-green-600
                      text-white
                      font-bold
                      hover:bg-green-700
                    "
                  >
                    +
                  </button>

                </div>

              </div>

              <div className="grid md:grid-cols-2 gap-4">

                {recipe.extendedIngredients?.map(
                  (item: any) => (
                    <div
                      key={item.id}
                      className="
                        bg-green-50
                        p-4
                        rounded-xl
                        border
                        border-green-100
                        hover:shadow-md
                        transition
                      "
                    >
                      ✅ {item.name} —{" "}
                      {calculateIngredientAmount(
                        item.amount,
                        servings,
                        recipe.servings
                      )}{" "}
                      {item.unit}
                    </div>
                  )
                )}

              </div>

            </div>

          </div>

         
          <div className="px-10 pb-10">

            <h2 className="text-4xl font-bold text-green-700 mb-8">
              👨‍🍳 Cooking Instructions
            </h2>

            {recipe.analyzedInstructions?.[0]?.steps?.length > 0 ? (

              <div className="space-y-5">

                {recipe.analyzedInstructions[0].steps.map(
                  (step: any) => (
                    <div
                      key={step.number}
                      className="
                        bg-white
                        rounded-2xl
                        shadow-md
                        border
                        border-green-100
                        p-6
                        flex
                        gap-5
                        hover:shadow-xl
                        transition
                      "
                    >

                      <div
                        className=" w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center font-bold shrink-0" >
                        {step.number}
                      </div>

                      <p className="text-gray-700 leading-relaxed">
                        {step.step}
                      </p>

                    </div>
                  )
                )}

              </div>

            ) : (

              <div className="bg-white rounded-2xl shadow p-6">
                <p className="text-gray-500">
                  No instructions available.
                </p>
              </div>

            )}

          </div>

        </div>

      </div>
    </div>
  );
};

export default RecipeDetails;
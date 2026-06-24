

import { API_KEY } from "../utils/constants";
import Header from "./Header";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { addRecipes } from "../utils/recipeSlice";
import type { RootState } from "../utils/appStore";

const Discover = () => {
  const [filteredMeals, setFilteredMeals] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const recipes = useSelector(
    (store: RootState) => store.recipes
  );

  useEffect(() => {
    if (recipes.length > 0) {
      setFilteredMeals(recipes);
    } else {
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch(
        `https://api.spoonacular.com/recipes/random?number=8&apiKey=${API_KEY}`
      );

      const json = await res.json();

      const data = json.recipes || [];

      setFilteredMeals(data);

      dispatch(addRecipes(data));
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  };

  const searchRecipes = async () => {
    try {
      const res = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?query=${searchText}&number=8&apiKey=${API_KEY}`
      );

      const json = await res.json();

      const results = json.results || [];

      setFilteredMeals(results);

      dispatch(addRecipes(results));
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-green-50 via-lime-50 to-emerald-100 text-white">
      <Header />

      

      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-5xl font-bold text-center mb-10 bg-linear-to-r from-green-700 to-emerald-500 bg-clip-text text-transparent">
          Discover Recipes
        </h1>

        <div className="flex justify-center mb-10">
          <input
            type="text"
            className="
              w-96
              px-5
              py-3
              rounded-full
              border-2
              border-green-300
              shadow-md
              focus:outline-none
              focus:ring-4
              focus:ring-green-300
              bg-white
              text-black
            "
            placeholder="Search delicious recipes..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button
            className="
              ml-4
              px-6
              py-3
              rounded-full
              bg-linear-to-r
              from-green-700
              to-emerald-500
              text-white
              font-semibold
              shadow-lg
              hover:scale-105
              transition
            "
            onClick={searchRecipes}
          >
            Search
          </button>
        </div>

        {filteredMeals.length === 0 ? (
          <p className="text-center text-black text-lg">
            Loading recipes...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredMeals.map((meal) => (
              <div
                key={meal.id}
                onClick={() => navigate(`/recipe/${meal.id}`)}
                className="
                  group
                  relative
                  rounded-xl
                  overflow-hidden
                  shadow-md
                  hover:shadow-xl
                  transition
                  cursor-pointer
                "
              >
                <img
                  src={meal.image}
                  alt={meal.title}
                  className="h-56 w-full object-cover"
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-black/70
                    opacity-0
                    group-hover:opacity-100
                    transition
                    flex
                    items-center
                    justify-center
                  "
                >
                  <h3 className="text-white text-lg font-bold text-center px-2">
                    {meal.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Discover;
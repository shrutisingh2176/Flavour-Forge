import { useState } from "react";
import Header from "./Header";
import { model } from "../utils/gemini";
import ShinyButton from "../utils/shinybutton";

const Create = () => {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  const generateRecipe = async () => {
    if (!ingredients.trim()) {
      alert("Please enter some ingredients");
      return;
    }

    try {
      setLoading(true);

      const result = await model.generateContent(`
Create a delicious recipe using:

${ingredients}

IMPORTANT:

Return ONLY valid HTML.

Structure exactly like this:

<h1>Recipe Name</h1>

<p>Short description of the dish</p>

<h2>⏱ Preparation Time</h2>
<p>Preparation time here</p>

<h2>🍽 Servings</h2>
<p>Number of servings</p>

<h2>🥗 Ingredients</h2>
<ul>
<li>Ingredient 1</li>
<li>Ingredient 2</li>
</ul>

<h2>👨‍🍳 Instructions</h2>
<ol>
<li>Step 1</li>
<li>Step 2</li>
</ol>

Rules:
- Do NOT use Markdown
- Do NOT use **
- Do NOT use *
- Do NOT use backticks
- Do NOT use code blocks
- Do NOT add css
- Do NOT add explanations outside HTML
- Use emoji in headings
- Keep instructions easy to follow
- Make the recipe visually appealing

`);

      setRecipe(result.response.text());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50">
      <Header />

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-green-800 mb-3">
            🍳 AI Recipe Generator
          </h1>

          <p className="text-gray-600 text-lg">
            Enter ingredients and let AI create something delicious
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-3xl shadow-lg p-8 border border-green-100">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">
            What ingredients do you have?
          </h2>

          <textarea
            rows={6}
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Describe your ingredients and ideas here..."
            className="w-full border-2 border-green-200 rounded-xl p-4 text-lg focus:outline-none focus:border-green-500"
          />

          <ShinyButton
            onClick={generateRecipe}
            disabled={loading}
            className="mt-6 bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-xl text-lg font-semibold transition"
          >
            {loading ? "Generating Recipe..." : "🍽️ Generate Recipe"}
          </ShinyButton>
        </div>

        {/* Recipe Output */}
        {recipe && (
          <div className="mt-10 bg-green-100 border border-green-300 rounded-3xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">🥗</span>

              <h2 className="text-3xl font-bold text-green-800">
                Your AI Generated Recipe
              </h2>
            </div>

            <div
                  className="
                    bg-linear-to-br
                    from-green-50
                    via-lime-50
                    to-emerald-100
                    rounded-3xl
                    p-10
                    shadow-lg
                    border-2
                    border-green-200
                    text-gray-800
                    leading-8
                  "
                  dangerouslySetInnerHTML={{ __html: recipe }}
                />
          </div>
        )}
      </div>
    </div>
  );
};

export default Create;

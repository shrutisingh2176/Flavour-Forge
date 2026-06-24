import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const About = () => {

    const location = useLocation();
useEffect(() => {
  if (location.state?.scrollTo === "about") {
    document
      .getElementById("about-section")
      ?.scrollIntoView({ behavior: "smooth" });
  }
}, [location]);


  return (
     <section
      id="about-section"
      className="py-24 px-6 bg-linear-to-b from-white via-green-50 to-white"
    >
      {/* Heading */}
      <div className="text-center mb-16">

        <span className="text-green-600 font-semibold tracking-widest uppercase">
          Welcome to Flavour Forge
        </span>

        <h2 className="text-5xl md:text-6xl font-extrabold text-green-800 mt-3 mb-5">
          Cook Smarter. Eat Better.
        </h2>

        <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
          Flavour Forge helps food lovers discover exciting recipes,
          generate meals from available ingredients, explore global cuisines,
          and make everyday cooking easier, healthier, and more enjoyable.
        </p>

      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        <div className="group bg-white p-8 rounded-3xl shadow-lg border border-green-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

          <div className="text-5xl mb-5">🍝</div>

          <h3 className="text-2xl font-bold text-green-800 mb-3">
            Discover Recipes
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Browse a wide collection of delicious recipes from different
            cuisines and cooking styles around the world.
          </p>

        </div>

        <div className="group bg-white p-8 rounded-3xl shadow-lg border border-green-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

          <div className="text-5xl mb-5">🤖</div>

          <h3 className="text-2xl font-bold text-green-800 mb-3">
            AI Recipe Creation
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Enter ingredients available in your kitchen and instantly
            generate creative meal ideas.
          </p>

        </div>

        <div className="group bg-white p-8 rounded-3xl shadow-lg border border-green-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

          <div className="text-5xl mb-5">🥗</div>

          <h3 className="text-2xl font-bold text-green-800 mb-3">
            Healthy Choices
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Discover nutritious meals and balanced recipes that support
            healthier eating habits.
          </p>

        </div>

        <div className="group bg-white p-8 rounded-3xl shadow-lg border border-green-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

          <div className="text-5xl mb-5">🌎</div>

          <h3 className="text-2xl font-bold text-green-800 mb-3">
            Global Cuisine
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Explore food traditions and authentic dishes from cultures
            all across the globe.
          </p>

        </div>

      </div>

      
      <div className="max-w-5xl mx-auto mt-20">


      </div>

  
      <div className="max-w-4xl mx-auto text-center mt-20">

        <h3 className="text-3xl font-bold text-green-800 mb-4">
          Our Mission
        </h3>

        <p className="text-xl italic text-gray-600 leading-relaxed">
          "To transform everyday ingredients into extraordinary meals,
          inspire creativity in every kitchen, and make cooking an
          enjoyable experience for everyone."
        </p>

      </div>

    </section>
  );
};

export default About;
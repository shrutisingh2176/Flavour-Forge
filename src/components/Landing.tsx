import Header from "./Header"
import image from "../assets/food11.png"
import imgbg from "../assets/white-texture-bg.jpeg"
import Footer from "./Footer"
import About from "./About"
const Landing = () => {

  return (
    <div>

      <Header />


      <section className="flex items-center justify-between max-w-7xl mx-auto px-20 py-20">


<div className="slide-in-left">

         
          <div className="border-2 border-dashed border-gray-400 px-6 py-3 inline-block mb-6">
            <p className="uppercase text-sm tracking-widest font-medium">
              Discover AI Powered Recipes
            </p>
          </div>

         
          <h1 className="text-7xl font-extrabold leading-none tracking-wide text-gray-900">
            FLAVOUR
          </h1>

          <h1 className="text-7xl font-extrabold leading-none tracking-wide text-gray-900">
            FORGE
          </h1>

        </div>



        <div className=" p-10 rounded-xl"
          style={{
            backgroundImage: `url(${imgbg})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }} >

         <img 
          src={image}
          alt="food"
          className="w-100 slide-in-right -mt-10"/>
        </div>
        

      </section>



    <About />

    <Footer />

    </div>
  )
}

export default Landing
import { FaKitchenSet } from "react-icons/fa6";
import logo from "../assets/flavour-forge-logo2.png";
import {Link} from "react-router-dom"
import { FaUtensils } from "react-icons/fa"



const Header = () => {

  return (
     <>
   <header className="border-b bg-linear-to-b from-mauve-950 via-green-950 to-green-800 py-4 shadow-xl">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        
        
        <div>
            <img src={logo} alt="Flavour Forge" className=" h-32
      w-32
      object-cover
      rounded-full
      border-4
      border-green-400
      shadow-xl
      hover:scale-105
      hover:shadow-2xl
      transition-all
      duration-300
      bg-white
      p-1 " />
        </div>

        
        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
          <ul className="flex items-center space-x-6 justify-between ml-auto whitespace-nowrap gap-8">
          <li  className="hover:text-green-600 transition text-emerald-100">
            <Link to="/">HOME</Link>
          </li>

          

          

          <Link to="/" state={{ scrollTo: "about" } }  className="hover:text-green-600 transition text-emerald-100" > ABOUT </Link>


          <li  className="hover:text-green-600 transition  text-emerald-100">
            
           <Link to="/discover"> <FaUtensils size={28} /> Discover</Link> 
          </li>

          <li  className="hover:text-green-600 transition  text-emerald-100">
            
             <Link to="/create"> <FaKitchenSet size={28} /> Create</Link> 
           
          </li>

          </ul>

        </div>

      </div>
    </header>
     </>
  );
};

export default Header;
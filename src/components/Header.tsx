import { FaKitchenSet } from "react-icons/fa6";
import logo from "../assets/flavour-forge-logo.png";
import {Link} from "react-router-dom"
import { FaUtensils } from "react-icons/fa"



const Header = () => {

  return (
     <>
    <header className="border-b bg-green-900">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        
        
        <div>
            <img src={logo} alt="Flavour Forge" className="h-40 w-auto object-contain rounded-2xl " />
        </div>

        
        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
          <ul className="flex items-center space-x-6 justify-between ml-auto whitespace-nowrap gap-8">
          <li  className="hover:text-green-600 transition text-emerald-100">
            <Link to="/">HOME</Link>
          </li>
          <li className="hover:text-green-600 transition  text-emerald-100">
            ABOUT
          </li>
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
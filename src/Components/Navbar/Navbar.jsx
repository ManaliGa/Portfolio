import {
  RiCloseLine,
  RiCloudLine,
  RiMenu2Fill,
  RiMenu2Line,
} from "@remixicon/react";
import React ,{ useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="flex flex-wrap justify-between md-items-center text-white px-10 pt-6 md:px-20">
      <span className="text-2xl font-bold tracking-wide">Portfolio</span>
      
      <ul className={` ${
          menuOpen ? "block" : "hidden"
        }mx-24 py-2 mt-4 font-semibold md:mt-5 bg-black px-2 rounded-xl border border-30 md:border-none text-center md:bg-transparent md: static md:mx-0 md:flex gap-6`}
      >
  
        <a href="#home" className="hover:text-gray-300">Home</a>
        
        <a href="#projects" className="hover:text-gray-300">Projects</a>
        <a href="#skills" className="hover:text-gray-300">Skills</a>
        <a href="#contact" className="hover:text-gray-300">Contact</a>
      </ul>
       
     
      
      
     
      {menuOpen ? (
        <RiMenu2Line
          size={30}
          className="md:hidden absolute right-10 top-6 transition-all duration-300"
          onClick={() => {
            setMenuOpen(false);
          }}
        />
      ) : (
        <RiCloseLine
          size={30}
          className="md:hidden absolute right-10 top-6 transition-all duration-300 "
          onClick={()=>{
            setMenuOpen(true)
          }}
        />
      )}
    </nav>
  );
}

export default Navbar;

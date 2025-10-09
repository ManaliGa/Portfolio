import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

//<SiGmail size={28} color="#EA4335" />

  
const Footer = () => {
  return (
    <div  id='footer'className='w-full flex  flex-row  justify-around bg-[#465697] text-white p-10 md:p-12 items-center '>
      <div >
        <h1 className='text-2xl md:text-6xl font-bold'>Contact</h1>
        <h4 className="place-items-end text-center">Fill Free To Reach Out </h4>
      </div>
      

      <ul className='text-sm md:text-xl'>
        <li className="flex gap-5 items-center " >
          <a href="https://github.com/ManaliGa/" className="flex ml-1 mb-1" >
          <FaGithub color="black" size={30} className="mr-2 " /> Github.example
          </a>
        </li> 
        
        <li className="flex gap-5 items-center  ">
          <a href="https://www.linkedin.com/in/manaligawade/" className="flex ml-1 mb-1">
          <FaLinkedin color="#0077B5" size={30} className="mr-2" /> www.linkedin.com/in/manaligawade
         </a> 
        </li>
        
     
        <li className="flex gap-5 items-center ">
             <a href="mailto:manaligawade0418@gmail.com" className="flex ml-1 mb-1">  
          <SiGmail color="white" size ={30} className="mr-2"/>manaligawade0418@gmail.com
           </a>
        </li>
       

      </ul>
      

    </div>  
  )
}

export default Footer
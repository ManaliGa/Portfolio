import Footer from "./Components/Footer/Footer";
import Home from "./Components/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Projects from "./Components/Projects/Projects";
import Skills from "./Components/Skiils/Skills";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <div className="bg-[#171d32] h-auto w-full overflow-hidden">
        <Navbar/>
        <section id="home" className="min-h-screen flex items-center justify-center">
        <Home />
      </section>

      <section id="skills" className="min-h-screen flex items-center justify-center bg-[#112240]">
        <Skills />
      </section>


      <section id="projects" className="min-h-screen flex items-center justify-center bg-[#0a192f]">
        <Projects />
      </section>

      

      <section id="contact" className="min-h-screen flex items-center justify-center bg-[#0a192f]">
        <Footer />
      </section>
      


       {/*
        <Router>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/project" element={<Projects />}></Route>
            <Route path ="/skills" element={ <Skills />}></Route>
             <Route path ="/contact-us" element={ <Footer />}></Route>
          </Routes>
        </Router>
     
   */}
    
    


        
        
      </div>
    </>
  );
}


export default App;



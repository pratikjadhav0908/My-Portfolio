// import { useState } from 'react'
// import './App.css'
// import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
// import Navbar from './components/Navbar'
// import Home from './components/Home'
// import Services from './components/Services'
// import Portfolio from './components/Portfolio'
// import Contact from './components/Contact'
// import About from './components/About'



// function App() {
 
//   return (
//     <>
//       <Router>
//         <Navbar/>
//         <Routes>
//           <Route path="/"  element={<Home/>} ></Route>
//           <Route path="/about"  element={ <About/>}></Route>
//           <Route path="/services"  element={ <Services/>}></Route>
//           <Route path="/portfolio"  element={<Portfolio/>}></Route>
//           <Route path="/contact"  element={<Contact/>}></Route>
//         </Routes>
//       </Router>
//     </>
//   )
// }

// export default App


import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      <section id="home" className="section">
        <Home />
      </section>

      <section id="about" className="section">
        <About />
      </section>

      <section id="projects" className="section">
        <Services />
      </section>

      <section id="contact" className="section">
        <Contact />
      </section>
    </>
  );
}

export default App;

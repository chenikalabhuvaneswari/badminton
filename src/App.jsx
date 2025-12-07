import React  from "react";
import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Programs from "./components/Programs";
import Testimonals from "./components/Testimonals";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () =>{
    return (
    <div>
        <Navbar />
        <Hero /> 
        <Features />
        <Programs />
        <Testimonals />
        <Contact />
        <Footer />
    </div>
    )
}

export default App;;

import React from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Background from "./components/Background";

function App() {
    return (
        <div className="min-h-screen bg-primary text-white font-sans relative overflow-hidden">
            <Background />   
            <Header />
            <main className="p-6 md:p-12 space-y-24">
                <About />
                <Skills />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}


export default App; // 👈 Wichtig!

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// from here it is the code//

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home/Home";
import Learn from "./pages/Learn/Learn";
import ConcernDetails from "./pages/ConcernDetails/ConcernDetails";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Login from "./pages/Login/Login";
import NotFound from "./pages/NotFound/NotFound";
import Quiz from "./pages/Quiz/Quiz";
import Recommendations from "./pages/Recommendations/Recommendations";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
          
        <Route path="/" element={<Home />} />

        <Route path="/learn" element={<Learn />} />

        <Route
          path="/learn/:id"
          element={<ConcernDetails />}
        />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

        <Route
          path="/recommendations"
          element={<Recommendations />}
        />

        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </>
  );
}

export default App;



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
// import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Login from "./pages/Auth/Login";
import NotFound from "./pages/NotFound/NotFound";
import Quiz from "./pages/Quiz/Quiz";
import Recommendations from "./pages/Recommendations/Recommendations";
import Products from "./pages/Products/Products";
import About from "./pages/About/About";
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ProtectedRoute from "./components/ProtectedRoute";
import Favorites from "./pages/Favorites/Favorites";

function App() {
  return (
    <>
      <Navbar />
        
        <Routes>

  <Route path="/" element={<Home />} />

  <Route path="/learn" element={<Learn />} />

  <Route
    path="/learn/:slug"
    element={<ConcernDetails />}
  />

  <Route path="/login" element={<Login />} />

  <Route path="/register" element={<Register />} />

  <Route
    path="/forgot-password"
    element={<ForgotPassword />}
  />

  <Route
    path="/quiz"
    element={
      <ProtectedRoute>
        <Quiz />
      </ProtectedRoute>
    }
  />

  <Route
    path="/recommendations"
    element={
      <ProtectedRoute>
        <Recommendations />
      </ProtectedRoute>
    }
  />

  <Route path="/products" element={<Products />} />

  <Route path="/favorites" element={<Favorites />} />

  <Route path="/about" element={<About />} />

  <Route
    path="*"
    element={<NotFound />}
  />

</Routes>
      

    </>
  );
}

export default App;



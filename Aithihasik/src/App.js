// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Homepage from "./views/Homepage";
import MyProfilePage from "./views/MyProfile"; 
import ChausathYogini from "./components/ChausathYogini";
import Bhojeshwar from "./components/Bhojeshwar"; 
import Hoysaleswara from "./components/Hoysaleswara";
import Blog from "./components/Blog";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/profile" element={<MyProfilePage />} />
          <Route path="/chausath-yogini" element={<ChausathYogini />} /> 
          <Route path="/bhojeshwar" element={<Bhojeshwar />} />
          <Route path="/hoysaleswara" element={<Hoysaleswara />} />
          <Route path="/blogs" element={<Blog />} />
          
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

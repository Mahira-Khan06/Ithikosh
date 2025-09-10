// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Homepage from "./views/Homepage";
import MyProfilePage from "./views/MyProfile"; 

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/profile" element={<MyProfilePage />} /> 
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

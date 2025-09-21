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
import Arts from "./components/Arts";
import Madhubani from "./components/Madhubani";
import Mojarto from "./components/Mojarto";
import WarliPainting from "./components/WarliPainting";
import StoneCarvings from "./components/StoneCarvings";

import MonumentDetailPage from "./views/monumentDetail";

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
          <Route path="/arts" element={<Arts />} />
          <Route path="/arts/madhubani" element={<Madhubani />} />
          <Route path="/arts/mojarto" element={<Mojarto />} />
          <Route path="/arts/warli" element={<WarliPainting />} />
          <Route path="/arts/stone-carvings" element={<StoneCarvings />} />

          {/* --- Add Monument Detail Page Route --- */}

          <Route path="/monuments/:siteId" element={<MonumentDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

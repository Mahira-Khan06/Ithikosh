// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Homepage from "./views/Homepage";
import MyProfilePage from "./views/MyProfile";
import Arts from "./components/Arts";
import Madhubani from "./components/Madhubani";

import Mojarto from "./components/Mojarto";
import WarliPainting from "./components/WarliPainting";
import StoneCarvings from "./components/StoneCarvings";
import TempleDetailPage from "./views/TempleDetailPage";
import MuseumDetailPage from "./views/MuseumDetailPage";
import FortDetailPage from "./views/FortDetailPage";

import MonumentDetailPage from "./views/monumentDetail";
import GujaratPage from "./components/GujaratPage";
import TamilNaduPage from "./components/TamilNaduPage";
import AssamPage from "./components/AssamPage";
import UttarakhandPage from "./components/UttarakhandPage";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/profile" element={<MyProfilePage />} />
          <Route path="/arts" element={<Arts />} />
          <Route path="/arts/madhubani" element={<Madhubani />} />
          <Route path="/arts/mojarto" element={<Mojarto />} />
          <Route path="/arts/warli" element={<WarliPainting />} />
          <Route path="/arts/stone-carvings" element={<StoneCarvings />} />
          <Route path="/gujarat" element={<GujaratPage />} />
          <Route path="/tamilnadu" element={<TamilNaduPage />} /> 
          <Route path="/assam" element={<AssamPage />} />
          <Route path="/uttarakhand" element={<UttarakhandPage />} />

          {/* --- Add Monument Detail Page Route --- */}

          <Route path="/monuments/:siteId" element={<MonumentDetailPage />} />
          <Route path="/temples/:siteId" element={<TempleDetailPage />} />
          <Route path="/museums/:siteId" element={<MuseumDetailPage />} />
          <Route path="/forts/:siteId" element={<FortDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;


// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Homepage from "./views/Homepage";
import MyProfilePage from "./views/MyProfile";
import ContributorProfile from "./views/ContributorProfile";
import AdminProfile from "./views/AdminProfile";
import ProductPage from "./views/ProductPage";
import Arts from "./components/Arts";
import Madhubani from "./components/Madhubani";
import Mojarto from "./components/Mojarto";
import WarliPainting from "./components/WarliPainting";
import StoneCarvings from "./components/StoneCarvings";
import TempleDetailPage from "./views/TempleDetailPage";
import MuseumDetailPage from "./views/MuseumDetailPage";
import FortDetailPage from "./views/FortDetailPage";
import MonumentDetailPage from "./views/monumentDetail";
import CustomizePage from "./components/CustomizePage";
import NewItinerary from "./components/NewItinerary"
import GujaratPage from "./components/GujaratPage";
import TamilNaduPage from "./components/TamilNaduPage";
import AssamPage from "./components/AssamPage";
import UttarakhandPage from "./components/UttarakhandPage";
import BlogDetailPage from "./views/BlogdetailPage";
import DiscoverBlogPage from "./views/DiscoverBlogPage";
import DiscoverCategoriesPage from "./views/DiscoverHeritagePage";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />

          {/* Profile routes */}
          <Route path="/profile" element={<MyProfilePage />} />
          <Route path="/contributor-profile" element={<ContributorProfile />} />
          <Route path="/admin-profile" element={<AdminProfile />} />

          {/* Arts routes */}
          <Route path="/arts" element={<Arts />} />
          <Route path="/arts/madhubani" element={<Madhubani />} />
          <Route path="/arts/mojarto" element={<Mojarto />} />
          <Route path="/arts/warli" element={<WarliPainting />} />
          <Route path="/arts/stone-carvings" element={<StoneCarvings />} />
          {/*Itinerary view page*/}
          <Route path="/gujarat" element={<GujaratPage />} />
          <Route path="/tamilnadu" element={<TamilNaduPage />} />
          <Route path="/assam" element={<AssamPage />} />
          <Route path="/uttarakhand" element={<UttarakhandPage />} />
          {/*New Itinerary page*/}
          <Route path="/new-itinerary" element={<NewItinerary />} />
          {/*Itinerary Customize page*/}
          <Route path="/customize/:state" element={<CustomizePage />} />
          {/* Monument detail */}
          <Route path="/monuments/:siteId" element={<MonumentDetailPage />} />
          <Route path="/temples/:siteId" element={<TempleDetailPage />} />
          <Route path="/museums/:siteId" element={<MuseumDetailPage />} />
          <Route path="/forts/:siteId" element={<FortDetailPage />} />
          <Route path="/blogs/:id" element={<BlogDetailPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/discover" element={<DiscoverBlogPage />} />
          <Route path="/discover1" element={<DiscoverCategoriesPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;


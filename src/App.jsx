import React, { useContext } from "react";
import data from "./data.js";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Player from "./components/Player.jsx";
import Home from "./components/Home.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Kk from "./components/Kk.jsx";
import Shreya from "./components/Shreya.jsx";
import Anuv from "./components/Anuv.jsx";
import Arijit from "./components/Arijit.jsx";
import { PlayerContext } from "./context/PlayerContext.jsx";

const App = () => {
  const { audioRef } = useContext(PlayerContext);

  return (
    <Router>
      <div className="flex bg-gray-800 text-white">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="ml-64 w-full min-h-screen flex flex-col">

          {/* Routes with bottom padding to avoid overlap with Player */}
          <div className="flex-1 pb-36 px-2 sm:px-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/arijit" element={<Arijit />} />
              <Route path="/anuv" element={<Anuv />} />
              <Route path="/shreya" element={<Shreya />} />
              <Route path="/kk" element={<Kk />} />
            </Routes>
          </div>

          {/* Music Player (fixed at bottom) */}
          <Player />
        </div>
      </div>
    </Router>
  );
};

export default App;

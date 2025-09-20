import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/Web_Logo.png";
import artists from "../artist";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen p-6 shadow-lg fixed left-0 top-0 flex flex-col">
      {/* Logo Section */}
      <div className="flex items-center gap-2 mb-8">
        <img
          src={Logo}
          alt="Music Logo"
          className="w-11 h-11 rounded-full object-cover shadow-md hover:scale-105 transition duration-300"
        />
        <span className="text-white text-2xl font-bold tracking-wide">
          Music
        </span>
      </div>

      {/* Nav Buttons */}
      <nav className="mb-6 space-y-4">
        <button onClick={() => navigate("/")} className="text-left w-full hover:text-pink-400 transition cursor-pointer">
          🎧 Playlists
        </button>
      </nav>

      {/* Artist List - scrollable */}
      <div className="flex-1 overflow-y-auto pr-2">
        <h3 className="text-sm text-gray-400 uppercase mb-4">Albums</h3>
        <ul className="space-y-4">
          {artists.map((artist, index) => (
            <li
              key={index}
              onClick={() => navigate(artist.route)}
              className="flex items-center space-x-4 cursor-pointer hover:bg-gray-800 p-2 rounded-lg transition"
            >
              <img
                src={artist.img}
                alt={artist.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium">{artist.name}</p>
                <p className="text-sm text-gray-400">{artist.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;

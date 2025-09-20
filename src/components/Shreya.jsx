import React, { useContext } from 'react';
import data from '../data.js';
import { PlayerContext } from '../context/PlayerContext.jsx';

const Shreya = () => {
  const { playWithId } = useContext(PlayerContext);

  const shreyaSongs = data.filter(song => song.singer.toLowerCase() === "shreya");

  return (
    <div className="p-6 bg-gray-800 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-white">Shreya’s Songs</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {shreyaSongs.map(song => (
          <div
            key={song.id}
            className="bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-200"
            onClick={() => playWithId(song.id)}
          >
            <img src={song.bgImage} alt={song.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{song.title}</h3>
              <p className="text-sm text-gray-400 capitalize">{song.singer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shreya;

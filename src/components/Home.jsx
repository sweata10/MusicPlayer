import React, { useContext } from 'react';
import data from '../data.js';
import { PlayerContext } from '../context/PlayerContext.jsx';

const Home = () => {
  const { playWithId } = useContext(PlayerContext); // ⬅️ get playWithId from context

  return (
    <div className="p-6 bg-gray-800 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-white">All Songs</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {data.map(song => (
          <div
            key={song.id}
            onClick={() => playWithId(song.id)} // ⬅️ call this when clicked
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl cursor-pointer transition-shadow duration-300"
          >
            <img
              src={song.bgImage}
              alt={song.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-800">{song.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

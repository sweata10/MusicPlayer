import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gray-800/90 backdrop-blur-sm px-6 py-4 flex items-center justify-between shadow-lg rounded-b-xl border-b border-gray-700">

      {/* Center: Search Bar */}
      <div className="flex-1 mx-10 max-w-xl">
        <input
          type="text"
          placeholder="Search for songs, artists..."
          className="w-full px-5 py-2 rounded-full bg-gray-700 text-white placeholder-gray-400 
                     focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-gray-800 transition duration-300"
        />
      </div>

      {/* Right: Profile */}
      <a
        href="/profile"
        className="w-11 h-11 rounded-full overflow-hidden border-2 border-pink-500 hover:shadow-pink-500 shadow-md transition duration-300"
        title="Your Profile"
      >
        <img
          src="https://i.pravatar.cc/100?img=3"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </a>
    </nav>
  );
};

export default Navbar;

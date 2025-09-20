import React, { useContext } from 'react';
import { AiOutlineCaretRight, AiFillFastForward, AiFillFastBackward } from "react-icons/ai";
import { FaPause } from "react-icons/fa6";
import { PlayerContext } from '../context/PlayerContext.jsx';

const Player = () => {
  const {
    audioRef,
    seekBar,
    seekBg,
    track,
    time,
    playStatus,
    play,
    pause,
    previous,
    next,
    seekSong
  } = useContext(PlayerContext);

  return (
    <div className="fixed bottom-0 left-0 w-full bg-gray-900 text-white px-4 py-5 shadow-2xl z-50">
      <div className="flex items-center space-x-6">
        {/* Left: Image and Title */}
        <div className="flex items-center space-x-4">
          <img src={track.bgImage} alt="cover" className="w-14 h-14 rounded-md object-cover" />
          <div>
            <h3 className="text-sm font-semibold">{track.title}</h3>
            <p className="text-xs text-gray-400">{track.singer}</p>
          </div>
        </div>

        {/* Center: Controls */}
        <div className="flex justify-center items-center space-x-6 flex-1">
          <AiFillFastBackward onClick={previous} className="text-3xl cursor-pointer hover:text-pink-500" />
          <div className="bg-white rounded-full p-2">
            {playStatus ? (
              <FaPause onClick={pause} className="text-gray-900 text-2xl cursor-pointer" />
            ) : (
              <AiOutlineCaretRight onClick={play} className="text-gray-900 text-2xl cursor-pointer" />
            )}
          </div>
          <AiFillFastForward onClick={next} className="text-3xl cursor-pointer hover:text-pink-500" />
        </div>
      </div>

      {/* Audio Element */}
      <audio ref={audioRef} src={track.song}></audio>

      {/* Progress Bar */}
      <div className="flex items-center justify-between text-sm text-gray-400 px-2 mt-3">
        <span>{`${time.currentTime.minute}:${String(time.currentTime.second).padStart(2, '0')}`}</span>
        <div
          ref={seekBg}
          className="flex-1 mx-3 h-1 bg-white rounded-full relative overflow-hidden cursor-pointer"
          onClick={seekSong}
        >
          <div ref={seekBar} className="absolute top-0 left-0 h-1 bg-pink-500 w-0"></div>
        </div>
        <span>{`${time.totalTime.minute}:${String(time.totalTime.second).padStart(2, '0')}`}</span>
      </div>
    </div>
  );
};

export default Player;

import { createContext, useEffect, useRef, useState } from "react";
import data from "../data.js";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
  const audioRef = useRef();
  const seekBg = useRef();
  const seekBar = useRef();

  const [track, setTrack] = useState(data[0]);
  const [playStatus, setPlayStatus] = useState(false);
  const [time, setTime] = useState({
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  });

  const play = () => {
    audioRef.current?.play();
    setPlayStatus(true);
  };

  const pause = () => {
    audioRef.current?.pause();
    setPlayStatus(false);
  };

  const playWithId = async (id) => {
    const song = data.find((item) => item.id === id);
    if (song) {
      await setTrack(song);
      setTimeout(() => {
        audioRef.current?.play();
        setPlayStatus(true);
      }, 0);
    }
  };

  const previous = async () => {
    if (track.id > 1) {
      const prev = data.find((item) => item.id === track.id - 1);
      await setTrack(prev);
      setTimeout(() => {
        audioRef.current?.play();
        setPlayStatus(true);
      }, 0);
    }
  };

  const next = async () => {
    if (track.id < data.length) {
      const nextTrack = data.find((item) => item.id === track.id + 1);
      await setTrack(nextTrack);
      setTimeout(() => {
        audioRef.current?.play();
        setPlayStatus(true);
      }, 0);
    }
  };

  const seekSong = (e) => {
    const offset = e.nativeEvent.offsetX;
    const total = seekBg.current.offsetWidth;
    const seekTime = (offset / total) * audioRef.current.duration;
    audioRef.current.currentTime = seekTime;
  };

  useEffect(() => {
    const updateTime = () => {
      if (audioRef.current?.duration) {
        const current = audioRef.current.currentTime;
        const duration = audioRef.current.duration;

        seekBar.current.style.width = `${(current / duration) * 100}%`;

        setTime({
          currentTime: {
            second: Math.floor(current % 60),
            minute: Math.floor(current / 60),
          },
          totalTime: {
            second: Math.floor(duration % 60),
            minute: Math.floor(duration / 60),
          },
        });
      }
    };

    const interval = setInterval(() => {
      updateTime();
    }, 500);

    return () => clearInterval(interval);
  }, [track]);

  const contextValue = {
    audioRef,
    seekBg,
    seekBar,
    track,
    setTrack,
    playStatus,
    setPlayStatus,
    time,
    setTime,
    play,
    pause,
    playWithId,
    previous,
    next,
    seekSong,
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;

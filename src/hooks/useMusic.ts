import { useCallback, useEffect, useRef, useState } from "react";

const CUSTOM_MP3_URL = encodeURI("/Izzat Shukurov - Vafodorim.mp3");

export function useMusic() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const start = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(CUSTOM_MP3_URL);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.6;
      audio.addEventListener("ended", () => setPlaying(false));
      audioRef.current = audio;
    }

    audioRef.current
      .play()
      .then(() => {
        setPlaying(true);
      })
      .catch(() => {
        setPlaying(false);
      });
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (playing) {
      stop();
    } else {
      start();
    }
  }, [playing, start, stop]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  return { playing, start, stop, toggle };
}
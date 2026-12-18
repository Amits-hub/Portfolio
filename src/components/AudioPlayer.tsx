import { useEffect, useRef, useState } from "react";
import { HiOutlineVolumeOff, HiOutlineVolumeUp } from "react-icons/hi";
import "./styles/AudioPlayer.css";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;

    const tryPlay = async () => {
      if (userPausedRef.current) return false;
      try {
        await audio.play();
        setIsPlaying(true);
        return true;
      } catch {
        setIsPlaying(false);
        return false;
      }
    };

    const onFirstInteraction = async (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest(".audio-toggle")) {
        removeInteractionListeners();
        return;
      }
      if (userPausedRef.current) {
        removeInteractionListeners();
        return;
      }
      const started = await tryPlay();
      if (started) {
        removeInteractionListeners();
      }
    };

    const removeInteractionListeners = () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
      window.removeEventListener("touchend", onFirstInteraction);
    };

    tryPlay().then((started) => {
      if (!started && !userPausedRef.current) {
        window.addEventListener("pointerdown", onFirstInteraction, {
          passive: true,
        });
        window.addEventListener("keydown", onFirstInteraction);
        window.addEventListener("touchend", onFirstInteraction, {
          passive: true,
        });
      }
    });

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      removeInteractionListeners();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/audio.mp3"
        loop
        autoPlay
        preload="auto"
      />
      <button
        type="button"
        className={`audio-toggle ${isPlaying ? "is-playing" : ""}`}
        onClick={toggleAudio}
        aria-label={isPlaying ? "Pause background audio" : "Play background audio"}
        title={isPlaying ? "Pause audio" : "Play audio"}
        data-cursor="disable"
      >
        <span className="audio-icon">
          {isPlaying ? <HiOutlineVolumeUp /> : <HiOutlineVolumeOff />}
        </span>
        <span className="audio-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
    </>
  );
};

export default AudioPlayer;

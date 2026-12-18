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
    audio.muted = false;

    const removeInteractionListeners = () => {
      document.removeEventListener("pointerdown", onFirstInteraction, true);
      document.removeEventListener("mousedown", onFirstInteraction, true);
      document.removeEventListener("touchstart", onFirstInteraction, true);
      document.removeEventListener("touchend", onFirstInteraction, true);
      document.removeEventListener("click", onFirstInteraction, true);
      document.removeEventListener("keydown", onFirstInteraction, true);
    };

    const tryPlay = async () => {
      if (userPausedRef.current) return false;
      try {
        await audio.play();
        setIsPlaying(true);
        removeInteractionListeners();
        return true;
      } catch {
        setIsPlaying(false);
        return false;
      }
    };

    function onFirstInteraction(e: Event) {
      const target = e.target as HTMLElement | null;
      if (target?.closest(".audio-toggle") || userPausedRef.current) {
        removeInteractionListeners();
        return;
      }
      void tryPlay();
    }

    const addInteractionListeners = () => {
      document.addEventListener("pointerdown", onFirstInteraction, {
        capture: true,
        passive: true,
      });
      document.addEventListener("mousedown", onFirstInteraction, {
        capture: true,
        passive: true,
      });
      document.addEventListener("touchstart", onFirstInteraction, {
        capture: true,
        passive: true,
      });
      document.addEventListener("touchend", onFirstInteraction, {
        capture: true,
        passive: true,
      });
      document.addEventListener("click", onFirstInteraction, {
        capture: true,
        passive: true,
      });
      document.addEventListener("keydown", onFirstInteraction, {
        capture: true,
      });
    };

    const onCanPlay = () => {
      if (audio.paused && !userPausedRef.current) {
        void tryPlay();
      }
    };

    tryPlay().then((started) => {
      if (!started && !userPausedRef.current) {
        addInteractionListeners();
      }
    });

    const onPlay = () => {
      setIsPlaying(true);
      removeInteractionListeners();
    };
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("canplay", onCanPlay, { once: true });
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      removeInteractionListeners();
      audio.removeEventListener("canplay", onCanPlay);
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

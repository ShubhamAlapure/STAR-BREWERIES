import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const nextMutedState = !isMuted;
    setIsMuted(nextMutedState);

    if (videoRef.current) {
      videoRef.current.muted = nextMutedState;
      if (videoRef.current.paused) {
        videoRef.current.play().catch(console.error);
      }
    }

    if (audioRef.current) {
      if (nextMutedState) {
        audioRef.current.pause();
      } else {
        if (videoRef.current) {
          audioRef.current.currentTime = videoRef.current.currentTime;
        }
        audioRef.current.play().catch((err) => {
          console.error("Audio playback error:", err);
        });
      }
    }
  };

  const handleSyncAudio = () => {
    if (audioRef.current && videoRef.current && !isMuted) {
      const diff = Math.abs(audioRef.current.currentTime - videoRef.current.currentTime);
      if (diff > 0.1) {
        audioRef.current.currentTime = videoRef.current.currentTime;
      }
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center">
      <audio ref={audioRef} src="/audio.mp3" loop preload="auto" />

      <div className="absolute inset-0 bg-gradient-to-b from-espresso-900 via-espresso-black to-black" />
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          src="/cvideo.mp4"
          autoPlay
          loop
          muted
          playsInline
          onTimeUpdate={handleSyncAudio}
          onPlay={() => {
            if (audioRef.current && videoRef.current && !isMuted) {
              audioRef.current.currentTime = videoRef.current.currentTime;
              audioRef.current.play().catch(console.error);
            }
          }}
          onSeeked={handleSyncAudio}
          className="w-full h-full object-cover opacity-60 pointer-events-none"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-black via-espresso-black/40 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <motion.p custom={0} variants={reveal} initial="hidden" animate="show" className="font-mono text-[11px] tracking-[0.35em] text-gold-400 mb-6">
          EST. 2026 · CRAFT COFFEE
        </motion.p>
        <h1 className="font-display font-light leading-[0.95] text-[15vw] sm:text-[10vw] lg:text-[6.2vw] tracking-tight">
          <motion.span custom={1} variants={reveal} initial="hidden" animate="show" className="block">BREWED</motion.span>
          <motion.span custom={2} variants={reveal} initial="hidden" animate="show" className="block">BEYOND</motion.span>
          <motion.span custom={3} variants={reveal} initial="hidden" animate="show" className="block italic text-gold-400">ORDINARY.</motion.span>
        </h1>
        <motion.p custom={4} variants={reveal} initial="hidden" animate="show" className="mt-6 max-w-sm text-cream-200/80 text-sm md:text-base leading-relaxed">
          Small-batch coffee crafted for people who take their coffee seriously.
        </motion.p>
        <motion.div custom={5} variants={reveal} initial="hidden" animate="show" className="mt-10 flex flex-wrap items-center gap-4">
          <a href="/coffee" data-cursor-hover className="group inline-flex items-center gap-2 bg-cream-100 text-espresso-900 px-7 py-3.5 text-[12px] font-mono tracking-[0.18em] hover:bg-gold-400 transition-all duration-300">
            EXPLORE OUR COFFEE
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="/menu" data-cursor-hover className="inline-flex items-center gap-2 border border-coffee-700 hover:border-gold-400 px-7 py-3.5 text-[12px] font-mono tracking-[0.18em] transition-all duration-300">
            ORDER NOW
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-muted"
      >
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL TO EXPLORE</span>
        <span className="w-px h-8 bg-gradient-to-b from-gold-400 to-transparent animate-pulse" />
      </motion.div>

      {/* Sound Toggle Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        onClick={toggleSound}
        className="absolute bottom-8 right-8 z-20 flex items-center gap-2.5 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-gold-400/30 hover:border-gold-400 px-4 py-2.5 rounded-full text-cream-100 transition-all duration-300 group shadow-lg cursor-pointer"
        aria-label={isMuted ? "Unmute audio" : "Mute audio"}
      >
        {isMuted ? (
          <>
            <VolumeX className="w-4 h-4 text-gold-400/70 group-hover:text-gold-400 transition-colors" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-cream-200/80 group-hover:text-gold-400">
              SOUND OFF
            </span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-gold-400 animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-gold-400 font-semibold">
              SOUND ON
            </span>
            <span className="flex items-end gap-0.5 h-3 ml-1">
              <span className="w-0.5 h-2 bg-gold-400 animate-bounce" />
              <span className="w-0.5 h-3 bg-gold-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-0.5 h-1.5 bg-gold-400 animate-bounce [animation-delay:0.4s]" />
            </span>
          </>
        )}
      </motion.button>
    </section>
  );
}

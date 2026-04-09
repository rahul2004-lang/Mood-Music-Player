// components/MusicPlayer.jsx
import React, { useState, useEffect } from "react";
import moodToPlaylist from "../utils/moodToPlaylist.js";


function MusicPlayer({ mood }) {
  const [selectedMood, setSelectedMood] = useState(mood);
  const [language, setLanguage] = useState("hindi"); // default Hindi

  useEffect(() => {
    if (!selectedMood) {
      setSelectedMood(mood);
    }
  }, [mood]);

  const playlistUrl =
    selectedMood && moodToPlaylist[selectedMood]
      ? moodToPlaylist[selectedMood][language]
      : null;
      const moodEmoji = {
  happy: "😊",
  sad: "😔",
  angry: "😡",
  surprised: "😲",
  neutral: "😐"
};

 return (
  <div className="mt-6 w-full flex flex-col items-center">
    
    <h2 className="text-xl font-bold text-white mb-4">
      {selectedMood
        ? `Mood: ${selectedMood} ${moodEmoji[selectedMood]}`
        : "Detecting mood..."}
    </h2>

    {/* Mood Selector */}
    <select
      value={selectedMood || ""}
      onChange={(e) => setSelectedMood(e.target.value)}
      className="mb-3 px-4 py-2 rounded-lg bg-white/20 text-white backdrop-blur-md border border-white/30"
    >
      <option value="">Auto Detect</option>
      <option value="happy">😊 Happy</option>
      <option value="sad">😔 Sad</option>
      <option value="angry">😡 Angry</option>
      <option value="surprised">😲 Surprised</option>
      <option value="neutral">😐 Neutral</option>
    </select>

    {/* Language Selector */}
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      className="mb-4 px-4 py-2 rounded-lg bg-white/20 text-white backdrop-blur-md border border-white/30"
    >
      <option value="hindi">🇮🇳 Hindi</option>
      <option value="english">🇺🇸 English</option>
    </select>

    {/* Video */}
    {playlistUrl && (
      <div className="rounded-xl overflow-hidden shadow-2xl">
        <iframe
          width="400"
          height="250"
          src={playlistUrl}
          title="YouTube player"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      </div>
    )}
    
  </div>
 );
}

export default MusicPlayer;

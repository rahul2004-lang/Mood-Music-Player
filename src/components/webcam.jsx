// src/components/Webcam.jsx
import React, { useState, useEffect, useRef } from "react";
import * as faceapi from "face-api.js";
import MusicPlayer from "./MusicPlayer";   // ✅ we just use it

function Webcam() {
  const videoRef = useRef(null);
  const [mood, setMood] = useState("");

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      startVideo();
    };
    loadModels();
  }, []);

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: {} }).then((stream) => {
      videoRef.current.srcObject = stream;
    });
  };

  const handleVideoPlay = () => {
    setInterval(async () => {
      if (videoRef.current) {
        const detections = await faceapi
          .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceExpressions();

        if (detections.length > 0) {
          const moodDetected = Object.entries(detections[0].expressions).reduce(
            (a, b) => (a[1] > b[1] ? a : b)
          )[0];
          setMood(moodDetected);
        }
      }
    }, 3000);
  };

  return (
  <div className="flex flex-col items-center">
    
    <video
      ref={videoRef}
      autoPlay
      muted
      onPlay={handleVideoPlay}
      width="350"
      height="250"
      className="rounded-xl shadow-lg border-4 border-white/20"
    />

    <p className="mt-4 text-lg font-semibold text-white">
      {mood ? `Detected Mood: ${mood}` : "Detecting mood..."}
    </p>

    <MusicPlayer mood={mood} />
    
  </div>
);
  
}

export default Webcam;

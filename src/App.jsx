import Webcam from "./components/Webcam";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 via-pink-600 to-indigo-700 flex items-center justify-center">
      
      <div className="backdrop-blur-lg bg-white/10 p-6 rounded-2xl shadow-2xl w-[90%] max-w-3xl text-center">
        
        <h1 className="text-4xl font-bold text-white mb-4">
          Mood Music Player 🎶
        </h1>

        <p className="text-gray-200 mb-6">
          Detect your mood and enjoy music instantly
        </p>

        <Webcam />

      </div>

    </div>
  );
}

export default App;
import React, { useState } from "react";

const Hero: React.FC = () => {
  const [videoId, setVideoId] = useState("");

  const handleAnalyze = () => {
    console.log("Analyzing video ID:", videoId);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-600 to-red-500">
      <div className="container px-6 py-20">
        <div className="mx-auto w-full max-w-3xl">
          <div className="bg-white/10 backdrop-blur-md border border-white/5 rounded-2xl shadow-2xl p-8 md:p-12">

            <div className="mb-4">
              <span className="inline-block bg-white/10 text-white/90 px-3 py-1 rounded-full text-sm font-medium">
                AI Powered Safety Tool
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Cyberbully Sentinel
            </h1>

            <p className="text-white/80 text-lg md:text-xl mb-8">
              Analyze YouTube comments to detect cyberbullying, harassment, and harmful language using intelligent sentiment analysis.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <input
                type="text"
                placeholder="YouTube Video ID"
                value={videoId}
                onChange={(e) => setVideoId(e.target.value)}
                className="w-full sm:max-w-xs rounded-lg px-4 py-3 bg-white/5 placeholder-white/60 text-white outline-none border border-white/10 focus:ring-2 focus:ring-white/20"
              />

              <button
                onClick={handleAnalyze}
                className="rounded-lg px-6 py-3 bg-gradient-to-r from-blue-600 to-red-500 text-white font-semibold shadow-lg hover:opacity-95 transition-opacity"
              >
                Analyze Video
              </button>
            </div>

            <p className="text-sm text-white/60 mt-6">
              Get sentiment insights and flagged abusive comments instantly.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

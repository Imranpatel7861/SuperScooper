import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const flavors = [
    {
      title: "STRAWBERRY DREAM",
      subtitle: "Sweet & Creamy Delight",
      description:
        "Fresh strawberries blended into smooth, creamy perfection with a hint of vanilla.",
      gradient: "from-pink-400 via-pink-300 to-pink-100",
      text: "text-pink-950",
      accent: "bg-pink-600",
      border: "border-pink-700",
      emoji: "🍓",
    },
    {
      title: "CHOCOLATE HEAVEN",
      subtitle: "Rich & Indulgent",
      description:
        "Premium cocoa with silky fudge swirls crafted for true chocolate lovers.",
      gradient: "from-amber-700 via-amber-500 to-amber-200",
      text: "text-amber-950",
      accent: "bg-amber-800",
      border: "border-amber-900",
      emoji: "🍫",
    },
    {
      title: "MANGO PARADISE",
      subtitle: "Tropical Escape",
      description:
        "Sun-ripened Alphonso mangoes blended for a vibrant tropical burst.",
      gradient: "from-orange-400 via-yellow-400 to-yellow-200",
      text: "text-orange-950",
      accent: "bg-orange-600",
      border: "border-orange-700",
      emoji: "🥭",
    },
    {
      title: "BLUEBERRY BLISS",
      subtitle: "Fresh & Fruity",
      description:
        "Wild blueberries bursting with juicy flavor in every creamy scoop.",
      gradient: "from-blue-500 via-blue-400 to-blue-200",
      text: "text-blue-950",
      accent: "bg-blue-600",
      border: "border-blue-700",
      emoji: "🫐",
    },
  ];

  const current = flavors[currentSlide];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % flavors.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % flavors.length);
  const prevSlide = () =>
    setCurrentSlide((prev) =>
      prev === 0 ? flavors.length - 1 : prev - 1
    );

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${current.gradient} transition-all duration-1000 ease-in-out relative overflow-hidden`}
    >
      {/* Glass Overlay Container */}
      <div className="min-h-screen backdrop-blur-[2px] bg-white/10">
        
        {/* Header */}
        <header className="flex justify-between items-center px-8 py-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🍦</span>
            <h1 className={`text-2xl font-bold ${current.text}`}>
              SuperScooper
            </h1>
          </div>

          <button
            className={`${current.accent} text-white px-6 py-2 rounded-full shadow-lg hover:scale-105 transition`}
          >
            Order Now
          </button>
        </header>

        {/* Main Hero */}
        <main className="flex flex-col items-center justify-center text-center px-6 mt-10">
          
          {/* Floating Emoji */}
          <div className="text-8xl mb-6 animate-float">
            {current.emoji}
          </div>

          {/* Big Title */}
          <h2
            className={`text-5xl md:text-7xl lg:text-8xl font-extrabold ${current.text} tracking-tight`}
          >
            {current.title}
          </h2>

          {/* Subtitle */}
          <p className={`text-2xl mt-4 font-medium ${current.text}`}>
            {current.subtitle}
          </p>

          {/* Description */}
          <p
            className={`max-w-2xl mt-4 text-lg opacity-80 ${current.text}`}
          >
            {current.description}
          </p>

          {/* CTA */}
          <div className="mt-8 flex gap-4 flex-wrap justify-center">
            <button
              className={`${current.accent} text-white px-8 py-3 rounded-full shadow-lg hover:scale-105 transition`}
            >
              Try This Flavor
            </button>
            <button
              className={`border-2 ${current.border} ${current.text} px-8 py-3 rounded-full hover:bg-white/30 backdrop-blur-sm transition`}
            >
              View All Flavors
            </button>
          </div>

          {/* Navigation Dots */}
          <div className="flex gap-3 mt-10">
            {flavors.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? `w-10 ${current.accent}`
                    : "w-3 bg-white/60"
                }`}
              />
            ))}
          </div>
        </main>

        {/* Side Controls */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4">
          <button
            onClick={prevSlide}
            className={`bg-white/90 ${current.text} p-3 rounded-full shadow-lg border-2 ${current.border} hover:scale-110 transition`}
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`bg-white/90 ${current.text} p-3 rounded-full shadow-lg border-2 ${current.border} hover:scale-110 transition`}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>

          <button
            onClick={nextSlide}
            className={`bg-white/90 ${current.text} p-3 rounded-full shadow-lg border-2 ${current.border} hover:scale-110 transition`}
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Slide Counter */}
        <div className="absolute bottom-6 right-8 bg-white/90 px-4 py-2 rounded-full font-semibold shadow-lg">
          {currentSlide + 1} / {flavors.length}
        </div>
      </div>

      {/* Floating Animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;

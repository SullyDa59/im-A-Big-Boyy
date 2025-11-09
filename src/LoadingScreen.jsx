import { useEffect } from 'react';

// Loading screen component with 9-tile image grid
function LoadingScreen({ onLoadComplete }) {
  useEffect(() => {
    // Trigger fade out after 1.5 seconds
    const timer = setTimeout(() => {
      onLoadComplete();
    }, 1500);

    return () => clearTimeout(timer);
  }, [onLoadComplete]);

  // Create 9 tiles in a 3x3 grid with staggered animation delays
  const tiles = Array.from({ length: 9 }, (_, i) => (
    <div
      key={i}
      className="w-20 h-20 rounded-2xl animate-custom-pulse shadow-2xl overflow-hidden"
      style={{ animationDelay: `${i * 0.12}s` }}
    >
      <img
        src="/broken leg.png"
        alt="Loading tile"
        className="w-full h-full object-cover"
      />
    </div>
  ));

  return (
    <div className="fixed top-0 left-0 w-full h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col justify-center items-center z-[9999]">
      {/* Title text above the grid */}
      <h1 className="text-white text-4xl font-bold mb-8 animate-pulse">
        Loading...
      </h1>

      {/* Animated grid of image tiles */}
      <div className="grid grid-cols-3 grid-rows-3 gap-4">
        {tiles}
      </div>
    </div>
  );
}

export default LoadingScreen;

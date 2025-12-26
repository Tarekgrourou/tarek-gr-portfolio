import React from 'react';

const SplitHero = () => {
  return (
    <section className="flex h-screen">
      <div className="w-1/2 bg-concrete flex items-center justify-center p-8">
        <span className="text-pitch font-sans">VISUAL REEL (VIDEO PLACEHOLDER)</span>
      </div>
      <div className="w-1/2 flex items-center justify-center p-8 border-l border-pitch">
        <h1 className="text-6xl font-inter-tight uppercase tracking-tighter font-bold text-pitch">
          DESIGN IS A TECHNICAL SOLUTION TO A HUMAN MOVEMENT PROBLEM.
        </h1>
      </div>
    </section>
  );
};

export default SplitHero;

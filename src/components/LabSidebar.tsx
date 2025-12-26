import React from 'react';

const LabSidebar = () => {
  return (
    <aside className="fixed top-0 right-0 h-full w-64 bg-paper border-l border-pitch p-4 hidden md:block">
      <div className="border border-pitch p-4 h-full">
        <h2 className="font-sans font-bold uppercase mb-4">Lab Access</h2>
        <div className="bg-concrete h-40 mb-4 flex items-center justify-center">
          <span className="text-pitch text-sm font-sans">DIGITAL ASSET</span>
        </div>
        <h3 className="font-sans font-bold uppercase mb-2">Asset Name</h3>
        <p className="mb-4 text-sm">This is a placeholder for a unique digital asset available for purchase.</p>
        <button className="bg-pitch text-paper w-full py-2 font-sans font-bold uppercase">
          BUY
        </button>
      </div>
    </aside>
  );
};

export default LabSidebar;

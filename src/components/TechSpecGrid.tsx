// src/components/TechSpecGrid.tsx

const TechSpecGrid = () => {
  return (
    <div className="grid grid-cols-2 grid-rows-2 border-t border-l border-black">
      {/* Quadrant 1: Wireframe */}
      <div className="border-r border-b border-black p-4">
        <h3 className="font-mono text-sm uppercase">Wireframe</h3>
        <div className="flex items-center justify-center h-full">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 200 150"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="text-concrete"
          >
            <rect width="200" height="150" fill="currentColor" />
            <line x1="0" y1="0" x2="200" y2="150" stroke="black" strokeWidth="1" />
            <line x1="200" y1="0" x2="0" y2="150" stroke="black" strokeWidth="1" />
            <circle cx="100" cy="75" r="30" fill="paper" stroke="black" strokeWidth="1" />
          </svg>
        </div>
      </div>

      {/* Quadrant 2: Materials List */}
      <div className="border-r border-b border-black p-4">
        <h3 className="font-mono text-sm uppercase">Materials</h3>
        <ul className="font-mono text-sm list-disc pl-5 mt-2">
          <li>Next.js 14</li>
          <li>React 18</li>
          <li>Tailwind CSS</li>
          <li>TypeScript</li>
        </ul>
      </div>

      {/* Quadrant 3: Color Palette */}
      <div className="border-r border-b border-black p-4">
        <h3 className="font-mono text-sm uppercase">Color Palette</h3>
        <div className="font-mono text-sm mt-2">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-pitch border border-black mr-2"></div>
            <span>#000000 (Pitch)</span>
          </div>
          <div className="flex items-center mt-1">
            <div className="w-4 h-4 bg-paper border border-black mr-2"></div>
            <span>#FFFFFF (Paper)</span>
          </div>
          <div className="flex items-center mt-1">
            <div className="w-4 h-4 bg-concrete border border-black mr-2"></div>
            <span>#F2F2F2 (Concrete)</span>
          </div>
        </div>
      </div>

      {/* Quadrant 4: Typography */}
      <div className="border-r border-b border-black p-4">
        <h3 className="font-mono text-sm uppercase">Typography</h3>
        <div className="mt-2">
          <p className="font-sans font-bold uppercase text-lg tracking-tighter">Inter Tight (Headings)</p>
          <p className="font-serif text-base leading-relaxed">EB Garamond (Body)</p>
        </div>
      </div>
    </div>
  );
};

export default TechSpecGrid;

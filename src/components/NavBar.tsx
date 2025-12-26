import React from 'react';

const NavBar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-paper z-10">
      <nav className="flex justify-between items-center p-4 border-b border-pitch font-sans">
        <div className="text-lg font-bold">
          <a href="/">BRUTALIST PORTFOLIO</a>
        </div>
        <div className="hidden md:flex gap-8">
          <a href="/work">Work</a>
          <a href="/lab">Lab</a>
          <a href="/journal">Journal</a>
          <a href="/info">Info</a>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;

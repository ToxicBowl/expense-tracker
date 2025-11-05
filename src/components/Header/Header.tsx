import React from 'react';


/**
 * Application header with title and navigation elements
 * @param {Object} props - Component props
 * @param {string} props.title - Main application title to display in header
 * @param {string} props.subtitle - Optional subtitle or tagline for additional context
 */
interface HeaderProps {
  title: string;
  subtitle?: string;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <header className="w-full mb-8 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg p-6 flex flex-wrap items-center justify-between">
  <div className="flex-1">
    <h1 className="text-3xl font-bold mb-1">{title}</h1>
    {subtitle && (
      <p className="text-base text-indigo-100 opacity-90">{subtitle}</p>
    )}
  </div>

  <nav className="flex flex-wrap gap-3 mt-4 md:mt-0">
    <button className="px-4 py-2 rounded-md text-sm font-medium bg-white/10 border border-white/20 hover:bg-white/20 transition active:bg-white/20">
      Dashboard
    </button>
    <button className="px-4 py-2 rounded-md text-sm font-medium bg-white/10 border border-white/20 hover:bg-white/20 transition">
      Analytics
    </button>
    <button className="px-4 py-2 rounded-md text-sm font-medium bg-white/10 border border-white/20 hover:bg-white/20 transition">
      Settings
    </button>
  </nav>
</header>

  );
};

export default Header;
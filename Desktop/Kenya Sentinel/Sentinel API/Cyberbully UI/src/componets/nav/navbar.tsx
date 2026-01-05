import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <div className="navbar bg-base-100 text-white shadow-sm bg-black/60 p-4 mb-8">
      <div className="navbar-start">
        <Link to="/" className="btn btn-ghost text-xl">Kenya Sentinel</Link>
      </div>
      <div className="navbar-center">
        <ul className="flex items-center justify-center gap-8 mx-auto">
          <li>
            <Link to="/" className="px-4 py-2 rounded hover:bg-white/10">Home</Link>
          </li>
          <li>
            <details className="relative">
              <summary className="cursor-pointer px-4 py-2 rounded hover:bg-white/10">Results</summary>
              <ul className="absolute left-0 mt-2 bg-base-100 rounded p-2 shadow">
                <li><Link to="/results/positive" className="block px-3 py-1">Positive</Link></li>
                <li><Link to="/results/negative" className="block px-3 py-1">Negative</Link></li>
                <li><Link to="/results/neutral" className="block px-3 py-1">Neutral</Link></li>
                <li><Link to="/results" className="block px-3 py-1">All</Link></li>
              </ul>
            </details>
          </li>
          <li>
            <Link to="/about" className="px-4 py-2 rounded hover:bg-white/10">About us</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
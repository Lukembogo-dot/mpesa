import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-transparent">
      <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 text-white">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
          <nav>
            <h6 className="footer-title mb-3 text-white">Services</h6>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Analyze Text</a>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Sentiment Analysis</a>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Reports</a>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">API Access</a>
          </nav>
          <nav>
            <h6 className="footer-title mb-3 text-white">Company</h6>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">About us</a>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Contact</a>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Careers</a>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Press kit</a>
          </nav>
          <nav>
            <h6 className="footer-title mb-3 text-white">Legal</h6>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Terms of use</a>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Privacy policy</a>
            <a href="#" className="block px-2 py-1 text-white hover:text-gray-200 hover:underline">Cookie policy</a>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-white/90">© {new Date().getFullYear()} Kenya Sentinel — All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
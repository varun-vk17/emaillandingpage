import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="animate-fade-down relative z-20">
      <div className="flex items-center justify-between px-5 sm:px-8 lg:px-10 py-4 sm:py-5">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Logo className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
          <span className="text-[17px] font-medium tracking-tight text-gray-900">Questly</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-[13px] text-gray-700">
          <button className="flex items-center gap-1 hover:text-gray-900 transition-colors">
            Toolkit
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          <a href="#" className="hover:text-gray-900 transition-colors">Plans</a>
          <a href="#" className="hover:text-gray-900 transition-colors">News</a>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <button className="bg-gray-900 text-white text-[13px] font-medium px-4 sm:px-5 py-2 rounded-full hover:bg-gray-800 transition-colors">
            Get Started
          </button>
          
          {/* Hamburger (Mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full text-gray-900 hover:bg-gray-900/10 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute left-4 right-4 top-full mt-2 rounded-2xl bg-white/80 backdrop-blur-xl ring-1 ring-gray-200 px-5 py-3 animate-fade-up">
          <div className="flex flex-col">
            <a href="#" className="text-[15px] font-medium text-gray-700 hover:text-gray-900 border-b border-gray-200 py-3">
              Toolkit
            </a>
            <a href="#" className="text-[15px] font-medium text-gray-700 hover:text-gray-900 border-b border-gray-200 py-3">
              Plans
            </a>
            <a href="#" className="text-[15px] font-medium text-gray-700 hover:text-gray-900 py-3">
              News
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

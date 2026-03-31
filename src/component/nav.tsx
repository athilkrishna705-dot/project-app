import { Leaf } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full bg-[#cfd7a8] px-8 py-4 flex items-center justify-between">
      
      {/* Logo + Title */}
      <div className="flex items-center gap-3 cursor-pointer group">
        <Leaf className="w-6 h-6 text-black transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
        <h1 className="text-xl font-semibold text-black transition-colors duration-300 group-hover:text-green-800">
          The Faaarm Feed
        </h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex items-center gap-8 text-lg">
        
        {/* Link */}
        <a
          href="#about"
          className="relative text-black transition-colors duration-300 hover:text-green-800"
        >
          About
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-800 transition-all duration-300 hover:w-full"></span>
        </a>

        <a
          href="#blog"
          className="relative text-black transition-colors duration-300 hover:text-green-800"
        >
          Blog
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-800 transition-all duration-300 hover:w-full"></span>
        </a>

        <a
          href="#contact"
          className="relative text-black transition-colors duration-300 hover:text-green-800"
        >
          Contact
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-800 transition-all duration-300 hover:w-full"></span>
        </a>

      </nav>
    </header>
  );
}
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 bg-black/40 backdrop-blur text-white text-sm">
      
      <Link to="/" className="text-lg font-semibold">
        Meowsic
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        <Link to="/" className="hover:text-mutedPurple transition">
          Home
        </Link>
        <Link to="/music" className="hover:text-mutedPurple transition">
          Music
        </Link>
        <Link to="/login" className="hover:text-mutedPurple transition">
          Login
        </Link>
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden"
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center gap-8 text-lg md:hidden">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/music" onClick={() => setIsOpen(false)}>Music</Link>
          <Link to="/games" onClick={() => setIsOpen(false)}>Games</Link>
          <button
            onClick={() => setIsOpen(false)}
            className="mt-4 bg-mutedPurple px-6 py-2 rounded-full"
          >
            Close
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
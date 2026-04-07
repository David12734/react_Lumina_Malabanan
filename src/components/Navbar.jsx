import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Articles", href: "#articles" },
  { label: "Authors", href: "#authors" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-10 flex items-center justify-between h-16">
        {/* Logo — left */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="flex items-center gap-2 font-semibold text-gray-900 text-base shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
            L
          </span>
          Lumina
        </a>

        {/* Right side: links + button */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => handleClick(e, href)}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
            >
              {label}
            </a>
          ))}
          <button
            onClick={(e) => handleClick(e, "#authors")}
            className="bg-gray-950 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200"
          >
            Subscribe
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => handleClick(e, href)}
              className="text-sm text-gray-700 hover:text-indigo-600 transition-colors"
            >
              {label}
            </a>
          ))}
          <button
            onClick={(e) => handleClick(e, "#authors")}
            className="mt-2 bg-gray-950 text-white text-sm font-medium px-5 py-2 rounded-lg w-fit"
          >
            Subscribe
          </button>
        </div>
      )}
    </nav>
  );
}

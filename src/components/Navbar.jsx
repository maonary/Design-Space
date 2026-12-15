
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Palette } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Templates", path: "/templates" },
    { name: "Design Tools", path: "/tools" },
    { name: "About", path: "/about" },
    { name: "Resources", path: "/resources" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
            <Palette size={22} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-brand-dark">
            DesignSpace
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-brand"
                    : "text-gray-600 hover:text-brand"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/templates"
          className="hidden rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark md:block"
        >
          Explore Designs
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-brand-dark md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="font-medium text-gray-700 hover:text-brand"
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/templates"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-brand px-5 py-3 text-center font-semibold text-white"
            >
              Explore Designs
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

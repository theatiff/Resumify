import React from "react";
import { Link } from "react-router";
import { FaGithub } from "react-icons/fa";

                                            // Change to your real GitHub link

const GITHUB_URL = "https://github.com/theatiff";

const links = [
  { to: "/", label: "Home" },
  { to: "/#about", label: "About" },
  { to: "/#services", label: "Services" },
  { to: "/#contact", label: "Contact Us" },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <nav className="max-w-5xl mx-auto flex items-center justify-between gap-3 rounded-full bg-[#f6f2ea]/90 backdrop-blur border border-base-300 shadow-lg shadow-secondary/10 pl-5 pr-2 py-2">
        <Link to="/" className="font-display text-2xl font-bold text-secondary">
          Resum<span className="text-primary">ify</span>
        </Link>

        <ul className="hidden md:flex items-center gap-1 text-sm font-medium text-secondary">
          {links.map((l) => (
            <li key={l.label}>
              <Link to={l.to} className="px-4 py-2 rounded-full hover:bg-primary/25 transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <div className="dropdown dropdown-end md:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-sm rounded-full" aria-label="Menu">
              ☰
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-white rounded-box z-[1] mt-3 w-52 p-2 shadow-xl border border-base-300">
              {links.map((l) => (
                <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="btn btn-secondary btn-circle btn-sm sm:btn-md"
          >
            <FaGithub className="text-xl" />
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

import React from "react";
import { Link } from "react-router";

function Footer() {
  return (
    <footer className="bg-secondary text-[#e5dccd]">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="font-display text-3xl font-bold text-white">
            Resum<span className="text-primary">ify</span>
          </p>
          <p className="mt-1 text-sm text-[#cdbfae]">Simplify Your Career Journey.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li><Link className="hover:text-white" to="/#about">About</Link></li>
          <li><Link className="hover:text-white" to="/#services">Services</Link></li>
          <li><Link className="hover:text-white" to="/#contact">Contact Us</Link></li>
          <li><Link className="hover:text-white" to="/generate-resume">Create Resume</Link></li>
        </ul>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-[#cdbfae]">
        © {new Date().getFullYear()} Resumify. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

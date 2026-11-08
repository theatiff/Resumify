import React from "react";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";

// small decorative resume shown in the hero
const MockResume = () => (
  <div className="relative mx-auto w-full max-w-sm">
    <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-primary/50" />
    <div className="relative rounded-3xl bg-white border border-base-300 shadow-2xl p-6 text-black">
      <p className="font-display text-2xl font-bold text-center">Atif Khan</p>
      <p className="text-[11px] text-center mt-1">atif@example.com • +91 93681 821xx</p>
      <p className="mt-4 text-[10px] font-bold tracking-widest border-b-2 border-black pb-0.5">SUMMARY</p>
      <div className="mt-2 space-y-1">
        <div className="h-1.5 rounded bg-black/70" />
        <div className="h-1.5 w-11/12 rounded bg-black/70" />
        <div className="h-1.5 w-9/12 rounded bg-black/70" />
      </div>
      <p className="mt-4 text-[10px] font-bold tracking-widest border-b-2 border-black pb-0.5">EXPERIENCE</p>
      <div className="mt-2 space-y-1">
        <div className="h-2 w-1/2 rounded bg-black" />
        <div className="h-1.5 rounded bg-black/70" />
        <div className="h-1.5 w-10/12 rounded bg-black/70" />
      </div>
      <p className="mt-4 text-[10px] font-bold tracking-widest border-b-2 border-black pb-0.5">SKILLS</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {["Java", "Spring Boot", "React", "MySQL"].map((s) => (
          <span key={s} className="rounded-full bg-primary/30 px-2.5 py-0.5 text-[10px]">{s}</span>
        ))}
      </div>
    </div>
  </div>
);

const LandingPage = () => {
  return (
    <div>
      {/* Home / Hero */}
      <section id="home" className="max-w-6xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h1 className="text-6xl sm:text-7xl font-extrabold text-secondary leading-none">
            Resum<span className="text-primary">ify</span>
          </h1>
          <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-secondary">
            Simplify Your Career Journey.
          </p>
          <p className="mt-6 text-lg text-[#6b5444] max-w-md">
            Every skill has a story, every journey has a path. Tell Resumify who you are, and let your story find its voice.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/generate-resume" state={{ reset: Date.now() }} className="btn btn-primary btn-lg rounded-full px-8 gap-2 shadow-lg shadow-primary/40">
              Create My Resume <FaArrowRight />
            </Link>
            <Link to="/#about" className="btn btn-lg btn-ghost rounded-full px-8 border border-secondary/30 text-secondary">
              Learn More
            </Link>
          </div>
        </div>
        <MockResume />
      </section>

      <About />
      <Services />
      <Contact />
    </div>
  );
};

export default LandingPage;

import React from "react";
import { FaRobot, FaPen, FaPalette, FaFilePdf } from "react-icons/fa";

const services = [
  { icon: <FaRobot />, title: "AI Resume Generation", text: "Write a short prompt and get a fully structured resume in seconds." },
  { icon: <FaPen />, title: "Easy Resume Editing", text: "Update skills, experience, projects and more with a simple edit form." },
  { icon: <FaPalette />, title: "Professional Templates", text: "Choose Classic Black or Light Blue and switch any time." },
  { icon: <FaFilePdf />, title: "PDF Download", text: "Download your finished resume as a clean, print-ready A4 PDF." },
];

function Services() {
  return (
    <section id="services" className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-primary font-semibold tracking-widest text-sm uppercase">Services</p>
        <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-secondary">What We Offer</h2>
        <p className="mt-4 text-[#6b5444]">Everything you need to go from a few lines of text to a job-ready resume.</p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 gap-6">
        {services.map((s) => (
          <div key={s.title} className="group flex gap-5 rounded-[2rem] bg-white border border-base-300 p-7 hover:bg-primary/15 hover:-translate-y-1 transition-all">
            <div className="grid place-items-center h-14 w-14 shrink-0 rounded-full bg-primary text-secondary text-xl">
              {s.icon}
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-secondary">{s.title}</h3>
              <p className="mt-1 text-sm text-[#6b5444]">{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;

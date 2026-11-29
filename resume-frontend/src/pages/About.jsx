import React from "react";

const points = [
  { n: "01", title: "Our Mission", text: "Make resume writing fast, simple and stress-free so everyone can show their skills with confidence." },
  { n: "02", title: "Our Vision", text: "A great first impression that never depends on your writing or design skills." },
  { n: "03", title: "You Stay In Control", text: "AI writes the first draft from your prompt. You edit every detail before downloading." },
];

function About() {
  return (
    <section id="about" className="bg-secondary text-white">
      <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2">
          <p className="text-primary font-semibold tracking-widest text-sm uppercase">About Us</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">About Resumify</h2>
          <p className="mt-5 text-[#e5dccd]">
            Resumify is an AI-powered resume builder for students, fresh graduates and working
            professionals. Describe yourself in a few lines and Resumify organizes your details
            into a clean, professional resume. The AI runs on your own machine, so your personal
            information stays with you.
          </p>
          <p className="mt-5 text-[#e5dccd]">"Your experience deserves to be seen, and your potential deserves the right opportunity."</p>
        </div>
        <div className="md:col-span-3 space-y-4">
          {points.map((p) => (
            <div key={p.n} className="flex gap-5 rounded-3xl bg-white/5 border border-white/10 p-6">
              <span className="font-display text-3xl font-bold text-primary">{p.n}</span>
              <div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-[#e5dccd]">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;

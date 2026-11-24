import React from "react";

// Change to your real email
const CONTACT_EMAIL = "thiatiff@gmail.com";

function Contact() {
  return (
    <section id="contact" className="px-4 pb-24">
      <div className="max-w-3xl mx-auto rounded-[2.5rem] bg-primary/25 border border-primary/40 p-10 sm:p-14 text-center">
        <p className="text-secondary/70 font-semibold tracking-widest text-sm uppercase">Contact Us</p>
        <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-secondary">Get in Touch</h2>
        <p className="mt-4 text-[#6b5444]">
          Questions, feedback or ideas? We would love to hear from you.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center items-start sm:items-center">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-4 rounded-full bg-white/70 pr-6 hover:bg-white transition-colors"
          >
            <span className="grid place-items-center h-11 w-11 rounded-full bg-secondary text-white font-semibold">
              @
            </span>
            <span className="font-semibold text-secondary break-all">{CONTACT_EMAIL}</span>
          </a>

        </div>
      </div>
    </section>
  );
}

export default Contact;

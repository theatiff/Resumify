import React, { forwardRef, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaPhone, FaEnvelope, FaGlobe, FaMapMarkerAlt } from "react-icons/fa";
import { normalizeResume, splitLines, splitTech, toUrl, toTel, groupSkills } from "../utils/resumeData";

// A4 page size in CSS pixels (96dpi) and inner padding - must match .resume-paper in index.css
const PAGE_W = 794;
const PAGE_H = 1122;
const PAD = 40;
const MIN_SCALE = 0.5;

const Section = ({ title, children }) => (
  <section className="r-section">
    <h2 className="r-heading">{title}</h2>
    {children}
  </section>
);

const Bullets = ({ text }) => {
  const lines = splitLines(text);
  if (lines.length === 0) return null;
  return (
    <ul className="r-bullets">
      {lines.map((l, i) => (
        <li key={i}>{l}</li>
      ))}
    </ul>
  );
};

// A link that always opens in a new tab
const Ext = ({ href, children, className, title }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className} title={title || href}>
    {children}
  </a>
);

const Resume = forwardRef(({ data = {}, template = "black" }, ref) => {
  const r = normalizeResume(data);
  const p = r.personalInformation;
  const tplClass = template === "blue" ? "tpl-blue" : "tpl-black";

  const innerRef = useRef(null);
  const holderRef = useRef(null);
  const [fit, setFit] = useState({ scale: 1, overflow: false });
  const [viewScale, setViewScale] = useState(1);

  // Shrink the text just enough so the whole resume fits on ONE A4 page.
  const fitToPage = useCallback(() => {
    const el = innerRef.current;
    if (!el) return;
    const availW = PAGE_W - PAD * 2;
    const availH = PAGE_H - PAD * 2;
    const heightAt = (sc) => {
      el.style.transform = "none";
      el.style.width = availW / sc + "px";
      return el.offsetHeight * sc;
    };
    let best = MIN_SCALE;
    if (heightAt(1) <= availH) {
      best = 1;
    } else {
      let lo = MIN_SCALE;
      let hi = 1;
      for (let i = 0; i < 14; i++) {
        const mid = (lo + hi) / 2;
        if (heightAt(mid) <= availH) {
          best = mid;
          lo = mid;
        } else {
          hi = mid;
        }
      }
    }
    const overflow = heightAt(best) > availH + 1;
    el.style.width = availW / best + "px";
    el.style.transformOrigin = "top left";
    el.style.transform = best < 1 ? `scale(${best})` : "none";
    setFit((prev) =>
      prev.scale === best && prev.overflow === overflow ? prev : { scale: best, overflow }
    );
  }, []);

  useLayoutEffect(() => {
    fitToPage();
  }, [data, template, fitToPage]);

  // re-fit once web fonts have loaded (they change text width)
  useEffect(() => {
    if (document.fonts?.ready) document.fonts.ready.then(fitToPage);
  }, [data, template, fitToPage]);

  // on small screens only the on-screen preview is shrunk (printing is unaffected)
  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;
    const update = () => setViewScale(Math.min(1, holder.clientWidth / PAGE_W));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(holder);
    return () => ro.disconnect();
  }, []);

  const linkedInUrl = toUrl(p.linkedIn, "linkedin");
  const gitHubUrl = toUrl(p.gitHub, "github");
  const portfolioUrl = toUrl(p.portfolio, "web");
  const telUrl = toTel(p.phoneNumber);

  // each contact item: icon, text and (when it is a valid address) a link
  const contacts = [
    p.phoneNumber && { icon: <FaPhone />, text: p.phoneNumber, href: telUrl, same: true },
    p.email && { icon: <FaEnvelope />, text: p.email, href: `mailto:${p.email}`, same: true },
    p.linkedIn && { icon: <FaLinkedin />, text: "LinkedIn", href: linkedInUrl },
    p.gitHub && { icon: <FaGithub />, text: "GitHub", href: gitHubUrl },
    p.portfolio && { icon: <FaGlobe />, text: "Portfolio", href: portfolioUrl },
    p.location && { icon: <FaMapMarkerAlt />, text: p.location },
  ].filter(Boolean);

  const skillRows = groupSkills(r.skills);
  const languages = r.languages.map((l) => l.name).filter(Boolean);
  const interests = r.interests.map((l) => l.name).filter(Boolean);
  const infoRows = [
    ...skillRows,
    languages.length > 0 && { label: "Languages", items: languages },
    interests.length > 0 && { label: "Interests", items: interests },
  ].filter(Boolean);

  const experience = r.experience.filter((e) => e.jobTitle || e.company);
  const projects = r.projects.filter((x) => x.title);
  const education = r.education.filter((e) => e.degree || e.university);
  const certs = r.certifications.filter((c) => c.title);
  const achievements = r.achievements.filter((a) => a.title);

  return (
    <div ref={holderRef} className="w-full">
      <div className="mx-auto" style={{ width: PAGE_W * viewScale, height: PAGE_H * viewScale }}>
        <div
          style={{
            width: PAGE_W,
            height: PAGE_H,
            transform: `scale(${viewScale})`,
            transformOrigin: "top left",
          }}
        >
          <div
            ref={ref}
            className={`resume-paper ${tplClass} rounded-xl shadow-xl border border-slate-200`}
          >
            <div ref={innerRef}>
              {/* Header */}
              <header>
                <h1 className="r-name">{p.fullName || "Your Name"}</h1>
                {p.headline && <p className="r-headline">{p.headline}</p>}
                {contacts.length > 0 && (
                  <div className="r-contact">
                    {contacts.map((c, i) => {
                      const inner = (
                        <>
                          <span style={{ fontSize: 12, display: "inline-flex" }}>{c.icon}</span>
                          {c.text}
                        </>
                      );
                      if (!c.href) return <span key={i}>{inner}</span>;
                      return c.href.startsWith("mailto:") || c.href.startsWith("tel:") ? (
                        <a key={i} href={c.href} title={c.href}>
                          {inner}
                        </a>
                      ) : (
                        <Ext key={i} href={c.href}>
                          {inner}
                        </Ext>
                      );
                    })}
                  </div>
                )}
              </header>

              {r.summary && (
                <Section title="Professional Summary">
                  <p>{r.summary}</p>
                </Section>
              )}

              {experience.length > 0 && (
                <Section title="Work Experience">
                  {experience.map((e, i) => (
                    <div key={i} className="r-entry">
                      <div className="r-row">
                        <h3 className="r-title">{e.jobTitle}</h3>
                        <span>{e.duration}</span>
                      </div>
                      {(e.company || e.location) && (
                        <div className="r-row r-it">
                          <span>{e.company}</span>
                          <span>{e.location}</span>
                        </div>
                      )}
                      <Bullets text={e.responsibility} />
                    </div>
                  ))}
                </Section>
              )}

              {projects.length > 0 && (
                <Section title="Projects">
                  {projects.map((x, i) => {
                    const url = toUrl(x.githubLink, "web");
                    const tech = splitTech(x.technologiesUsed);
                    return (
                      <div key={i} className="r-entry">
                        <div className="r-row" style={{ justifyContent: "flex-start", gap: 8 }}>
                          <h3 className="r-title">{x.title}</h3>
                          {x.githubLink && (
                            <>
                              <span>|</span>
                              {url ? (
                                <Ext href={url} className="r-linkicon">
                                  <FaGithub /> GitHub
                                </Ext>
                              ) : (
                                <span className="r-linkicon">
                                  <FaGithub /> {x.githubLink}
                                </span>
                              )}
                            </>
                          )}
                        </div>
                        {x.role && <div className="r-it">{x.role}</div>}
                        <Bullets text={x.description} />
                        {tech.length > 0 && (
                          <p className="r-tech">
                            <b>Technologies / Tools Used : </b>
                            {tech.join(", ")}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </Section>
              )}

              {infoRows.length > 0 && (
                <Section title="Skills">
                  <dl className="r-skills">
                    {infoRows.map((row) => (
                      <React.Fragment key={row.label}>
                        <dt>{row.label} :</dt>
                        <dd>{row.items.join(", ")}</dd>
                      </React.Fragment>
                    ))}
                  </dl>
                </Section>
              )}

              {education.length > 0 && (
                <Section title="Education">
                  {education.map((e, i) => (
                    <div key={i} className="r-entry">
                      <div className="r-row">
                        <h3 className="r-title">
                          {e.university || e.degree}
                          {e.university && e.location && (
                            <span style={{ fontWeight: 400, color: "#000" }}> | {e.location}</span>
                          )}
                        </h3>
                        <span>{e.graduationYear}</span>
                      </div>
                      {e.university && e.degree && <div className="r-it">{e.degree}</div>}
                    </div>
                  ))}
                </Section>
              )}

              {certs.length > 0 && (
                <Section title="Training / Certification">
                  <ul className="r-bullets">
                    {certs.map((c, i) => (
                      <li key={i}>
                        {[c.title, c.issuingOrganization, c.year].filter(Boolean).join(" | ")}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {achievements.length > 0 && (
                <Section title="Achievements">
                  <ul className="r-bullets">
                    {achievements.map((a, i) => (
                      <li key={i}>
                        <b>{a.title}</b>
                        {a.year && ` (${a.year})`}
                        {a.extraInformation && ` – ${a.extraInformation}`}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}
            </div>
          </div>
        </div>
      </div>

      {fit.overflow ? (
        <p className="mt-3 text-center text-xs text-error">
          This is a lot of content, even small text does not fit on one page. Please shorten a few
          sections using Edit Resume.
        </p>
      ) : fit.scale < 1 ? (
        <p className="mt-3 text-center text-xs text-[#8a7261]">
          Auto-fitted to one page (text size {Math.round(fit.scale * 100)}%).
        </p>
      ) : null}
    </div>
  );
});

Resume.displayName = "Resume";
export default Resume;

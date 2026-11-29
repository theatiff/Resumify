// Helpers that make sure resume data (from AI or from the edit form) always has the same shape.

const str = (v) => (v === null || v === undefined ? "" : String(v));

const toList = (v) => (Array.isArray(v) ? v : []);

export const normalizeResume = (d = {}) => {
  const p = d?.personalInformation ?? {};
  return {
    personalInformation: {
      fullName: str(p.fullName ?? d?.name),
      email: str(p.email ?? d?.email),
      phoneNumber: str(p.phoneNumber ?? p.phone ?? d?.phone),
      location: str(p.location),
      linkedIn: str(p.linkedIn ?? p.linkedin),
      gitHub: str(p.gitHub ?? p.github ?? d?.github),
      portfolio: str(p.portfolio),
      headline: str(p.headline ?? p.title ?? d?.headline),
    },
    summary: str(d?.summary),
    skills: toList(d?.skills).map((s) =>
      typeof s === "string"
        ? { category: "", title: s, level: "" }
        : {
            category: str(s?.category),
            title: str(s?.title ?? s?.name),
            level: str(s?.level),
          }
    ),
    experience: toList(d?.experience).map((e) =>
      typeof e === "string"
        ? { jobTitle: e, company: "", location: "", duration: "", responsibility: "" }
        : {
            jobTitle: str(e?.jobTitle ?? e?.title ?? e?.position),
            company: str(e?.company),
            location: str(e?.location),
            duration: str(e?.duration),
            responsibility: Array.isArray(e?.responsibility)
              ? e.responsibility.join("\n")
              : str(e?.responsibility),
          }
    ),
    education: toList(d?.education).map((e) => ({
      degree: str(e?.degree ?? e?.program),
      university: str(e?.university ?? e?.school),
      location: str(e?.location),
      graduationYear: str(e?.graduationYear ?? e?.year),
    })),
    certifications: toList(d?.certifications).map((c) => ({
      title: str(c?.title ?? c?.name),
      issuingOrganization: str(c?.issuingOrganization),
      year: str(c?.year),
    })),
    projects: toList(d?.projects).map((p2) => ({
      title: str(p2?.title),
      role: str(p2?.role),
      description: str(p2?.description),
      technologiesUsed: Array.isArray(p2?.technologiesUsed)
        ? p2.technologiesUsed.map(str).filter(Boolean).join(", ")
        : str(p2?.technologiesUsed),
      githubLink: str(p2?.githubLink),
    })),
    achievements: toList(d?.achievements).map((a) =>
      typeof a === "string"
        ? { title: a, year: "", extraInformation: "" }
        : {
            title: str(a?.title),
            year: str(a?.year),
            extraInformation: str(a?.extraInformation),
          }
    ),
    languages: toList(d?.languages).map((l) => ({ name: str(typeof l === "string" ? l : l?.name) })),
    interests: toList(d?.interests).map((i) => ({ name: str(typeof i === "string" ? i : i?.name) })),
  };
};

// Used by the Resume view: split "technologiesUsed" text into a clean array.
export const splitTech = (v) =>
  str(v)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

// Used by the Resume view: split a responsibility text into bullet lines.
export const splitLines = (v) =>
  str(v)
    .split(/\n|•/)
    .map((t) => t.replace(/^[-*\s]+/, "").trim())
    .filter(Boolean);

// Makes a clickable web address from what the user typed. Returns "" if it is not a usable link.
// kind: "github" | "linkedin" | "web"  (a bare username like "theatiff" is expanded for github/linkedin)
export const toUrl = (value, kind = "web") => {
  const u = str(value).trim();
  if (!u || !/[a-z0-9]/i.test(u)) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (/\s/.test(u)) return "";
  if (u.includes(".")) return "https://" + u.replace(/^\/+/, "");
  const name = u.replace(/^@/, "").replace(/^\/+/, "");
  if (kind === "github") return "https://github.com/" + name;
  if (kind === "linkedin") return "https://www.linkedin.com/in/" + name.replace(/^in\//, "");
  return "";
};

// phone number -> tel: link
export const toTel = (value) => {
  const digits = str(value).replace(/[^\d+]/g, "");
  return digits.length >= 6 ? "tel:" + digits : "";
};

// Groups skills by category for the Skills section: [{ label, items: ["Java", "SQL (Advanced)"] }]
export const groupSkills = (skills = []) => {
  const map = new Map();
  skills
    .filter((s) => s.title)
    .forEach((s) => {
      const key = s.category?.trim() || "";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(s.level ? `${s.title} (${s.level})` : s.title);
    });
  const rows = [];
  map.forEach((items, key) => rows.push({ label: key || "Skills", items }));
  // uncategorised skills go last
  rows.sort((a, b) => (a.label === "Skills") - (b.label === "Skills"));
  return rows;
};

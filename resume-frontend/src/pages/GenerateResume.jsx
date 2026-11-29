import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import toast from "react-hot-toast";
import { useForm, useFieldArray } from "react-hook-form";
import { useReactToPrint } from "react-to-print";
import {
  FaMagic,
  FaEraser,
  FaTrash,
  FaPlus,
  FaPen,
  FaDownload,
  FaArrowLeft,
  FaCheck,
  FaLightbulb,
} from "react-icons/fa";
import { generateResume } from "../api/ResumeService";
import Resume from "../components/Resume";
import TemplatePicker from "../components/TemplatePicker";
import { normalizeResume, splitTech } from "../utils/resumeData";

const STORE_KEY = "resumify:session";

const LOADING_STEPS = [
  "Reading your prompt",
  "Picking out your details",
  "Writing your summary",
  "Organizing skills and experience",
  "Formatting your resume",
];

// Full-screen "please wait" screen shown while the AI is working
const LoadingOverlay = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSeconds((v) => v + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const active = Math.min(Math.floor(seconds / 6), LOADING_STEPS.length - 1);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-secondary/90 backdrop-blur-sm px-4"
    >
      <div className="w-full max-w-md rounded-[2rem] bg-white p-8 text-center shadow-2xl">
        <span className="loading loading-spinner loading-lg text-primary" />
        <h2 className="mt-5 text-2xl font-bold text-secondary">Creating your resume...</h2>
        <p className="mt-2 text-sm text-[#6b5444]">
          Our AI is writing it now. You will be taken to your resume automatically.
        </p>

        <ul className="mt-6 space-y-2 text-left text-sm">
          {LOADING_STEPS.map((label, i) => (
            <li
              key={label}
              className={`flex items-center gap-3 ${
                i < active ? "text-secondary" : i === active ? "text-secondary font-semibold" : "text-[#b3a393]"
              }`}
            >
              <span
                className={`grid h-5 w-5 place-items-center rounded-full text-[11px] ${
                  i < active ? "bg-primary text-secondary" : i === active ? "border-2 border-primary" : "border border-base-300"
                }`}
              >
                {i < active ? "✓" : ""}
              </span>
              {label}
              {i === active && <span className="loading loading-dots loading-xs" />}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs text-[#8a7261]">
<<<<<<< HEAD
          {seconds}s elapsed. This usually takes a few seconds, but the first request after a quiet period can take up to a minute. Please do not close this page.
=======
          {seconds}s elapsed. This can take up to 1-2 minutes. Please do not close this page.
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
        </p>
      </div>
    </div>
  );
};

const EXAMPLE_PROMPT =
"My name is Atif Khan, an AI/ML Specialist and Full-Stack Developer from __, India. Email: Example@gmail.com, Phone: +91 93681 xxxxx, GitHub: github.com/theatiff. " +
"I have 1 year of experience as a Full-Stack Developer at a tech company (Jan 202x - Present), where I build REST APIs with Spring Boot and React dashboards. " +
"Skills: JavaScript, Spring Boot, React, MySQL, Git. B.Tech in Computer Science from a university, graduated in 2026. " +
"Project: Student Performance Prediction, Student-Performance-ML-Model. Languages: English, Hindi. Interests: Open-source development, chess.";

/* ---------- edit-form field definitions ---------- */
const SECTIONS = [
  {
    name: "skills",
    label: "Skills",
    single: "Skill",
    fields: [
      { key: "category", label: "Group (e.g. Programming, Databases, Tools)" },
      { key: "title", label: "Skill" },
      { key: "level", label: "Level (optional)" },
    ],
  },
  {
    name: "experience",
    label: "Experience",
    single: "Experience",
    fields: [
      { key: "jobTitle", label: "Job title" },
      { key: "company", label: "Company" },
      { key: "location", label: "Location" },
      { key: "duration", label: "Duration (e.g. Jan 2023 - Present)" },
      { key: "responsibility", label: "Responsibilities (one per line)", area: true },
    ],
  },
  {
    name: "education",
    label: "Education",
    single: "Education",
    fields: [
      { key: "degree", label: "Degree" },
      { key: "university", label: "University / School" },
      { key: "location", label: "Location" },
      { key: "graduationYear", label: "Graduation year" },
    ],
  },
  {
    name: "projects",
    label: "Projects",
    single: "Project",
    fields: [
      { key: "title", label: "Project title" },
      { key: "role", label: "Your role (e.g. Developer)" },
      { key: "description", label: "Description (one point per line)", area: true },
      { key: "technologiesUsed", label: "Technologies (comma separated)" },
      { key: "githubLink", label: "Project link (GitHub / website)" },
    ],
  },
  {
    name: "certifications",
    label: "Certifications",
    single: "Certification",
    fields: [
      { key: "title", label: "Certification" },
      { key: "issuingOrganization", label: "Issued by" },
      { key: "year", label: "Year" },
    ],
  },
  {
    name: "achievements",
    label: "Achievements",
    single: "Achievement",
    fields: [
      { key: "title", label: "Achievement" },
      { key: "year", label: "Year" },
      { key: "extraInformation", label: "Details", area: true },
    ],
  },
  {
    name: "languages",
    label: "Languages",
    single: "Language",
    fields: [{ key: "name", label: "Language" }],
  },
  {
    name: "interests",
    label: "Interests",
    single: "Interest",
    fields: [{ key: "name", label: "Interest" }],
  },
];

const inputCls =
  "input input-bordered w-full bg-white focus:input-primary rounded-xl";
const areaCls =
  "textarea textarea-bordered w-full bg-white focus:textarea-primary rounded-xl leading-relaxed";

const Field = ({ label, children }) => (
  <label className="form-control w-full">
    <span className="label-text text-sm font-medium text-[#6b5444] mb-1">{label}</span>
    {children}
  </label>
);

/* ---------- one repeatable group in the edit form ---------- */
const FieldArraySection = ({ section, control, register }) => {
  const { fields, append, remove } = useFieldArray({ control, name: section.name });
  const empty = Object.fromEntries(section.fields.map((f) => [f.key, ""]));
  const compact = section.fields.length === 1;

  return (
    <div className="rounded-2xl bg-white border border-base-300 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-secondary">{section.label}</h3>
        <button
          type="button"
          onClick={() => append(empty)}
          className="btn btn-sm btn-primary btn-outline rounded-full gap-1"
        >
          <FaPlus className="text-xs" /> Add {section.single}
        </button>
      </div>

      {fields.length === 0 && (
        <p className="text-sm text-[#cdbfae]">Nothing added yet.</p>
      )}

      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-4"}>
        {fields.map((field, index) => (
          <div
            key={field.id}
            className={
              compact
                ? "flex items-end gap-2"
                : "rounded-xl bg-base-200/60 border border-base-300 p-4"
            }
          >
            <div
              className={
                compact ? "flex-1" : "grid grid-cols-1 md:grid-cols-2 gap-3"
              }
            >
              {section.fields.map((f) => (
                <div key={f.key} className={f.area ? "md:col-span-2" : ""}>
                  <Field label={f.label}>
                    {f.area ? (
                      <textarea
                        rows={3}
                        {...register(`${section.name}.${index}.${f.key}`)}
                        className={areaCls}
                      />
                    ) : (
                      <input
                        {...register(`${section.name}.${index}.${f.key}`)}
                        className={inputCls}
                      />
                    )}
                  </Field>
                </div>
              ))}
            </div>
            <div className={compact ? "" : "mt-3 flex justify-end"}>
              <button
                type="button"
                onClick={() => remove(index)}
                className="btn btn-sm btn-ghost text-error rounded-full gap-1"
                aria-label={`Remove ${section.single}`}
              >
                <FaTrash className="text-xs" /> {compact ? "" : "Remove"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const loadSession = () => {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const GenerateResume = () => {
  const saved = useRef(loadSession()).current;

  const [data, setData] = useState(saved?.data ? normalizeResume(saved.data) : null);
  const [template, setTemplate] = useState(saved?.template || "black");
  const [view, setView] = useState(saved?.data ? "resume" : "prompt"); // prompt | resume | edit
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
<<<<<<< HEAD
  const [limitMessage, setLimitMessage] = useState(""); // shown when a daily limit is reached
=======
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f

  const resumeRef = useRef(null);
  const location = useLocation();

  const { register, handleSubmit, control, reset } = useForm({
    defaultValues: normalizeResume(saved?.data || {}),
  });

  // keep the resume when the visitor browses to another page and comes back
  useEffect(() => {
    try {
      if (data) sessionStorage.setItem(STORE_KEY, JSON.stringify({ data, template }));
    } catch {
      /* storage not available - ignore */
    }
  }, [data, template]);

  // Navbar "New Resume" button sends { reset: true }
  useEffect(() => {
    if (location.state?.reset) {
      try {
        sessionStorage.removeItem(STORE_KEY);
      } catch {
        /* ignore */
      }
      setData(null);
      setDescription("");
<<<<<<< HEAD
      setLimitMessage("");
=======
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
      setView("prompt");
    }
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps

  const printResume = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: `${data?.personalInformation?.fullName || "Resume"} - Resumify`,
  });

  const handlePrint = () => {
    printResume();
  };

  const handleGenerate = async () => {
    if (!description.trim()) {
      toast.error("Please write a few lines about yourself first.");
      return;
    }
    try {
      setLoading(true);
<<<<<<< HEAD
      setLimitMessage("");
=======
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
      const response = await generateResume(description);
      const newData = normalizeResume(response.data ?? response);
      setData(newData);
      reset(newData);
      setView("resume");
      window.scrollTo({ top: 0, behavior: "smooth" });

      if (response.source === "fallback") {
        toast(response.warning || "Built directly from your prompt (AI offline).", {
          icon: "⚠️",
          duration: 7000,
          position: "top-center",
        });
      } else {
<<<<<<< HEAD
        const left = response.remainingToday;
        toast.success(
          typeof left === "number"
            ? `Your resume is ready! You have ${left} free AI resume${left === 1 ? "" : "s"} left today.`
            : "Your resume is ready!",
          { position: "top-center", duration: 5000 }
        );
      }
    } catch (error) {
      console.error(error);
      if (error?.response?.status === 429) {
        // Daily limit reached (per visitor or for the whole site)
        const msg =
          error.response.data?.error ||
          "You have reached today's free limit for AI resumes. Please come back tomorrow.";
        setLimitMessage(msg);
        toast(msg, { icon: "⏳", duration: 8000, position: "top-center" });
      } else if (error?.response) {
        toast.error(error.response.data?.error || "Something went wrong. Please try again.");
      } else {
        toast.error(
          "Could not reach the server. It may be waking up - please wait a minute and try again."
        );
      }
=======
        toast.success("Your resume is ready!", { position: "top-center" });
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error?.response?.data?.error ||
          "Could not reach the server. Is the backend running on port 8080?"
      );
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
    } finally {
      setLoading(false);
    }
  };

  const openEditor = () => {
    reset(normalizeResume(data));
    setView("edit");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSave = (formValues) => {
    const cleaned = normalizeResume(formValues);
    cleaned.projects = cleaned.projects.map((p) => ({
      ...p,
      technologiesUsed: splitTech(p.technologiesUsed).join(", "),
    }));
    setData(cleaned);
    setView("resume");
    toast.success("Changes saved", { position: "top-center" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ================= PROMPT SCREEN ================= */
  const promptScreen = (
    <div className="w-full max-w-3xl">
      <div className="text-center mb-8">
        <span className="badge badge-primary badge-outline mb-3">Step 1 of 2</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-secondary">
          Tell us about yourself
        </h1>
        <p className="mt-3 text-[#6b5444]">
          Write your details in plain words. Resumify turns them into a complete,
          ready-to-edit resume.
        </p>
      </div>

      <div className="rounded-3xl bg-white border border-base-300 shadow-xl p-5 sm:p-8">
<<<<<<< HEAD
        {limitMessage && (
          <div role="alert" className="alert alert-warning mb-5 rounded-2xl text-sm">
            <span>
              <b>Daily limit reached.</b> {limitMessage}
            </span>
          </div>
        )}
=======
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold text-secondary">Your prompt</span>
          <button
            type="button"
            onClick={() => setDescription(EXAMPLE_PROMPT)}
            disabled={loading}
            className="btn btn-xs btn-ghost text-primary gap-1"
          >
            <FaLightbulb /> Use example
          </button>
        </div>
        <textarea
          disabled={loading}
          className="textarea textarea-bordered w-full h-52 resize-none rounded-2xl text-base leading-relaxed focus:textarea-primary"
          placeholder="e.g. My name is ..., email ..., phone ... I have ... years of experience as ... at ... Skills: ... Education: ... Projects: ..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <p className="text-xs text-[#8a7261] mt-2">
          Tip: include your name, email, phone, skills, experience, education and projects.
          Only the details you write are used - nothing is made up.
        </p>

        <div className="mt-6">
          <span className="font-semibold text-secondary block mb-2">Choose a template</span>
          <TemplatePicker value={template} onChange={setTemplate} />
        </div>

        <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="button"
            onClick={() => setDescription("")}
            disabled={loading || !description}
            className="btn btn-ghost rounded-full gap-2"
          >
            <FaEraser /> Clear
          </button>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="btn btn-primary btn-lg rounded-full px-8 gap-2 shadow-lg shadow-primary/40"
          >
            {loading ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <FaMagic />
            )}
            {loading ? "Generating..." : "Generate Resume"}
          </button>
        </div>
        {loading && (
          <p className="text-center text-sm text-[#8a7261] mt-4">
<<<<<<< HEAD
            Our AI is writing your resume. This usually takes a few seconds.
=======
            Our AI is writing your resume. This can take up to a minute or two.
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
          </p>
        )}
      </div>
    </div>
  );

  /* ================= RESUME SCREEN ================= */
  const resumeScreen = data && (
    <div className="w-full max-w-[860px]">
      <div className="text-center mb-6">
        <span className="badge badge-primary badge-outline mb-3">Step 2 of 2</span>
        <h1 className="text-3xl font-extrabold text-secondary">Your resume is ready</h1>
        <p className="mt-2 text-[#6b5444]">
          Pick a template, edit anything you like, then download it as a PDF.
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-base-300 p-4 mb-6 shadow-sm">
        <span className="font-semibold text-secondary block mb-2">Template</span>
        <TemplatePicker value={template} onChange={setTemplate} />
      </div>

      <Resume ref={resumeRef} data={data} template={template} />

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
        <button
          type="button"
          onClick={openEditor}
          className="btn btn-outline btn-primary rounded-full px-8 gap-2"
        >
          <FaPen /> Edit Resume
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="btn btn-primary rounded-full px-8 gap-2 shadow-lg shadow-primary/40"
        >
          <FaDownload /> Download PDF
        </button>
      </div>
      <p className="text-center text-xs text-[#8a7261] mt-3">
        In the print window choose <b>Destination → Save as PDF</b> (not “Microsoft Print to PDF”),
        so your LinkedIn, GitHub, portfolio, email and phone links stay clickable.
      </p>
    </div>
  );

  /* ================= EDIT SCREEN ================= */
  const editScreen = (
    <form onSubmit={handleSubmit(onSave)} className="w-full max-w-4xl space-y-5">
      <div className="text-center mb-4">
        <h1 className="text-3xl font-extrabold text-secondary">Edit your resume</h1>
        <p className="mt-2 text-[#6b5444]">Change anything, then save to see the updated resume.</p>
      </div>

      <div className="rounded-2xl bg-white border border-base-300 p-5 shadow-sm">
        <h3 className="text-lg font-bold text-secondary mb-3">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Field label="Full name">
            <input {...register("personalInformation.fullName")} className={inputCls} />
          </Field>
          <Field label="Title under your name (e.g. Full Stack Developer)">
            <input {...register("personalInformation.headline")} className={inputCls} />
          </Field>
          <Field label="Email">
            <input type="email" {...register("personalInformation.email")} className={inputCls} />
          </Field>
          <Field label="Phone number">
            <input type="tel" {...register("personalInformation.phoneNumber")} className={inputCls} />
          </Field>
          <Field label="Location">
            <input {...register("personalInformation.location")} className={inputCls} />
          </Field>
          <Field label="LinkedIn (link or username)">
            <input {...register("personalInformation.linkedIn")} className={inputCls} />
          </Field>
          <Field label="GitHub (link or username)">
            <input {...register("personalInformation.gitHub")} className={inputCls} />
          </Field>
          <Field label="Portfolio (website link)">
            <input {...register("personalInformation.portfolio")} className={inputCls} />
          </Field>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-base-300 p-5 shadow-sm">
        <h3 className="text-lg font-bold text-secondary mb-3">Professional Summary</h3>
        <textarea rows={4} {...register("summary")} className={areaCls} />
      </div>

      {SECTIONS.map((s) => (
        <FieldArraySection key={s.name} section={s} control={control} register={register} />
      ))}

      <div className="sticky bottom-4 z-10 flex justify-center gap-3 rounded-full bg-white/90 backdrop-blur border border-base-300 shadow-xl p-3">
        <button
          type="button"
          onClick={() => setView("resume")}
          className="btn btn-ghost rounded-full gap-2"
        >
          <FaArrowLeft /> Cancel
        </button>
        <button type="submit" className="btn btn-primary rounded-full px-8 gap-2">
          <FaCheck /> Save Changes
        </button>
      </div>
    </form>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-base-200 to-base-300 px-4 py-10 flex flex-col items-center">
      {loading && <LoadingOverlay />}
      {view === "prompt" && promptScreen}
      {view === "resume" && resumeScreen}
      {view === "edit" && editScreen}
    </div>
  );
};

export default GenerateResume;

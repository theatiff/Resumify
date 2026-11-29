#  RESUMIFY

**RESUMIFY** is an AI-powered resume builder that helps you create professional resumes using simple text prompts. Describe your education, skills, projects, and experience, and let AI generate a structured resume that you can review, edit, customize, and download as a PDF.

The application uses the **Google Gemini API (`gemini-2.5-flash`)**, called only from the Spring Boot backend, for AI-powered resume generation. It is deployed online with the backend on **Render** and the frontend on **Cloudflare Pages**.

## 📄 Project Overview

Create your resume without filling out every section manually. Simply describe your background, generate your resume, and customize it using the built-in resume editor.

Choose from available templates, update your information, and export your finished resume as an A4 PDF.

## ✨ Features

- 🤖 AI-powered resume generation using Google Gemini (`gemini-2.5-flash`).
- ✍️ Prompt-based resume creation.
- 📝 Built-in resume editor.
- 👤 Personal information management.
- 🎓 Education and qualification sections.
- 💼 Work experience and project sections.
- 🛠️ Skills and certifications management.
- 🏆 Achievements, languages, and interests sections.
- 🎨 Classic Black and Light Blue resume templates.
- 📄 Download resumes as PDF.
- 🔄 Java-based fallback resume generation.
- 📱 Responsive website design.
- 🔒 API key kept on the server (never in the frontend or GitHub).
- ⏳ Daily limits: 3 AI resumes per visitor and 20 for the whole site (editing and PDF download are unlimited).

##  Technologies Used

| Part | Technologies |
|---|---|
| Frontend | React 18, Vite 6 |
| Styling | Tailwind CSS, DaisyUI |
| UI and Forms | React Router, React Hook Form, React Icons |
| Backend | Java 21, Spring Boot 3.5 |
| Build Tool | Maven |
| API Communication | REST APIs, Axios |
| AI Integration | Google Gemini REST API (from the backend) |
| AI Model | gemini-2.5-flash |
| Hosting | Render (backend), Cloudflare Pages (frontend) |
| PDF Export | react-to-print, Browser Print |

##  Project Structure

```text
Resumify/
│
├── resume-backend/
│   ├── src/main/java/com/resume/backend/
│   │   ├── controller/
│   │   ├── service/
│   │   └── ...
│   │
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── resume_prompt.txt
│   │
│   ├── mvnw
│   └── pom.xml
│
├── resume-frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   │
│   ├── public/
│   └── package.json
│
├── render.yaml
└── README.md
```

##  Requirements

Install the following before running the project:

- Java 21 or newer
- Node.js 20+ and npm
- A free Gemini API key from https://aistudio.google.com/apikey
- Git (optional)

##  Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Resumify
```

### 2. Set Your Gemini API Key

Set the key as an environment variable (never put it in a file you commit):

**Windows (PowerShell):**

```powershell
$env:GEMINI_API_KEY="your-key-here"
```

**macOS / Linux:**

```bash
export GEMINI_API_KEY="your-key-here"
```

Without a key the website still works, but resumes are built by the Java fallback instead of the AI.

### 3. Start the Backend

**Windows:**

```powershell
cd resume-backend
.\mvnw.cmd spring-boot:run
```

**macOS / Linux:**

```bash
cd resume-backend
./mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Start the Frontend

Open another terminal:

```bash
cd resume-frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Keep the backend running while using AI resume generation. The frontend talks to `http://localhost:8080` unless `VITE_API_URL` is set (see `.env.example`).

## 📖 How to Use

1. Open the Resumify website.
2. Select **Create My Resume**.
3. Enter your education, skills, experience, and project details.
4. Submit your description to generate a resume.
5. Review the generated resume.
6. Choose **Classic Black** or **Light Blue**.
7. Select **Edit Resume** to make changes.
8. Save your changes.
9. Select **Download PDF**.
10. Choose **Save as PDF** in the browser print dialog.

##  AI Generation and Fallback

Resumify uses **Google Gemini (`gemini-2.5-flash`)** to generate structured resume content from the user's description. The request is made by the backend, never by the browser.

If Gemini is unavailable, no key is configured, times out, or returns an invalid response, the backend uses a Java-based fallback mechanism to create a basic resume from the information it can identify in the prompt.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/resume/generate` | Generate resume data (needs the `X-Visitor-Id` header, returns HTTP 429 when a daily limit is reached) |
| POST | `/api/v1/contact` | Handle contact messages |

##  Configuration

Backend settings are in `resume-backend/src/main/resources/application.properties`. Environment variables:

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Your Gemini API key (required for AI generation) |
| `CORS_ALLOWED_ORIGINS` | Frontend URL(s) allowed to call the API, e.g. `https://resumify.pages.dev` |
| `PORT` | Set automatically by Render (defaults to 8080 locally) |

Frontend (`resume-frontend`): `VITE_API_URL` = backend URL.

Limits (`application.properties`): `resumify.limit.per-visitor-daily=3`, `resumify.limit.global-daily=20`. Counters are kept in memory, reset every day (UTC by default) and also reset when the Render server restarts or sleeps.

##  Deployment

**Backend on Render**

1. Push the repo to GitHub, then in Render choose **New + > Blueprint** (uses `render.yaml`) or **New + > Web Service** with *Runtime: Docker*, *Root Directory: `resume-backend`*.
2. Add environment variables `GEMINI_API_KEY` and `CORS_ALLOWED_ORIGINS` (your Cloudflare Pages URL, no trailing slash).
3. Deploy and copy the URL, e.g. `https://resumify-backend.onrender.com`.

**Frontend on Cloudflare Pages**

1. Create a Pages project from the same repo: *Root directory* `resume-frontend`, *Build command* `npm run build`, *Output directory* `dist`.
2. Add the variable `VITE_API_URL` = your Render URL (no trailing slash) and set `NODE_VERSION` = `20`.
3. Deploy, then put the final `https://<name>.pages.dev` URL into `CORS_ALLOWED_ORIGINS` on Render.

Notes: Render's free plan sleeps after inactivity (the first request can take about a minute) and its disk is temporary, so `contact-messages.txt` is lost on restart. The Contact page uses an email link and does not depend on it.

##  Future Improvements

- Additional resume templates.
- Job-description-based resume customization.
- ATS compatibility checks.
- More resume customization options.

## 📜 License

Apache License 2.0 

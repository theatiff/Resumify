# Resumify
 
**Resumify** is an AI-powered resume builder. Describe your education, skills, projects and experience in plain words, and Resumify turns it into a structured resume that you can review, edit, change the template of, and download as a PDF.
 
AI generation uses the **Google Gemini API (`gemini-2.5-flash`)**. The API is called only from the Spring Boot backend, so the key is never exposed in the browser or on GitHub.
 
**Live demo:** https://myresumify.pages.dev
 
---
 
## Features
 
- AI resume generation from a simple text prompt (Google Gemini)
- Built-in resume editor (personal info, summary, skills, experience, education, projects, certifications, achievements, languages, interests)
- Classic Black and Light Blue resume templates
- Download as an A4 PDF (browser print, links stay clickable)
- Java-based fallback that builds a basic resume if the AI is unavailable
- Daily usage limits: 3 AI resumes per visitor and 20 for the whole site
- Editing and PDF download are always unlimited
- Responsive design
## Tech Stack
 
| Part | Technology |
|---|---|
| Frontend | React 18, Vite 6, Tailwind CSS, DaisyUI |
| Forms and routing | React Hook Form, React Router, React Icons |
| PDF export | react-to-print (browser print) |
| Backend | Java 21, Spring Boot 3.5, Maven |
| AI | Google Gemini REST API (`gemini-2.5-flash`) |
| Hosting | Render (backend, Docker) and Cloudflare Pages (frontend) |
 
## Project Structure
 
```text
Resumify/
├── resume-backend/
│   ├── src/main/java/com/resume/backend/
│   │   ├── config/        CorsConfig
│   │   ├── controller/    ResumeController, ContactController
│   │   └── service/       ResumeServiceImpl (Gemini), UsageLimitService,
│   │                      PromptResumeFallback, ContactService
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── resume_prompt.txt
│   ├── Dockerfile
│   └── pom.xml
│
├── resume-frontend/
│   ├── src/
│   │   ├── api/           ResumeService.js
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   ├── public/
│   ├── .env.example
│   └── package.json
│
├── render.yaml
└── README.md
```
 
## Run Locally
 
### Requirements
 
- Java 21 or newer
- Node.js 20 or newer, and npm
- A free Gemini API key from https://aistudio.google.com/apikey
### 1. Clone
 
```bash
git clone https://github.com/theatiff/Resumify.git
cd Resumify
```
 
### 2. Set your Gemini API key
 
Set it as an environment variable. Never put the key in a file you commit.
 
**Windows (PowerShell):**
 
```powershell
$env:GEMINI_API_KEY="your-key-here"
```
 
**macOS / Linux:**
 
```bash
export GEMINI_API_KEY="your-key-here"
```
 
Without a key the site still works, but resumes are built by the Java fallback instead of the AI.
 
### 3. Start the backend
 
Use the same terminal window where you set the key.
 
```bash
cd resume-backend
./mvnw spring-boot:run          # Windows: .\mvnw.cmd spring-boot:run
```
 
Backend: http://localhost:8080
 
### 4. Start the frontend
 
Open a second terminal:
 
```bash
cd resume-frontend
npm install
npm run dev
```
 
Frontend: http://localhost:5173
 
The frontend calls `http://localhost:8080` unless `VITE_API_URL` is set (see `resume-frontend/.env.example`).
 
## How to Use
 
1. Open Resumify and choose **Create My Resume**.
2. Write your details (name, email, phone, skills, experience, education, projects).
3. Pick a template and click **Generate Resume**.
4. Review the result and click **Edit Resume** to change anything.
5. Click **Download PDF** and choose **Save as PDF** in the print dialog.
## AI Generation, Limits and Fallback
 
- The backend sends your description to Gemini with the prompt in `resume_prompt.txt` and returns structured JSON.
- Gemini is asked to use only facts you wrote. Nothing is invented.
- If Gemini is unreachable, times out, returns invalid JSON, or no key is configured, the backend builds a basic resume from your prompt with the Java fallback and shows a notice.
- **Limits:** 3 AI resumes per visitor per day and 20 per day for the whole site. When a limit is reached the API returns HTTP 429 and the site shows a friendly message.
- Only successful AI generations are counted. Fallback results and errors are not.
- Visitors are identified by a random ID stored in the browser's `localStorage` and sent in the `X-Visitor-Id` header.
- Counters are kept in memory. They reset every day (UTC by default) and whenever the server restarts or wakes from sleep.
## API
 
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/resume/generate` | Generate resume data. Requires the `X-Visitor-Id` header. Returns 429 when a daily limit is reached. |
| POST | `/api/v1/contact` | Save a contact message |
 
Request body for `/generate`:
 
```json
{ "userDescription": "My name is ..., skills: ..." }
```
 
## Configuration
 
### Backend environment variables (Render)
 
| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | Yes | Your Gemini API key |
| `CORS_ALLOWED_ORIGINS` | Yes | Frontend URL(s) allowed to call the API, comma separated, no trailing slash. Example: `https://myresumify.pages.dev` |
| `PORT` | Automatic | Set by Render. Defaults to 8080 locally. |
 
### Frontend environment variable (Cloudflare Pages)
 
| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend URL, for example `https://your-service.onrender.com` (no trailing slash) |
 
### Settings in `application.properties`
 
```properties
gemini.model=gemini-2.5-flash
resumify.ai.timeout-seconds=60
resumify.ai.max-input-chars=8000
resumify.limit.per-visitor-daily=3
resumify.limit.global-daily=20
resumify.limit.zone=UTC
```
 
## Deployment
 
### Backend on Render
 
1. Push the repository to GitHub.
2. In Render choose **New + > Blueprint** (uses `render.yaml`), or **New + > Web Service** with *Runtime: Docker* and *Root Directory: `resume-backend`*.
3. Under **Environment**, add `GEMINI_API_KEY` and `CORS_ALLOWED_ORIGINS`.
4. Deploy and copy the service URL.
### Frontend on Cloudflare Pages
 
1. Create a Pages project from the same repository.
   - Root directory: `resume-frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
2. Under **Variables and secrets**, add `VITE_API_URL` as a **Text** variable (not Secret) with your Render URL. Set `NODE_VERSION` to `20`.
3. Redeploy. Vite reads `VITE_API_URL` at build time, so the site must be rebuilt after changing it.
4. Put the final `https://<name>.pages.dev` address into `CORS_ALLOWED_ORIGINS` on Render.
### Good to know
 
- Render's free plan sleeps when idle, so the first request after a quiet period can take about a minute.
- Render's free disk is temporary, so `contact-messages.txt` is lost on restart. The Contact page uses an email link and does not depend on it.
## Troubleshooting
 
| Problem | Likely cause and fix |
|---|---|
| "Could not reach the server" | `VITE_API_URL` is missing, set as a Secret, or the site was not redeployed after adding it. Or `CORS_ALLOWED_ORIGINS` on Render does not exactly match your site address. |
| "Resume was built directly from your prompt" | Gemini did not return a usable answer. Open the Render **Logs** and look for the line starting with `AI generation failed:`. A `400` or `403` usually means the API key is invalid or disabled. |
| First request is very slow | The free Render server is waking up. Wait a minute and try again. |
| "Daily limit reached" | The visitor or the whole site used its free resumes for today. Limits reset the next day. |
 
## Security
 
- Never commit your API key. Set it only in the Render dashboard or in your local shell.
- If a key is ever exposed, delete it in Google AI Studio and create a new one.
## Future Improvements
 
- Additional resume templates
- Job-description-based resume customization
- ATS compatibility checks
- More customization options
## License

 ## License

This project is licensed under the Apache License 2.0. You are free to use, modify, and distribute this project according to the license terms.

See the [LICENSE](LICENSE) and [NOTICE](NOTICE) files for details.

## Author

**Atif Khan**
Specialization in Artificial Intelligence and Machine Learning

## Find Me Online
For questions, suggestions, or feedback, feel free to connect with me.

* **Portfolio:** [Webspace](https://theatif.netlify.app/)
* **GitHub:** [Atif Khan](https://github.com/theatiff/)

## Disclaimer

 Resumify uses AI, which can make mistakes, so please review your resume before using it. Your text is sent to Google Gemini to generate it, so don't enter sensitive information.

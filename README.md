#  RESUMIFY

**RESUMIFY** is an AI-powered resume builder that helps you create professional resumes using simple text prompts. Describe your education, skills, projects, and experience, and let AI generate a structured resume that you can review, edit, customize, and download as a PDF.

The application uses **Ollama and DeepSeek-R1** for local AI-powered resume generation.

## 📄 Project Overview

Create your resume without filling out every section manually. Simply describe your background, generate your resume, and customize it using the built-in resume editor.

Choose from available templates, update your information, and export your finished resume as an A4 PDF.

## ✨ Features

- 🤖 AI-powered resume generation using DeepSeek-R1.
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
- 🔒 Local AI processing through Ollama.

##  Technologies Used

| Part | Technologies |
|---|---|
| Frontend | React 18, Vite 6 |
| Styling | Tailwind CSS, DaisyUI |
| UI and Forms | React Router, React Hook Form, React Icons |
| Backend | Java 24, Spring Boot 3.5 |
| Build Tool | Maven |
| API Communication | REST APIs, Axios |
| AI Integration | Spring AI, Ollama |
| AI Model | DeepSeek-R1 |
| PDF Export | react-to-print, Browser Print |

##  Project Structure

```text
Resumify/
│
├── resume-ai-backend/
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
├── resume_frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   │
│   ├── public/
│   └── package.json
│
└── README.md
```

##  Requirements

Install the following before running the project:

- Java 24
- Node.js and npm
- Ollama
- Git (optional)

##  Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Resumify
```

### 2. Set Up Ollama

Download the DeepSeek-R1 model:

```bash
ollama pull deepseek-r1:latest
```

Check the installed models:

```bash
ollama list
```

### 3. Start the Backend

**Windows:**

```powershell
cd resume-ai-backend
.\mvnw.cmd spring-boot:run
```

**macOS / Linux:**

```bash
cd resume-ai-backend
./mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Start the Frontend

Open another terminal:

```bash
cd resume_frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Keep the backend and Ollama running while using AI resume generation.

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

Resumify uses **DeepSeek-R1 through Ollama** to generate structured resume content from the user's description.

If Ollama is unavailable, times out, or returns an invalid response, the backend uses a Java-based fallback mechanism to create a basic resume from the information it can identify in the prompt.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/resume/generate` | Generate resume data |
| POST | `/api/v1/contact` | Handle contact messages |

##  Configuration

Backend configuration is available in:

```text
resume-ai-backend/src/main/resources/application.properties
```

Default settings:

```properties
server.port=8080
spring.ai.ollama.base-url=http://localhost:11434
spring.ai.ollama.chat.model=deepseek-r1:latest
spring.ai.mock=false
resumify.ai.timeout-seconds=240
```

##  Future Improvements

- Additional resume templates.
- Job-description-based resume customization.
- ATS compatibility checks.
- More resume customization options.

## 📜 License

Add your chosen project license here. Check the licenses of third-party libraries, fonts, icons, and other assets separately.

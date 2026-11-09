ww

# Resumify – Simplify Your Career Journey.

give small decription of repo that is ollama base  repo
AI-powered resume generator built using Ollama and DeepSeek-R1 to create professional, personalized resumes locally.


Pasted text(1).txt
Document
this my previous readme file
i want new according to my new resumify you have prject zip file


I checked both your previous README and the actual Resumify.zip project.

Your updated README now reflects the current version of Resumify instead of describing it as the older AI-Based Resume Generator.

What's updated
Resumify branding and project introduction.
Updated React + Spring Boot architecture.
Ollama integration with deepseek-r1:latest.
AI generation and Java-based fallback mechanism.
Resume editing dashboard.
Classic Black and Light Blue templates.
PDF download instructions.
API endpoints and configuration.
Complete installation and local setup instructions.
Project structure and technology stack.
Download your new README:

📄 
README_Resumify.md

One important detail: Your current project still uses Ollama locally. The README correctly documents that rather than claiming it uses Gemini or another hosted AI API. 


README_Resumify.md
Document
give text as i give
Here is the complete updated README in Markdown format, ready to copy and paste into your GitHub repository's README.md file.

Resumify
Simplify Your Career Journey.
Resumify is an AI-powered resume builder that turns a simple description of your education, skills, projects, and experience into a structured resume. You can review the result, edit every section, choose a template, and save the finished resume as a PDF.

The application uses DeepSeek-R1 through Ollama for local AI-powered resume generation. If Ollama is unavailable or the AI response cannot be processed, Resumify uses a built-in prompt-based fallback to create a basic resume from the information you provided.

Features
Prompt-Based Resume Generation: Describe your background in your own words instead of filling in every section from scratch.

AI-Powered Content: Generate structured resume content using DeepSeek-R1 running through Ollama.

Built-in Fallback: If Ollama is offline, times out, or returns an invalid response, the backend builds a basic resume from details it can identify in your prompt and displays a warning.

Resume Editor: Review and update personal information, summary, skills, experience, education, projects, certifications, achievements, languages, and interests.

Resume Templates: Choose between Classic Black and Light Blue.

PDF Export: Print or save the finished resume as an A4 PDF using the browser's Save as PDF option.

Responsive Website: Includes Home, About, Services, Contact, and resume-generation pages.

Technology Stack
Part	Technologies
Frontend	React 18, Vite 6, Tailwind CSS, DaisyUI
UI and Forms	React Router, React Hook Form, React Icons, React Hot Toast
PDF Export	react-to-print and browser print dialog
Backend	Java 24, Spring Boot 3.5, Maven
API Communication	REST APIs, Axios
AI Integration	Spring AI, Ollama, DeepSeek-R1
Fallback Generation	Java-based prompt parsing
Project Structure
Resumify/
├── resume-ai-backend/
│   ├── src/main/java/com/resume/backend/
│   │   ├── controller/
│   │   ├── service/
│   │   └── ...
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── resume_prompt.txt
│   ├── mvnw
│   └── pom.xml
│
├── resume_frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   ├── public/
│   └── package.json
│
└── README.md
Requirements
Install the following before running the project:

Java 24

Node.js and npm

Ollama

Git (optional, for cloning the repository)

Run Locally
1. Clone the Repository
git clone <your-repository-url>
cd Resumify
2. Set Up Ollama
Install Ollama and download the model:

ollama pull deepseek-r1:latest
Make sure the Ollama service is running.

You can check downloaded models using:

ollama list
The backend is configured to use:

http://localhost:11434
Model:

deepseek-r1:latest
These settings are available in resume-ai-backend/src/main/resources/application.properties.

3. Start the Backend
Open a terminal in the project folder and run:

Windows:

cd resume-ai-backend
.\mvnw.cmd spring-boot:run
macOS / Linux:

cd resume-ai-backend
./mvnw spring-boot:run
The backend starts at:

http://localhost:8080
4. Start the Frontend
Open a second terminal:

cd resume_frontend
npm install
npm run dev
Vite will show the local frontend address in the terminal.

Default development address:

http://localhost:5173
Keep the backend and Ollama running while using AI resume generation.

How to Use Resumify
Open the Resumify website.

Go to Create My Resume.

Enter a description of your education, skills, experience, projects, and other relevant details.

Submit the prompt and wait for the resume to be generated.

Review the resume and select Classic Black or Light Blue.

Select Edit Resume to update or add information.

Save your changes and select Download PDF.

In the browser print dialog, choose Save as PDF.

Review the generated content before using the resume. Add or correct any details that the model missed or misunderstood.

AI Generation and Fallback
The backend sends the user's description to the DeepSeek-R1 model through Ollama. The model is asked to return structured resume data, which the frontend displays in the resume preview and editor.

If AI generation is unavailable, Resumify does not simply stop. Its Java fallback attempts to identify details such as the user's name, email, phone number, links, skills, degree, years of experience, languages, and interests from the original prompt.

It uses the information it can identify to create a basic resume and returns a warning that AI generation was not used.

The fallback is limited compared with AI generation. For a better result, keep Ollama running and provide a clear, detailed prompt.

API Endpoints
Method	Endpoint	Purpose
POST	/api/v1/resume/generate	Generates resume data from the user's description.
POST	/api/v1/contact	Backend contact endpoint for validating and handling contact messages.
The frontend sends resume-generation requests to the backend.

Default API base URL:

http://localhost:8080
To use a different backend URL, create a .env file inside resume_frontend:

VITE_API_URL=http://localhost:8080
Change the value to your deployed backend URL when needed, then rebuild the frontend.

Configuration
The main backend settings are in:

resume-ai-backend/src/main/resources/application.properties
Relevant settings:

server.port=8080
spring.ai.ollama.base-url=http://localhost:11434
spring.ai.ollama.chat.model=deepseek-r1:latest
spring.ai.mock=false
resumify.ai.timeout-seconds=240
spring.ai.ollama.base-url sets the Ollama server address.

spring.ai.ollama.chat.model sets the model name.

spring.ai.mock is a testing option. Set it to true to skip AI and use the prompt-based fallback.

resumify.ai.timeout-seconds controls how long the backend waits for AI generation.

Notes
Ollama and the selected model must be available to the backend for AI-powered generation.

DeepSeek-R1 can take time to respond, depending on your hardware and model size.

The fallback can produce a basic resume, but it does not provide the same content generation as the AI model.

PDF export uses the browser print dialog. Select Save as PDF for the exported file.

The application does not require a hosted AI API for its current Ollama configuration.

Future Improvements
Possible areas for future development include:

Additional resume templates.

Job-description-based resume tailoring.

ATS checks.

More resume customization options.

License
Add your chosen project license here. Check the licenses of third-party libraries, fonts, icons, and other assets separately.

just give me my previou reafme file after upgrade i

Worked for 12s

README.md
Document




Resumify
Simplify Your Career Journey.
Resumify is an AI-powered resume builder that turns a simple description of your education, skills, projects, and experience into a structured resume. You can review the result, edit every section, choose a template, and save the finished resume as a PDF.

The application uses DeepSeek-R1 through Ollama for local AI-powered resume generation. If Ollama is unavailable or the AI response cannot be processed, Resumify uses a built-in prompt-based fallback to create a basic resume from the information you provided.

Features
Prompt-based resume generation: Describe your background in your own words instead of filling in every section from scratch.
AI-powered content: Generate structured resume content using DeepSeek-R1 running through Ollama.
Built-in fallback: If Ollama is offline, times out, or returns an invalid response, the backend builds a basic resume from details it can identify in your prompt and displays a warning.
Resume editor: Review and update personal information, summary, skills, experience, education, projects, certifications, achievements, languages, and interests.
Resume templates: Choose between Classic Black and Light Blue.
PDF export: Print or save the finished resume as an A4 PDF. Use the browser's Save as PDF option.
Responsive website: Includes Home, About, Services, Contact, and resume-generation pages.
Technology Stack
Part	Technologies
Frontend	React 18, Vite 6, Tailwind CSS, DaisyUI
UI and forms	React Router, React Hook Form, React Icons, React Hot Toast
PDF export	react-to-print and the browser print dialog
Backend	Java 24, Spring Boot 3.5, Maven
API communication	REST APIs, Axios
AI integration	Spring AI, Ollama, DeepSeek-R1
Fallback generation	Java-based prompt parsing
Project Structure
Resumify/
├── resume-ai-backend/
│   ├── src/main/java/com/resume/backend/
│   │   ├── controller/
│   │   ├── service/
│   │   └── ...
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── resume_prompt.txt
│   ├── mvnw
│   └── pom.xml
│
├── resume_frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   ├── public/
│   └── package.json
│
└── README.md
Requirements
Install the following before running the project:

Java 24
Node.js and npm
Ollama
Git (optional, for cloning the repository)
Run Locally
1. Clone the repository
git clone <your-repository-url>
cd Resumify
2. Set up Ollama
Install Ollama, then download the model:

ollama pull deepseek-r1:latest
Make sure the Ollama service is running. You can check downloaded models with:

ollama list
The backend is configured to use:

http://localhost:11434
and the model:

deepseek-r1:latest
These settings are in resume-ai-backend/src/main/resources/application.properties.

3. Start the backend
Open a terminal in the project folder and run:

Windows:

cd resume-ai-backend
.\mvnw.cmd spring-boot:run
macOS / Linux:

cd resume-ai-backend
./mvnw spring-boot:run
The backend starts at:

http://localhost:8080
4. Start the frontend
Open a second terminal:

cd resume_frontend
npm install
npm run dev
Vite will show the local frontend address in the terminal. The default development address is:

http://localhost:5173
Keep the backend and Ollama running while using AI resume generation.

How to Use Resumify
Open the Resumify website.
Go to Create My Resume.
Enter a description of your education, skills, experience, projects, and other relevant details.
Submit the prompt and wait for the resume to be generated.
Review the resume and select Classic Black or Light Blue.
Select Edit Resume to update or add information.
Save your changes and select Download PDF.
In the browser print dialog, choose Save as PDF.
Review the generated content before using the resume. Add or correct any details that the model missed or misunderstood.

AI Generation and Fallback
The backend sends the user's description to the DeepSeek-R1 model through Ollama. The model is asked to return structured resume data, which the frontend displays in the resume preview and editor.

If AI generation is unavailable, Resumify does not simply stop. Its Java fallback attempts to identify details such as the user's name, email, phone number, links, skills, degree, years of experience, languages, and interests from the original prompt. It uses the information it can identify to create a basic resume and returns a warning that AI generation was not used.

The fallback is limited compared with AI generation. For a better result, keep Ollama running and provide a clear, detailed prompt.

API Endpoints
Method	Endpoint	Purpose
POST	/api/v1/resume/generate	Generates resume data from the user's description.
POST	/api/v1/contact	Backend contact endpoint for validating and handling contact messages.
The frontend sends resume-generation requests to the backend. By default, its API base URL is http://localhost:8080.

To use a different backend URL, create a .env file inside resume_frontend:

VITE_API_URL=http://localhost:8080
Change the value to your deployed backend URL when needed, then rebuild the frontend.

Configuration
The main backend settings are in:

resume-ai-backend/src/main/resources/application.properties
Relevant settings:

server.port=8080
spring.ai.ollama.base-url=http://localhost:11434
spring.ai.ollama.chat.model=deepseek-r1:latest
spring.ai.mock=false
resumify.ai.timeout-seconds=240
spring.ai.ollama.base-url sets the Ollama server address.
spring.ai.ollama.chat.model sets the model name.
spring.ai.mock is a testing option. Set it to true to skip AI and use the prompt-based fallback.
resumify.ai.timeout-seconds controls how long the backend waits for AI generation.
Notes
Ollama and the selected model must be available to the backend for AI-powered generation.
DeepSeek-R1 can take time to respond, depending on your hardware and the model size.
The fallback can produce a basic resume, but it does not provide the same content generation as the AI model.
PDF export uses the browser print dialog. Select Save as PDF for the exported file.
The application does not require a hosted AI API for its current Ollama configuration.
Future Improvements
Possible areas for future development include additional resume templates, job-description-based resume tailoring, ATS checks, and more resume customization options.

License
Add your chosen project license here. Check the licenses of third-party libraries, fonts, icons, and other assets separately.

⋮⋮⋮⋮⋮⋮⋮⋮

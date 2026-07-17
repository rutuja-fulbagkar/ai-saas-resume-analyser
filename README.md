# ai-saas-resume-analyser
Description :
Build a lightweight AI Resume Analyzer SaaS using:
Node.js
Express.js
MongoDB (Mongoose)
The goal is to allow users to upload resumes, analyze them using AI, and receive professional feedback such as ATS score, resume improvements, and interview tips.
 

## Environment Variables Setup

1. Create a `.env` file in the root of your project.

2. Add the following environment variables in the `.env` file with your own values:
   
PORT=8000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

JWT_EXPIRES_IN=1h

EMAIL_USERNAME=your_email@example.com

EMAIL_PASSWORD=your_email_password

FRONTEND_URL=http://localhost:5173

#############################################################


# Running the app locally
Backend : npm run server
Frontend : npm run dev
# or
yarn dev

#Open your browser at http://localhost:5173 to view the app.

////////////////////////////// Assumptions and decisions ///////////////////////////////
✅ Authentication APIs
✅ User CRUD
✅ JWT Authentication
✅ Role-based authorization
✅ MVC architecture

Development Roadmap:
Build in vertical slices so every phase results in a usable product:

1.Resume Management: Upload, validation, storage, versioning, archive/delete, downloads.
2.Text Extraction & Processing: Multi-format parsing, processing status, extracted text storage.
3.AI Analysis: ATS scoring, content review, grammar, keyword extraction, HR red flags, structured JSON reports.
4.Resume Enhancement: AI rewrite, original vs enhanced comparison, accept/reject changes, export.
5.Dashboard & Reports: User analytics, history, progress over time, score trends.
6.Subscription & Payments: Usage limits, plan management, payment integration, feature gating.
7.Career Platform Features: Cover letters, job matching, interview preparation, LinkedIn optimization, AI career coach.

This architecture is the kind of design you'd expect from a production SaaS . It is modular, supports future expansion, cleanly separates responsibilities, and gives you excellent material to discuss in senior full-stack interviews because every module has a clear business purpose, scalability path, and monetization strategy.
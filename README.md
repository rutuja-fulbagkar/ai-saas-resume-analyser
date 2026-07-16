# ai-saas-resume-analyser
Description :
Build a lightweight AI Resume Analyzer SaaS using:
Node.js
Express.js
MongoDB (Mongoose)
Existing MVC project structure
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
 
 

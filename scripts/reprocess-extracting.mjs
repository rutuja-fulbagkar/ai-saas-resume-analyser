import dotenv from 'dotenv';
dotenv.config();

import connectDB from '../config/db.js';
import Resume from '../models/resume/Resume.js';
import { analyzeResumeText } from '../services/resume/analysis.service.js';

const run = async () => {
  await connectDB();

  const ids = process.argv.slice(2);
  let resumes = [];

  if (ids.length) {
    resumes = await Resume.find({ _id: { $in: ids }, isDeleted: false });
  } else {
    resumes = await Resume.find({ uploadStatus: 'extracting', isDeleted: false });
  }

  if (!resumes.length) {
    console.log('No resumes to reprocess.');
    process.exit(0);
  }

  for (const r of resumes) {
    try {
      console.log('Reprocessing resume', r._id.toString());
      // If a resume is stuck in 'extracting', reset to 'uploaded' so analyzeResumeText will run.
      if (r.uploadStatus === 'extracting') {
        r.uploadStatus = 'uploaded';
        await r.save();
      }

      const res = await analyzeResumeText({ userId: r.user.toString(), resumeId: r._id.toString() });
      console.log('Result:', res);
    } catch (err) {
      console.error('Failed processing', r._id.toString(), err?.message || err);
    }
  }

  process.exit(0);
};

run();

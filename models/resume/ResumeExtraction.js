import mongoose from 'mongoose';

const resumeExtractionSchema = new mongoose.Schema(
  {
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      required: true,
      unique: true,
    },
    text: {
      type: String,
      default: '',
    },
    pages: {
      type: Number,
      default: 0,
    },
    language: {
      type: String,
      default: 'en',
    },
    wordCount: {
      type: Number,
      default: 0,
    },
    fileType: {
      type: String,
      default: '',
    },
    parser: {
      type: String,
      default: 'unknown',
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model('ResumeExtraction', resumeExtractionSchema);

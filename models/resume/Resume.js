import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      default: "My Resume",
    },

    originalFileName: {
      type: String,
      required: true,
    },

    storedFileName: {
      type: String,
      required: true,
    },

    fileUrl: {
      type: String,
      required: true,
    },

    fileType: {
      type: String,
      enum: ["pdf", "doc", "docx", "txt", "rtf", "odt", "html", "md"],
      required: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
    },

    extractedText: {
      type: String,
      default: "",
    },

    language: {
      type: String,
      default: "en",
    },

    uploadStatus: {
      type: String,
      enum: ["uploaded", "extracting", "extracted", "analyzing", "completed", "failed"],
      default: "uploaded",
    },
    version: {
      type: Number,
      default: 1,
    },

    isLatest: {
      type: Boolean,
      default: true,
    },

    storageProvider: {
      type: String,
      enum: ["cloudinary", "local"],
      default: "cloudinary",
    },

    storageKey: {
      type: String,
      default: "",
    },

    checksum: {
      type: String,
      index: true,
    },

    analysisStatus: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },

    analysis: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ResumeAnalysis",
      default: null,
    },

    isArchived: {
      type: Boolean,
      default: false,
    },

    isFavorite: {
      type: Boolean,
      default: false,
    },

    downloadCount: {
      type: Number,
      default: 0,
    },

    lastDownloadedAt: {
      type: Date,
      default: null,
    },

    metadata: {
      pageCount: Number,
      wordCount: Number,
      parserVersion: String,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Resume", resumeSchema);

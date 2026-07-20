import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Resume from "../../models/resume/Resume.js";
import "../../models/resume/ResumeAnalysis.js";
import { createStorageService } from "../storage/StorageServiceFactory.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allowedExtensions = [".pdf", ".doc", ".docx", ".txt", ".rtf", ".odt", ".html", ".md"];
const allowedMimeTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/rtf",
  "application/vnd.oasis.opendocument.text",
  "text/html",
  "text/markdown",
  "application/markdown",
];

const uploadDir = path.resolve(__dirname, "../../uploads/resumes");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

export const getFileExtension = (fileName = "") => {
  return path.extname(fileName).toLowerCase();
};

export const isSupportedFileType = (file) => {
  const ext = getFileExtension(file?.originalname || "");
  const mimeType = file?.mimetype || "";
  return allowedExtensions.includes(ext) && allowedMimeTypes.includes(mimeType);
};

export const generateChecksum = (buffer) => {
  return crypto.createHash("sha256").update(buffer).digest("hex");
};

export const buildResumeQueryOptions = ({ userId, query = {} }) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const filter = { user: userId, isDeleted: false };

  if (query.status) {
    filter.uploadStatus = query.status;
  }

  if (query.favorite !== undefined) {
    const favoriteValue = String(query.favorite).toLowerCase();
    filter.isFavorite = favoriteValue === "true";
  }

  if (query.archived !== undefined) {
    const archivedValue = String(query.archived).toLowerCase();
    filter.isArchived = archivedValue === "true";
  }

  const search = query.search?.trim();
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { originalFileName: { $regex: search, $options: "i" } },
      { extractedText: { $regex: search, $options: "i" } },
    ];
  }

  const sort = query.sort === "date" ? { createdAt: -1 } : { createdAt: -1 };

  return {
    page,
    limit,
    sort,
    filter,
    skip: (page - 1) * limit,
  };
};

export const listResumes = async ({ userId, query = {} }) => {
  const options = buildResumeQueryOptions({ userId, query });

  const total = await Resume.countDocuments(options.filter);
  const resumes = await Resume.find(options.filter)
    .sort(options.sort)
    .skip(options.skip)
    .limit(options.limit)
    .lean();

  return {
    resumes,
    pagination: {
      total,
      page: options.page,
      limit: options.limit,
      totalPages: Math.max(1, Math.ceil(total / options.limit)),
    },
  };
};

export const getResumeById = async ({ userId, resumeId }) => {
  if (!resumeId) {
    const error = new Error("Resume ID is required.");
    error.statusCode = 400;
    throw error;
  }

  const resume = await Resume.findOne({ _id: resumeId, user: userId, isDeleted: false })
    .populate({ path: 'analysis', model: 'ResumeAnalysis' })
    .lean();

  if (!resume) {
    const error = new Error("Resume not found.");
    error.statusCode = 404;
    throw error;
  }

  return {
    id: resume._id,
    title: resume.title,
    originalFileName: resume.originalFileName,
    fileUrl: resume.fileUrl,
    fileType: resume.fileType,
    mimeType: resume.mimeType,
    fileSize: resume.fileSize,
    extractedText: resume.extractedText || "",
    analysis: resume.analysis || null,
    atsScore: resume.analysis?.atsScore || null,
    createdAt: resume.createdAt,
    aiVersion: resume.metadata?.parserVersion || "v1",
    processingStatus: resume.analysisStatus || resume.uploadStatus,
    uploadStatus: resume.uploadStatus,
    version: resume.version,
    isArchived: resume.isArchived,
    isFavorite: resume.isFavorite || false,
  };
};

export const uploadResume = async ({ userId, file, title }) => {
  if (!file) {
    const error = new Error("No file uploaded.");
    error.statusCode = 400;
    throw error;
  }

  if (!file.buffer && !file.path) {
    const error = new Error("Empty file upload.");
    error.statusCode = 400;
    throw error;
  }

  const extension = getFileExtension(file.originalname);
  if (!extension || !allowedExtensions.includes(extension)) {
    const error = new Error("Unsupported file format.");
    error.statusCode = 400;
    throw error;
  }

  const mimeType = file.mimetype || "";
  if (!allowedMimeTypes.includes(mimeType)) {
    const error = new Error("Unsupported mime type.");
    error.statusCode = 400;
    throw error;
  }

  if (file.size > 10 * 1024 * 1024) {
    const error = new Error("File size exceeds 10 MB limit.");
    error.statusCode = 400;
    throw error;
  }

  // TODO: add virus scan integration here.
  // TODO: add OCR processing hook here.

  const checksum = generateChecksum(file.buffer || fs.readFileSync(file.path));

  const existingResume = await Resume.findOne({ user: userId, checksum, isDeleted: false });
  if (existingResume) {
    const error = new Error("Resume already uploaded.");
    error.statusCode = 409;
    throw error;
  }

  const latestResume = await Resume.findOne({ user: userId, isLatest: true, isDeleted: false }).sort({ createdAt: -1 });
  const nextVersion = latestResume ? latestResume.version + 1 : 1;

  const storageService = createStorageService();
  const storageResult = await storageService.upload(file, { userId, title, checksum });

  const resume = await Resume.create({
    user: userId,
    title: title || file.originalname || "My Resume",
    originalFileName: file.originalname,
    storedFileName: storageResult.filename,
    fileUrl: storageResult.fileUrl,
    fileType: extension.slice(1),
    mimeType,
    fileSize: file.size,
    version: nextVersion,
    isLatest: true,
    storageProvider: storageResult.provider,
    storageKey: storageResult.storageKey,
    checksum,
    analysisStatus: "pending",
    metadata: {
      parserVersion: "v1",
    },
  });

  if (latestResume) {
    latestResume.isLatest = false;
    await latestResume.save();
  }

  return {
    id: resume._id,
    version: resume.version,
    title: resume.title,
    fileUrl: resume.fileUrl,
    storageProvider: resume.storageProvider,
    uploadStatus: resume.uploadStatus,
  };
};
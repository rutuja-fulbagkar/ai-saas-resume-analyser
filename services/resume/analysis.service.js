import fs from 'fs';
import path from 'path';
import { load } from 'cheerio';
import mammoth from 'mammoth';
import Resume from '../../models/resume/Resume.js';
import ResumeExtraction from '../../models/resume/ResumeExtraction.js';

const extractTextFromFile = async ({ filePath, fileType }) => {
  const extension = (fileType || '').toLowerCase();

  if (extension === 'pdf') {
    const pdfModule = await import('pdf-parse');
    const pdfExport = pdfModule.default?.pdf || pdfModule.pdf || pdfModule.PDFParse || pdfModule.PDFParse || pdfModule.default || pdfModule;
    const buffer = fs.readFileSync(filePath);

    // If the module exposes a PDFParse class, instantiate and call getText()
    if (pdfExport && typeof pdfExport === 'function' && pdfExport.prototype && typeof pdfExport.prototype.getText === 'function') {
      const parser = new pdfExport({ data: buffer });
      const textResult = await parser.getText();
      return (textResult && textResult.text) || '';
    }

    // Fallback: if export is a function (legacy API), call it with the buffer
    if (typeof pdfExport === 'function') {
      const data = await pdfExport(buffer);
      return data.text || '';
    }

    throw new Error('pdf-parse parse function not found');
  }

  if (extension === 'docx') {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value || '';
  }

  if (extension === 'html') {
    const html = fs.readFileSync(filePath, 'utf8');
    const $ = load(html);
    return $('body').text().replace(/\s+/g, ' ').trim();
  }

  if (extension === 'txt' || extension === 'md' || extension === 'rtf' || extension === 'odt') {
    return fs.readFileSync(filePath, 'utf8');
  }

  return fs.readFileSync(filePath, 'utf8');
};

export const analyzeResumeText = async ({ userId, resumeId }) => {
  if (!resumeId) {
    const error = new Error('Resume ID is required.');
    error.statusCode = 400;
    throw error;
  }

  const resume = await Resume.findOne({ _id: resumeId, user: userId, isDeleted: false });
  if (!resume) {
    const error = new Error('Resume not found.');
    error.statusCode = 404;
    throw error;
  }

  if (resume.isArchived) {
    const error = new Error('Cannot analyze an archived resume.');
    error.statusCode = 409;
    throw error;
  }

  if (resume.uploadStatus === 'extracting') {
    return {
      status: 'processing',
      processingStatus: 'extracting',
      resumeId: resume._id,
      message: 'Resume extraction is already in progress.',
    };
  }

  if (resume.uploadStatus === 'extracted' && resume.extractedText) {
    return {
      status: 'success',
      processingStatus: 'extracted',
      wordCount: resume.extractedText.split(/\s+/).filter(Boolean).length,
      resumeId: resume._id,
      message: 'Resume text already extracted.',
    };
  }

  resume.uploadStatus = 'extracting';
  await resume.save();

  const filePath = path.resolve(process.cwd(), 'uploads', 'resumes', resume.storedFileName);
  if (!fs.existsSync(filePath)) {
    resume.uploadStatus = 'failed';
    await resume.save();
    const error = new Error('Resume file not found on disk.');
    error.statusCode = 404;
    throw error;
  }

  const extractedText = await extractTextFromFile({ filePath, fileType: resume.fileType });
  const wordCount = extractedText.split(/\s+/).filter(Boolean).length;

  await ResumeExtraction.findOneAndUpdate(
    { resume: resume._id },
    {
      resume: resume._id,
      text: extractedText,
      pages: 1,
      language: resume.language || 'en',
      wordCount,
      fileType: resume.fileType,
      parser: resume.fileType === 'txt' ? 'fs-read-file' : 'text-parser',
    },
    { upsert: true, new: true },
  );

  resume.extractedText = extractedText;
  resume.uploadStatus = 'extracted';
  resume.analysisStatus = 'completed';
  await resume.save();

  return {
    status: 'success',
    processingStatus: 'extracted',
    wordCount,
    resumeId: resume._id,
  };
};

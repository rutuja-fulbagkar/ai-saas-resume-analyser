import express from 'express';
import { requireSignIn } from '../../middlewares/authMiddleware/auth.js';
import uploadResumeMiddleware from '../../middlewares/uploadResume.js';
import { getAllResumes, getResumeDetails, uploadResume } from '../../controllers/resume/resumeController.js';

const router = express.Router();

router.get('/all', requireSignIn, getAllResumes);
router.get('/:id', requireSignIn, getResumeDetails);
router.post('/upload', requireSignIn, uploadResumeMiddleware, uploadResume);

export default router;



// POST /api/v1/resume/upload : What was added
// Resume upload controller following the existing MVC pattern
// Authenticated route protected with the current auth middleware
// Upload middleware with:
// file type validation
// extension validation
// size validation
// empty-file handling
// Strategy-based storage abstraction:
// CloudinaryStorage
// LocalStorage
// StorageService base class
// StorageServiceFactory for dependency injection
// Resume persistence using the existing Resume model
// Duplicate detection using SHA-256 checksum
// Versioning logic for newer uploads
// Fallback storage to /uploads/resumes when Cloudinary fails
// Notes
// I left TODO comments for future virus scan and OCR hooks.


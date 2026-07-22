import express from 'express';
import { requireSignIn } from '../../middlewares/authMiddleware/auth.js';
import uploadResumeMiddleware from '../../middlewares/uploadResume.js';
import {
  archiveResume,
  duplicateResume,
  favoriteResume,
  getAllResumes,
  getResumeDetails,
  permanentDeleteResume,
  recoverResume,
  renameResume,
  restoreResume,
  softDeleteResume,
  uploadResume,
  getResumeVersions,
} from '../../controllers/resume/resumeController.js';
import { analyzeResume } from '../../controllers/resume/analysis/analysis.controller.js';

const router = express.Router();

router.get('/all', requireSignIn, getAllResumes);
router.patch('/:id/rename', requireSignIn, renameResume);
router.patch('/:id/archive', requireSignIn, archiveResume);
router.patch('/:id/restore', requireSignIn, restoreResume);
router.delete('/:id', requireSignIn, softDeleteResume);
router.delete('/:id/permanent', requireSignIn, permanentDeleteResume);
router.patch('/:id/recover', requireSignIn, recoverResume);
router.patch('/:id/favorite', requireSignIn, favoriteResume);
router.post('/:id/duplicate', requireSignIn, duplicateResume);
router.get('/:id/versions', requireSignIn, getResumeVersions);
router.post('/:resumeId/analyze', requireSignIn, analyzeResume);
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


import {
  archiveResume as archiveResumeService,
  duplicateResume as duplicateResumeService,
  favoriteResume as favoriteResumeService,
  getResumeById,
  getResumeVersions as getResumeVersionsService,
  listResumes,
  permanentDeleteResume as permanentDeleteResumeService,
  recoverResume as recoverResumeService,
  renameResume as renameResumeService,
  restoreResume as restoreResumeService,
  softDeleteResume as softDeleteResumeService,
  uploadResume as uploadResumeService,
} from '../../services/resume/resume.service.js';

export const uploadResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded.' });
    }

    const result = await uploadResumeService({
      userId: req.user.id ,
      file: req.file,
      title: req.body?.title,
    });

    return res.status(201).json({
      success: true,
      message: 'Resume uploaded successfully',
      data: result,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || 'Resume upload failed.',
    });
  }
};

export const getAllResumes = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await listResumes({
      userId: req.user.id,
      query: req.query,
    });

    return res.status(200).json({
      success: true,
      message: 'Resumes fetched successfully',
      data: result.resumes,
      pagination: result.pagination,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || 'Failed to fetch resumes.',
    });
  }
};

export const getResumeDetails = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await getResumeById({
      userId: req.user.id,
      resumeId: req.params.id,
    });

    return res.status(200).json({
      success: true,
      message: 'Resume details fetched successfully',
      data: result,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || 'Failed to fetch resume details.',
    });
  }
};

export const renameResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await renameResumeService({
      userId: req.user.id,
      resumeId: req.params.id,
      title: req.body?.title,
    });

    return res.status(200).json({ success: true, message: 'Resume renamed successfully', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to rename resume.' });
  }
};

export const archiveResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await archiveResumeService({ userId: req.user.id, resumeId: req.params.id });
    return res.status(200).json({ success: true, message: 'Resume archived successfully', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to archive resume.' });
  }
};

export const restoreResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await restoreResumeService({ userId: req.user.id, resumeId: req.params.id });
    return res.status(200).json({ success: true, message: 'Resume restored successfully', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to restore resume.' });
  }
};

export const softDeleteResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await softDeleteResumeService({ userId: req.user.id, resumeId: req.params.id });
    return res.status(200).json({ success: true, message: 'Resume deleted successfully', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to delete resume.' });
  }
};

export const permanentDeleteResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await permanentDeleteResumeService({ userId: req.user.id, resumeId: req.params.id });
    return res.status(200).json({ success: true, message: 'Resume permanently deleted', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to permanently delete resume.' });
  }
};

export const recoverResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await recoverResumeService({ userId: req.user.id, resumeId: req.params.id });
    return res.status(200).json({ success: true, message: 'Resume recovered successfully', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to recover resume.' });
  }
};

export const favoriteResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await favoriteResumeService({
      userId: req.user.id,
      resumeId: req.params.id,
      favorite: req.body?.favorite,
    });

    return res.status(200).json({ success: true, message: 'Favorite status updated', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to update favorite status.' });
  }
};

export const duplicateResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await duplicateResumeService({
      userId: req.user.id,
      resumeId: req.params.id,
      title: req.body?.title,
    });

    return res.status(201).json({ success: true, message: 'Resume duplicated successfully', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to duplicate resume.' });
  }
};

export const getResumeVersions = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await getResumeVersionsService({ userId: req.user.id, resumeId: req.params.id });
    return res.status(200).json({ success: true, message: 'Resume versions fetched successfully', data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message || 'Failed to fetch resume versions.' });
  }
};

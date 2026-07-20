import { getResumeById, listResumes, uploadResume as uploadResumeService } from '../../services/resume/resume.service.js';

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

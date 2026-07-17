import { uploadResume as uploadResumeService } from '../../services/resume/resume.service.js';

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

import { analyzeResumeText } from '../../../services/resume/analysis.service.js';

export const analyzeResume = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized.' });
    }

    const result = await analyzeResumeText({
      userId: req.user.id,
      resumeId: req.params.resumeId,
    });

    return res.status(200).json({
      success: true,
      message: 'Resume analysis pipeline completed successfully',
      data: result,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || 'Resume analysis failed.',
    });
  }
};

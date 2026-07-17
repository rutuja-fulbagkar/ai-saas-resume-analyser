const API_SUPPORTED_VERSION = ['v1'];

const validateApiVersion = (req, res, next) => {
  const version = req.params.version;

  if (!version || !API_SUPPORTED_VERSION.includes(version)) {
    return res.status(404).json({
      success: false,
      message: 'Unsupported API version.',
    });
  }

  next();
};

export default validateApiVersion;

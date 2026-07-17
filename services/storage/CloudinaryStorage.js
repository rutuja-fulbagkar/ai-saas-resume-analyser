import { v2 as cloudinary } from 'cloudinary';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import StorageService from './StorageService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fallbackDir = path.resolve(__dirname, '../../uploads/resumes');
if (!fs.existsSync(fallbackDir)) {
  fs.mkdirSync(fallbackDir, { recursive: true });
}

class CloudinaryStorage extends StorageService {
  constructor() {
    super();
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      throw new Error('Cloudinary credentials are not configured.');
    }

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  async upload(file, meta) {
    const filePath = file.path || path.join(fallbackDir, `${Date.now()}-${file.originalname}`);

    try {
      const result = await cloudinary.uploader.upload(filePath, {
        resource_type: 'auto',
        public_id: `resumes/${meta.userId}/${Date.now()}-${path.basename(file.originalname, path.extname(file.originalname))}`,
        folder: 'resumes',
      });

      return {
        provider: 'cloudinary',
        fileUrl: result.secure_url,
        storageKey: result.public_id,
        filename: path.basename(file.originalname),
      };
    } catch (error) {
      const fallbackFileName = `${Date.now()}-${file.originalname}`;
      const fallbackPath = path.join(fallbackDir, fallbackFileName);
      fs.copyFileSync(filePath, fallbackPath);

      return {
        provider: 'local',
        fileUrl: `/uploads/resumes/${fallbackFileName}`,
        storageKey: fallbackFileName,
        filename: fallbackFileName,
      };
    }
  }
}

export default CloudinaryStorage;

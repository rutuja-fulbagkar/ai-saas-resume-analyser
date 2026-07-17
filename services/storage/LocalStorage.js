import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import StorageService from './StorageService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.resolve(__dirname, '../../uploads/resumes');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

class LocalStorage extends StorageService {
  async upload(file, _meta) {
    const filename = `${Date.now()}-${file.originalname}`;
    const destination = path.join(uploadDir, filename);

    if (file.buffer) {
      fs.writeFileSync(destination, file.buffer);
    } else if (file.path) {
      fs.copyFileSync(file.path, destination);
    }

    return {
      provider: 'local',
      fileUrl: `/uploads/resumes/${filename}`,
      storageKey: filename,
      filename,
    };
  }
}

export default LocalStorage;

import CloudinaryStorage from './CloudinaryStorage.js';
import LocalStorage from './LocalStorage.js';

export const createStorageService = () => {
  try {
    return new CloudinaryStorage();
  } catch (error) {
    return new LocalStorage();
  }
};

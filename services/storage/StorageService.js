class StorageService {
  async upload(_file, _meta) {
    throw new Error("StorageService.upload must be implemented by a concrete storage provider.");
  }
}

export default StorageService;

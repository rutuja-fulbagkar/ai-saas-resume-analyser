import test from 'node:test';
import assert from 'node:assert/strict';
import { isSupportedFileType, getFileExtension } from '../services/resume/resume.service.js';

test('detects supported file extensions and mime types', () => {
  assert.equal(getFileExtension('my-resume.pdf'), '.pdf');
  assert.equal(isSupportedFileType({ originalname: 'my-resume.pdf', mimetype: 'application/pdf' }), true);
  assert.equal(isSupportedFileType({ originalname: 'my-resume.exe', mimetype: 'application/pdf' }), false);
});

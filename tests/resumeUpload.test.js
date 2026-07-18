import test from 'node:test';
import assert from 'node:assert/strict';
import { isSupportedFileType, getFileExtension, buildResumeQueryOptions } from '../services/resume/resume.service.js';

test('detects supported file extensions and mime types', () => {
  assert.equal(getFileExtension('my-resume.pdf'), '.pdf');
  assert.equal(isSupportedFileType({ originalname: 'my-resume.pdf', mimetype: 'application/pdf' }), true);
  assert.equal(isSupportedFileType({ originalname: 'my-resume.exe', mimetype: 'application/pdf' }), false);
});

test('buildResumeQueryOptions applies pagination and filters for listing resumes', () => {
  const options = buildResumeQueryOptions({
    userId: 'user-123',
    query: {
      page: '2',
      limit: '5',
      sort: 'date',
      status: 'completed',
      search: 'developer',
      favorite: 'false',
      archived: 'true',
    },
  });

  assert.equal(options.page, 2);
  assert.equal(options.limit, 5);
  assert.deepEqual(options.sort, { createdAt: -1 });
  assert.equal(options.filter.user, 'user-123');
  assert.equal(options.filter.uploadStatus, 'completed');
  assert.equal(options.filter.isDeleted, false);
  assert.equal(options.filter.isFavorite, false);
  assert.equal(options.filter.isArchived, true);
  assert.equal(options.filter.$or[0].title.$regex, 'developer');
});

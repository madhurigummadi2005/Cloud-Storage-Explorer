const express = require('express');
const router = express.Router();
const {
  uploadFiles,
  getFiles,
  getFile,
  downloadFile,
  deleteFile,
  getStats,
} = require('../controllers/fileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(protect);

router.get('/stats', getStats);
router.get('/download/:id', downloadFile);
router.route('/').get(getFiles).post(upload.array('files', 20), uploadFiles);
router.route('/:id').get(getFile).delete(deleteFile);

module.exports = router;

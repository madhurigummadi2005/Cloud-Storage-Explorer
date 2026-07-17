const File = require('../models/File');
const { uploadToS3, generatePresignedUrl, deleteFromS3 } = require('../utils/s3Utils');

// @desc    Upload files
// @route   POST /api/files/upload
const uploadFiles = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    const uploadedFiles = await Promise.all(
      req.files.map(async (file) => {
        const { storedName, s3Url, s3Key, fileType, mimeType } = await uploadToS3(
          file,
          req.user._id
        );

        return File.create({
          userId: req.user._id,
          originalName: file.originalname,
          storedName,
          s3Url,
          s3Key,
          fileSize: file.size,
          fileType,
          mimeType,
        });
      })
    );

    res.status(201).json({ success: true, files: uploadedFiles });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all files for user
// @route   GET /api/files
const getFiles = async (req, res, next) => {
  try {
    const { search, type, sort = 'newest' } = req.query;

    const query = { userId: req.user._id };

    if (search) {
      query.originalName = { $regex: search, $options: 'i' };
    }

    if (type && type !== 'all') {
      query.fileType = type;
    }

    const sortOptions = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      size: { fileSize: -1 },
      name: { originalName: 1 },
    };

    const files = await File.find(query).sort(sortOptions[sort] || { createdAt: -1 });

    res.json({ success: true, files });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single file
// @route   GET /api/files/:id
const getFile = async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, userId: req.user._id });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    const presignedUrl = await generatePresignedUrl(file.s3Key);
    res.json({ success: true, file, presignedUrl });
  } catch (error) {
    next(error);
  }
};

// @desc    Download file (generate presigned URL)
// @route   GET /api/files/download/:id
const downloadFile = async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, userId: req.user._id });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    const presignedUrl = await generatePresignedUrl(file.s3Key, 300);
    res.json({ success: true, downloadUrl: presignedUrl, fileName: file.originalName });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete file
// @route   DELETE /api/files/:id
const deleteFile = async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, userId: req.user._id });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    await deleteFromS3(file.s3Key);
    await File.deleteOne({ _id: file._id });

    res.json({ success: true, message: 'File deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard stats
// @route   GET /api/files/stats
const getStats = async (req, res, next) => {
  try {
    const files = await File.find({ userId: req.user._id });

    const stats = {
      totalFiles: files.length,
      totalStorage: files.reduce((acc, f) => acc + f.fileSize, 0),
      images: files.filter((f) => f.fileType === 'image').length,
      documents: files.filter((f) => ['pdf', 'word', 'excel', 'powerpoint'].includes(f.fileType)).length,
      videos: files.filter((f) => f.fileType === 'video').length,
      audio: files.filter((f) => f.fileType === 'audio').length,
      others: files.filter((f) => f.fileType === 'other').length,
      recentFiles: files
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
    };

    res.json({ success: true, stats });
  } catch (error) {
    next(error);
  }
};

module.exports = { uploadFiles, getFiles, getFile, downloadFile, deleteFile, getStats };

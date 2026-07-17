import React, { useState } from 'react';
import { MdDownload, MdDelete, MdVisibility } from 'react-icons/md';
import { formatFileSize, formatDate, getFileColor, truncateFileName } from '../utils/fileUtils';
import { downloadFile, deleteFile } from '../services/fileService';
import toast from 'react-hot-toast';
import FilePreviewModal from './FilePreviewModal';

const FileCard = ({ file, onDeleted }) => {
  const [deleting, setDeleting] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const handleDownload = async () => {
    try {
      const { data } = await downloadFile(file._id);
      const a = document.createElement('a');
      a.href = data.downloadUrl;
      a.download = data.fileName;
      a.click();
      toast.success('Download started');
    } catch {
      toast.error('Download failed');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${file.originalName}"?`)) return;
    setDeleting(true);
    try {
      await deleteFile(file._id);
      toast.success('File deleted');
      onDeleted(file._id);
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleting(false);
    }
  };

  const canPreview = file.fileType === 'image' || file.mimeType === 'application/pdf';

  return (
    <>
      <div className="glass-card p-4 hover:border-white/20 transition-all duration-300 group hover:scale-[1.02] animate-slide-up">
        {/* File type banner */}
        <div className={`h-28 bg-gradient-to-br ${getFileColor(file.fileType)} rounded-xl flex items-center justify-center mb-4 relative overflow-hidden`}>
          {file.fileType === 'image' ? (
            <img
              src={file.s3Url}
              alt={file.originalName}
              className="w-full h-full object-cover rounded-xl"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          ) : (
            <span className="text-4xl">
              {file.fileType === 'pdf' ? '📄' : file.fileType === 'word' ? '📝' : file.fileType === 'excel' ? '📊' : file.fileType === 'video' ? '🎬' : file.fileType === 'audio' ? '🎵' : '📁'}
            </span>
          )}
          {/* Hover actions overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl flex items-center justify-center gap-2">
            {canPreview && (
              <button onClick={() => setPreviewOpen(true)} className="p-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors">
                <MdVisibility className="text-lg" />
              </button>
            )}
            <button onClick={handleDownload} className="p-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors">
              <MdDownload className="text-lg" />
            </button>
            <button onClick={handleDelete} disabled={deleting} className="p-2 bg-red-500/40 hover:bg-red-500/60 rounded-lg text-white transition-colors">
              <MdDelete className="text-lg" />
            </button>
          </div>
        </div>

        <p className="text-white text-sm font-medium truncate" title={file.originalName}>
          {truncateFileName(file.originalName)}
        </p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-gray-500 text-xs">{formatFileSize(file.fileSize)}</span>
          <span className="text-gray-500 text-xs">{formatDate(file.createdAt)}</span>
        </div>
      </div>

      {previewOpen && (
        <FilePreviewModal file={file} onClose={() => setPreviewOpen(false)} />
      )}
    </>
  );
};

export default FileCard;

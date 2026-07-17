import React, { useState } from 'react';
import { MdDownload, MdDelete, MdVisibility } from 'react-icons/md';
import { formatFileSize, formatDate, getFileColor, truncateFileName } from '../utils/fileUtils';
import { downloadFile, deleteFile } from '../services/fileService';
import toast from 'react-hot-toast';
import FilePreviewModal from './FilePreviewModal';

const FileRow = ({ file, onDeleted }) => {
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
      <tr className="border-b border-white/5 hover:bg-white/5 transition-colors group">
        <td className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 bg-gradient-to-br ${getFileColor(file.fileType)} rounded-lg flex items-center justify-center text-lg flex-shrink-0`}>
              {file.fileType === 'image' ? '🖼️' : file.fileType === 'pdf' ? '📄' : file.fileType === 'word' ? '📝' : file.fileType === 'excel' ? '📊' : file.fileType === 'video' ? '🎬' : file.fileType === 'audio' ? '🎵' : '📁'}
            </div>
            <span className="text-white text-sm font-medium" title={file.originalName}>
              {truncateFileName(file.originalName, 35)}
            </span>
          </div>
        </td>
        <td className="px-4 py-3 text-gray-400 text-sm capitalize">{file.fileType}</td>
        <td className="px-4 py-3 text-gray-400 text-sm">{formatFileSize(file.fileSize)}</td>
        <td className="px-4 py-3 text-gray-400 text-sm">{formatDate(file.createdAt)}</td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {canPreview && (
              <button onClick={() => setPreviewOpen(true)} className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                <MdVisibility className="text-base" />
              </button>
            )}
            <button onClick={handleDownload} className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-violet-400 transition-colors">
              <MdDownload className="text-base" />
            </button>
            <button onClick={handleDelete} disabled={deleting} className="p-1.5 hover:bg-red-500/20 rounded-lg text-gray-400 hover:text-red-400 transition-colors">
              <MdDelete className="text-base" />
            </button>
          </div>
        </td>
      </tr>

      {previewOpen && (
        <FilePreviewModal file={file} onClose={() => setPreviewOpen(false)} />
      )}
    </>
  );
};

export default FileRow;

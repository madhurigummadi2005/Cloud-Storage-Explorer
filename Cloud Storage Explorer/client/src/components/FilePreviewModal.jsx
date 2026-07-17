import React, { useEffect, useState } from 'react';
import { MdClose, MdDownload } from 'react-icons/md';
import { getFile, downloadFile } from '../services/fileService';
import toast from 'react-hot-toast';

const FilePreviewModal = ({ file, onClose }) => {
  const [presignedUrl, setPresignedUrl] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUrl = async () => {
      try {
        const { data } = await getFile(file._id);
        setPresignedUrl(data.presignedUrl);
      } catch {
        toast.error('Failed to load preview');
        onClose();
      } finally {
        setLoading(false);
      }
    };
    fetchUrl();

    // Close on Escape
    const handleKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [file._id, onClose]);

  const handleDownload = async () => {
    try {
      const { data } = await downloadFile(file._id);
      const a = document.createElement('a');
      a.href = data.downloadUrl;
      a.download = data.fileName;
      a.click();
    } catch {
      toast.error('Download failed');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="bg-gray-900 border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <p className="text-white font-medium truncate max-w-md">{file.originalName}</p>
          <div className="flex items-center gap-2">
            <button onClick={handleDownload} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
              <MdDownload className="text-lg" />
            </button>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
              <MdClose className="text-lg" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 flex items-center justify-center min-h-[400px]">
          {loading ? (
            <div className="w-10 h-10 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
          ) : file.fileType === 'image' ? (
            <img src={presignedUrl} alt={file.originalName} className="max-w-full max-h-[70vh] object-contain rounded-xl" />
          ) : file.mimeType === 'application/pdf' ? (
            <iframe src={presignedUrl} title={file.originalName} className="w-full h-[70vh] rounded-xl border-0" />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default FilePreviewModal;

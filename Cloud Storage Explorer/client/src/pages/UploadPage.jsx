import React, { useState, useRef, useCallback } from 'react';
import { MdCloudUpload, MdClose, MdCheckCircle, MdError } from 'react-icons/md';
import { uploadFiles } from '../services/fileService';
import { formatFileSize } from '../utils/fileUtils';
import toast from 'react-hot-toast';

const MAX_SIZE = 50 * 1024 * 1024;

const UploadPage = () => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef();

  const addFiles = useCallback((newFiles) => {
    const valid = Array.from(newFiles).filter((f) => {
      if (f.size > MAX_SIZE) {
        toast.error(`${f.name} exceeds 50MB limit`);
        return false;
      }
      return true;
    });

    setFiles((prev) => {
      const existing = new Set(prev.map((f) => f.name + f.size));
      return [...prev, ...valid.filter((f) => !existing.has(f.name + f.size)).map((f) => ({ file: f, status: 'pending' }))];
    });
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    addFiles(e.dataTransfer.files);
  }, [addFiles]);

  const handleDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const handleDragLeave = () => setDragOver(false);

  const removeFile = (index) => setFiles((prev) => prev.filter((_, i) => i !== index));

  const handleUpload = async () => {
    if (files.length === 0) return toast.error('Please select files to upload');

    const formData = new FormData();
    files.forEach(({ file }) => formData.append('files', file));

    setUploading(true);
    setProgress(0);

    try {
      await uploadFiles(formData, (e) => {
        setProgress(Math.round((e.loaded * 100) / e.total));
      });
      toast.success(`${files.length} file${files.length > 1 ? 's' : ''} uploaded successfully!`);
      setFiles([]);
      setProgress(0);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-white text-2xl font-bold">Upload Files</h1>
        <p className="text-gray-400 text-sm mt-1">Drag & drop or browse files. Max 50MB per file.</p>
      </div>

      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
          dragOver
            ? 'border-violet-500 bg-violet-500/10 scale-[1.01]'
            : 'border-white/10 hover:border-violet-500/50 hover:bg-white/5'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
        <div className={`w-16 h-16 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 ${dragOver ? 'scale-110' : ''}`}>
          <MdCloudUpload className="text-white text-3xl" />
        </div>
        <p className="text-white font-semibold text-lg mb-1">
          {dragOver ? 'Drop files here' : 'Drag & drop files here'}
        </p>
        <p className="text-gray-400 text-sm">or click to browse</p>
        <p className="text-gray-600 text-xs mt-3">
          Supports images, PDF, Word, Excel, video, audio and more
        </p>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-white font-medium">{files.length} file{files.length > 1 ? 's' : ''} selected</h3>
            <button onClick={() => setFiles([])} className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
              Clear all
            </button>
          </div>

          {files.map(({ file, status }, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500/30 to-indigo-500/30 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                {file.type.startsWith('image/') ? '🖼️' : file.type === 'application/pdf' ? '📄' : file.type.startsWith('video/') ? '🎬' : file.type.startsWith('audio/') ? '🎵' : '📁'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{file.name}</p>
                <p className="text-gray-500 text-xs">{formatFileSize(file.size)}</p>
              </div>
              {status === 'done' ? (
                <MdCheckCircle className="text-green-400 text-xl flex-shrink-0" />
              ) : status === 'error' ? (
                <MdError className="text-red-400 text-xl flex-shrink-0" />
              ) : (
                <button onClick={() => removeFile(index)} className="text-gray-500 hover:text-red-400 transition-colors flex-shrink-0">
                  <MdClose className="text-lg" />
                </button>
              )}
            </div>
          ))}

          {/* Progress Bar */}
          {uploading && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">Uploading...</span>
                <span className="text-violet-400 text-sm font-medium">{progress}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={uploading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 mt-2"
          >
            {uploading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Uploading {progress}%
              </>
            ) : (
              <>
                <MdCloudUpload className="text-lg" />
                Upload {files.length} File{files.length > 1 ? 's' : ''}
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadPage;

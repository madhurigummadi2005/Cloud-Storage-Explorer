import React, { useState, useEffect, useCallback } from 'react';
import { MdGridView, MdTableRows, MdSearch, MdCloudUpload } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { getFiles } from '../services/fileService';
import FileCard from '../components/FileCard';
import FileRow from '../components/FileRow';
import { SkeletonCard, SkeletonRow } from '../components/Skeleton';
import toast from 'react-hot-toast';

const FILE_TYPES = [
  { value: 'all', label: 'All Files' },
  { value: 'image', label: 'Images' },
  { value: 'pdf', label: 'PDF' },
  { value: 'word', label: 'Word' },
  { value: 'excel', label: 'Excel' },
  { value: 'video', label: 'Videos' },
  { value: 'audio', label: 'Audio' },
  { value: 'other', label: 'Others' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'size', label: 'File Size' },
  { value: 'name', label: 'Name' },
];

const FilesPage = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [sort, setSort] = useState('newest');
  const [searchInput, setSearchInput] = useState('');

  const fetchFiles = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getFiles({ search, type, sort });
      setFiles(data.files);
    } catch {
      toast.error('Failed to load files');
    } finally {
      setLoading(false);
    }
  }, [search, type, sort]);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput), 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleDeleted = (id) => setFiles((prev) => prev.filter((f) => f._id !== id));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">My Files</h1>
          <p className="text-gray-400 text-sm mt-1">{files.length} file{files.length !== 1 ? 's' : ''} stored</p>
        </div>
        <Link to="/upload" className="btn-primary flex items-center gap-2 text-sm">
          <MdCloudUpload className="text-lg" />
          Upload
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search files..."
            className="input-field pl-10 py-2.5"
          />
        </div>

        {/* Type filter */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="input-field py-2.5 w-full sm:w-40 cursor-pointer"
        >
          {FILE_TYPES.map((t) => (
            <option key={t.value} value={t.value} className="bg-gray-900">{t.label}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="input-field py-2.5 w-full sm:w-36 cursor-pointer"
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value} className="bg-gray-900">{s.label}</option>
          ))}
        </select>

        {/* View toggle */}
        <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
          <button
            onClick={() => setView('grid')}
            className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <MdGridView className="text-lg" />
          </button>
          <button
            onClick={() => setView('table')}
            className={`p-2 rounded-lg transition-colors ${view === 'table' ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <MdTableRows className="text-lg" />
          </button>
        </div>
      </div>

      {/* Files */}
      {view === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {loading
            ? [...Array(10)].map((_, i) => <SkeletonCard key={i} />)
            : files.map((file) => (
                <FileCard key={file._id} file={file} onDeleted={handleDeleted} />
              ))}
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-gray-400 text-xs font-medium uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 text-left text-gray-400 text-xs font-medium uppercase tracking-wider">Type</th>
                <th className="px-4 py-3 text-left text-gray-400 text-xs font-medium uppercase tracking-wider">Size</th>
                <th className="px-4 py-3 text-left text-gray-400 text-xs font-medium uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-left text-gray-400 text-xs font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? [...Array(8)].map((_, i) => <SkeletonRow key={i} />)
                : files.map((file) => (
                    <FileRow key={file._id} file={file} onDeleted={handleDeleted} />
                  ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Empty state */}
      {!loading && files.length === 0 && (
        <div className="text-center py-20">
          <MdCloudUpload className="text-gray-700 text-6xl mx-auto mb-4" />
          <p className="text-gray-400 font-medium text-lg">No files found</p>
          <p className="text-gray-600 text-sm mt-1">
            {search || type !== 'all' ? 'Try adjusting your search or filters' : 'Upload your first file to get started'}
          </p>
          {!search && type === 'all' && (
            <Link to="/upload" className="btn-primary inline-flex items-center gap-2 mt-5 text-sm">
              <MdCloudUpload className="text-lg" />
              Upload Files
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default FilesPage;

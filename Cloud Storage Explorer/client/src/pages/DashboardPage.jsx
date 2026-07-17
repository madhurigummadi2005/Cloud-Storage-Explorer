import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MdFolder, MdStorage, MdImage, MdDescription,
  MdVideoLibrary, MdAudiotrack, MdCloudUpload,
} from 'react-icons/md';
import { useAuth } from '../context/AuthContext';
import { getStats } from '../services/fileService';
import { formatFileSize, formatDate, getFileColor, truncateFileName } from '../utils/fileUtils';
import StatCard from '../components/StatCard';
import { SkeletonStat } from '../components/Skeleton';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await getStats();
        setStats(data.stats);
      } catch {
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">
            Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'},{' '}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              {user?.name?.split(' ')[0]}
            </span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">Here's an overview of your cloud storage</p>
        </div>
        <Link to="/upload" className="btn-primary flex items-center gap-2 text-sm">
          <MdCloudUpload className="text-lg" />
          Upload Files
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          [...Array(4)].map((_, i) => <SkeletonStat key={i} />)
        ) : (
          <>
            <StatCard icon={MdFolder} label="Total Files" value={stats?.totalFiles ?? 0} gradient="from-violet-500 to-indigo-600" />
            <StatCard icon={MdStorage} label="Storage Used" value={formatFileSize(stats?.totalStorage ?? 0)} gradient="from-blue-500 to-cyan-500" sub="of unlimited" />
            <StatCard icon={MdImage} label="Images" value={stats?.images ?? 0} gradient="from-pink-500 to-rose-500" />
            <StatCard icon={MdDescription} label="Documents" value={stats?.documents ?? 0} gradient="from-orange-500 to-amber-500" />
          </>
        )}
      </div>

      {/* Second row stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          [...Array(3)].map((_, i) => <SkeletonStat key={i} />)
        ) : (
          <>
            <StatCard icon={MdVideoLibrary} label="Videos" value={stats?.videos ?? 0} gradient="from-purple-500 to-violet-500" />
            <StatCard icon={MdAudiotrack} label="Audio" value={stats?.audio ?? 0} gradient="from-teal-500 to-cyan-500" />
            <StatCard icon={MdFolder} label="Others" value={stats?.others ?? 0} gradient="from-gray-500 to-slate-500" />
          </>
        )}
      </div>

      {/* Recent Files */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-white font-semibold text-lg">Recent Uploads</h2>
          <Link to="/files" className="text-violet-400 hover:text-violet-300 text-sm transition-colors">
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-14 bg-white/5 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : stats?.recentFiles?.length === 0 ? (
          <div className="text-center py-12">
            <MdCloudUpload className="text-gray-600 text-5xl mx-auto mb-3" />
            <p className="text-gray-400 font-medium">No files yet</p>
            <p className="text-gray-600 text-sm mt-1">Upload your first file to get started</p>
            <Link to="/upload" className="btn-primary inline-flex items-center gap-2 mt-4 text-sm">
              <MdCloudUpload className="text-lg" />
              Upload Files
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {stats?.recentFiles?.map((file) => (
              <div key={file._id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className={`w-10 h-10 bg-gradient-to-br ${getFileColor(file.fileType)} rounded-lg flex items-center justify-center text-lg flex-shrink-0`}>
                  {file.fileType === 'image' ? '🖼️' : file.fileType === 'pdf' ? '📄' : file.fileType === 'word' ? '📝' : file.fileType === 'excel' ? '📊' : file.fileType === 'video' ? '🎬' : file.fileType === 'audio' ? '🎵' : '📁'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{truncateFileName(file.originalName, 40)}</p>
                  <p className="text-gray-500 text-xs">{formatFileSize(file.fileSize)} · {formatDate(file.createdAt)}</p>
                </div>
                <span className="text-gray-600 text-xs capitalize bg-white/5 px-2 py-1 rounded-lg">{file.fileType}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;

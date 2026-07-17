import React, { useState } from 'react';
import { MdPerson, MdEmail, MdCalendarToday, MdStorage } from 'react-icons/md';
import { useAuth } from '../context/AuthContext';
import { formatDate, formatFileSize } from '../utils/fileUtils';
import { getStats } from '../services/fileService';
import { useEffect } from 'react';

const ProfilePage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats().then(({ data }) => setStats(data.stats)).catch(() => {});
  }, []);

  const infoItems = [
    { icon: MdPerson, label: 'Full Name', value: user?.name },
    { icon: MdEmail, label: 'Email Address', value: user?.email },
    { icon: MdCalendarToday, label: 'Member Since', value: formatDate(user?.createdAt) },
    { icon: MdStorage, label: 'Storage Used', value: stats ? formatFileSize(stats.totalStorage) : '—' },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-white text-2xl font-bold">Profile</h1>
        <p className="text-gray-400 text-sm mt-1">Your account information</p>
      </div>

      {/* Avatar card */}
      <div className="glass-card p-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-24 h-24 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-3xl flex items-center justify-center text-white text-4xl font-bold shadow-xl shadow-violet-500/30 flex-shrink-0">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-white text-2xl font-bold">{user?.name}</h2>
          <p className="text-gray-400 mt-1">{user?.email}</p>
          <div className="flex items-center gap-2 mt-3">
            <span className="bg-violet-500/20 text-violet-300 text-xs font-medium px-3 py-1 rounded-full border border-violet-500/30">
              Active Account
            </span>
            <span className="bg-green-500/20 text-green-300 text-xs font-medium px-3 py-1 rounded-full border border-green-500/30">
              {stats?.totalFiles ?? 0} Files
            </span>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="glass-card p-6">
        <h3 className="text-white font-semibold mb-5">Account Details</h3>
        <div className="space-y-4">
          {infoItems.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500/20 to-indigo-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="text-violet-400 text-lg" />
              </div>
              <div>
                <p className="text-gray-500 text-xs font-medium">{label}</p>
                <p className="text-white text-sm font-medium mt-0.5">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Storage breakdown */}
      {stats && (
        <div className="glass-card p-6">
          <h3 className="text-white font-semibold mb-5">Storage Breakdown</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Images', count: stats.images, color: 'bg-pink-500' },
              { label: 'Documents', count: stats.documents, color: 'bg-blue-500' },
              { label: 'Videos', count: stats.videos, color: 'bg-purple-500' },
              { label: 'Others', count: stats.others + stats.audio, color: 'bg-gray-500' },
            ].map(({ label, count, color }) => (
              <div key={label} className="bg-white/5 rounded-xl p-4 text-center">
                <div className={`w-3 h-3 ${color} rounded-full mx-auto mb-2`} />
                <p className="text-white font-bold text-xl">{count}</p>
                <p className="text-gray-500 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;

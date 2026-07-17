export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const getFileIcon = (fileType) => {
  const icons = {
    image: '🖼️',
    pdf: '📄',
    word: '📝',
    excel: '📊',
    powerpoint: '📋',
    video: '🎬',
    audio: '🎵',
    other: '📁',
  };
  return icons[fileType] || '📁';
};

export const getFileColor = (fileType) => {
  const colors = {
    image: 'from-pink-500 to-rose-500',
    pdf: 'from-red-500 to-orange-500',
    word: 'from-blue-500 to-cyan-500',
    excel: 'from-green-500 to-emerald-500',
    powerpoint: 'from-orange-500 to-amber-500',
    video: 'from-purple-500 to-violet-500',
    audio: 'from-teal-500 to-cyan-500',
    other: 'from-gray-500 to-slate-500',
  };
  return colors[fileType] || 'from-gray-500 to-slate-500';
};

export const isPreviewable = (fileType, mimeType) => {
  return fileType === 'image' || mimeType === 'application/pdf';
};

export const truncateFileName = (name, maxLen = 25) => {
  if (name.length <= maxLen) return name;
  const ext = name.split('.').pop();
  return `${name.substring(0, maxLen - ext.length - 4)}...${ext}`;
};

import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { Button } from '@/components/ui/button';
import { Upload, X, Play, Image as ImageIcon, Loader2 } from 'lucide-react';
import { uploadFile } from '@/api/uploads';


const MAX_MEDIA_FILES = 4;
const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
const SUPPORTED_FORMATS = {
  images: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  videos: ['video/mp4', 'video/webm', 'video/mov', 'video/avi']
};

export default function MediaUploader({ mediaFiles = [], onMediaChange }) {
  const [uploading, setUploading] = useState({});
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const isValidFileType = (file) => {
    return [...SUPPORTED_FORMATS.images, ...SUPPORTED_FORMATS.videos].includes(file.type);
  };

  const isValidFileSize = (file) => {
    return file.size <= MAX_FILE_SIZE;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 MB';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  const handleFileUpload = async (files) => {
    const fileArray = Array.from(files);
    const availableSlots = MAX_MEDIA_FILES - mediaFiles.length;
    const filesToUpload = fileArray.slice(0, availableSlots);

    for (const file of filesToUpload) {
      if (!isValidFileType(file)) {
        alert(`Unsupported file type: ${file.type}`);
        continue;
      }

      if (!isValidFileSize(file)) {
        alert(`File too large: ${file.name}. Max size is 100MB.`);
        continue;
      }

      const tempId = `temp-${Date.now()}-${Math.random()}`;
      setUploading(prev => ({ ...prev, [tempId]: true }));

      try {
        const result = await uploadFile(file);

        
        if (result.url) {
          const mediaItem = {
            id: Date.now() + Math.random(),
            url: result.url,
            type: file.type.startsWith('video') ? 'video' : 'image',
            fileName: file.name,
            fileSize: file.size,
            uploadedAt: new Date().toISOString(),
            isPrimary: mediaFiles.length === 0 // First uploaded image becomes primary
          };

          onMediaChange([...mediaFiles, mediaItem]);
        } else {
          alert(`Upload failed: No file URL returned`);
        }
      } catch (error) {
        console.error('Upload error:', error);
        alert(`Upload failed: ${error.message}`);
      } finally {
        setUploading(prev => {
          const updated = { ...prev };
          delete updated[tempId];
          return updated;
        });
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    handleFileUpload(files);
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files) {
      handleFileUpload(files);
    }
    e.target.value = '';
  };

  const removeMedia = (mediaId) => {
    const updatedFiles = mediaFiles.filter(file => file.id !== mediaId);
    // If we removed the primary image, make the first remaining image primary
    if (updatedFiles.length > 0) {
      const hasPrimary = updatedFiles.some(file => file.isPrimary);
      if (!hasPrimary) {
        updatedFiles[0].isPrimary = true;
      }
    }
    onMediaChange(updatedFiles);
  };

  const setPrimaryMedia = (mediaId) => {
    const updatedFiles = mediaFiles.map(file => ({
      ...file,
      isPrimary: file.id === mediaId
    }));
    onMediaChange(updatedFiles);
  };

  const canAddMore = mediaFiles.length < MAX_MEDIA_FILES;
  const uploadingCount = Object.keys(uploading).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-wider">
          Product Media ({mediaFiles.length}/{MAX_MEDIA_FILES})
        </label>
        <span className="text-xs text-zinc-500">Photos & Videos • Max 100MB each</span>
      </div>

      {/* Media Grid */}
      {mediaFiles.length > 0 && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          {mediaFiles.map((media, index) => (
            <div key={media.id} className="relative group rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700">
              <div className="aspect-video relative">
                {media.type === 'video' ? (
                  <video 
                    src={media.url} 
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                  />
                ) : (
                  <img 
                    src={media.url} 
                    alt={`Product media ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
                
                {/* Media Type Indicator */}
                <div className="absolute top-2 left-2">
                  {media.type === 'video' ? (
                    <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Play className="w-3 h-3" />
                      VIDEO
                    </div>
                  ) : (
                    <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <ImageIcon className="w-3 h-3" />
                      PHOTO
                    </div>
                  )}
                </div>

                {/* Primary Badge */}
                {media.isPrimary && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                    PRIMARY
                  </div>
                )}

                {/* Set Primary Button (for non-primary images) */}
                {!media.isPrimary && (
                  <button
                    onClick={() => setPrimaryMedia(media.id)}
                    className="absolute top-2 right-2 bg-zinc-700/90 hover:bg-zinc-600 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                  >
                    Set Primary
                  </button>
                )}

                {/* Remove Button */}
                <Button
                  onClick={() => removeMedia(media.id)}
                  size="icon"
                  className="absolute bottom-2 right-2 w-6 h-6 bg-red-600/90 hover:bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-all"
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>

              {/* File Info */}
              <div className="p-2 text-xs text-zinc-400 bg-zinc-900">
                <div className="truncate font-medium">{media.fileName}</div>
                <div>{formatFileSize(media.fileSize)}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Area */}
      {canAddMore && (
        <div
          className={`relative border-2 border-dashed rounded-lg p-6 transition-all ${
            dragOver 
              ? 'border-green-500 bg-green-500/5' 
              : 'border-zinc-700 hover:border-zinc-600'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          
          <div className="text-center">
            {uploadingCount > 0 ? (
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
                <p className="text-sm text-zinc-400">
                  Uploading {uploadingCount} file{uploadingCount > 1 ? 's' : ''}...
                </p>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 text-zinc-500 mx-auto mb-3" />
                <p className="text-sm text-zinc-400 mb-2">
                  Drop photos & videos here, or{' '}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-green-500 hover:underline font-medium"
                  >
                    browse files
                  </button>
                </p>
                <p className="text-xs text-zinc-500">
                  {MAX_MEDIA_FILES - mediaFiles.length} slots remaining • JPG, PNG, WebP, GIF, MP4, WebM, MOV
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      {canAddMore && uploadingCount === 0 && (
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Upload className="w-4 h-4 mr-2" />
            Add Media
          </Button>
          <span className="text-xs text-zinc-500 flex items-center">
            Uploads to secure cloud storage
          </span>
        </div>
      )}
    </div>
  );
}

MediaUploader.propTypes = {
  mediaFiles: PropTypes.array,
  onMediaChange: PropTypes.func.isRequired,
};
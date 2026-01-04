import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function UploadCard() {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleUpload = () => {
    navigate("/result");
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-2xl">
      {/* Privacy-first badge */}
      <div className="flex items-center gap-2 mb-8">
        <div className="bg-gray-200 rounded-full px-4 py-2 flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-gray-800 font-medium">Privacy-first</span>
        </div>
      </div>

      {/* Upload area */}
      <div
        className={`border-4 border-dashed rounded-3xl p-12 mb-8 text-center transition-colors cursor-pointer ${
          isDragging
            ? "border-gray-400 bg-gray-50"
            : "border-gray-300 bg-gray-50"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleBrowseClick}
      >
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".wav"
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Lock icon */}
        <div className="flex justify-center mb-6">
          <svg
            className="w-20 h-20 text-gray-800"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        {/* Text */}
        <p className="text-2xl text-gray-600 mb-2">Drag your voice file here</p>
        <p className="text-xl text-gray-500 mb-2">OR</p>
        <p className="text-2xl text-black font-semibold mb-6">
          Browse files to upload
        </p>

        {/* Selected file display */}
        {selectedFile && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-blue-700 font-medium">
              Selected: {selectedFile.name}
            </p>
            <p className="text-blue-600 text-sm">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        )}

        {/* File info */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 text-gray-700">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>File size should be less than 25 MB</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-700">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>Only .wav files are allowed</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-700">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>Your file is safe & secure</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button className="flex-1 bg-gray-200 text-gray-800 py-4 px-8 rounded-2xl text-xl font-semibold hover:bg-gray-300 transition-colors">
          Cancel
        </button>
        <button
          onClick={handleUpload}
          className="flex-1 bg-black text-white py-4 px-8 rounded-2xl text-xl font-semibold hover:bg-gray-800 transition-colors"
        >
          Upload
        </button>
      </div>
    </div>
  );
}

export default UploadCard;

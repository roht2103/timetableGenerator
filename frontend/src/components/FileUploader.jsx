import React, { useState } from 'react';

function FileUploader({ onUpload, acceptedFormats = '.csv,.xlsx,.json', title = 'Upload File' }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('file', file);

      // Call the onUpload callback with the file data
      await onUpload(formData);
      
      // Reset after successful upload
      setFile(null);
      setUploading(false);
      
      // Reset file input
      document.getElementById('file-input').value = '';
    } catch (err) {
      setError(err.message || 'Failed to upload file');
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setError(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition cursor-pointer"
      >
        <input
          id="file-input"
          type="file"
          accept={acceptedFormats}
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <label htmlFor="file-input" className="cursor-pointer">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          
          {file ? (
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">Selected file:</p>
              <p className="text-sm text-primary-600">{file.name}</p>
              <p className="text-xs text-gray-500 mt-1">
                {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          ) : (
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">
                Drop your file here or click to browse
              </p>
              <p className="text-xs text-gray-500">
                Supported formats: {acceptedFormats}
              </p>
            </div>
          )}
        </label>
      </div>

      {error && (
        <div className="mt-4 bg-red-50 border-l-4 border-red-400 p-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="mt-4 flex space-x-3">
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className={`flex-1 px-4 py-2 rounded-lg text-white font-medium transition ${
            !file || uploading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-primary-500 hover:bg-primary-600'
          }`}
        >
          {uploading ? 'Uploading...' : 'Upload File'}
        </button>
        
        {file && (
          <button
            onClick={() => {
              setFile(null);
              setError(null);
              document.getElementById('file-input').value = '';
            }}
            className="px-4 py-2 rounded-lg bg-gray-300 text-gray-700 hover:bg-gray-400 transition"
          >
            Clear
          </button>
        )}
      </div>

      <div className="mt-4 text-xs text-gray-500">
        <p className="mb-1">💡 <strong>Tip:</strong> You can bulk upload data using CSV or Excel files.</p>
        <p>Make sure your file follows the required format.</p>
      </div>
    </div>
  );
}

export default FileUploader;

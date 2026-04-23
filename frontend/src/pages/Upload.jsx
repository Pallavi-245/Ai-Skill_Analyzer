import React, { useState, useRef, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { UploadCloud, FileText, X } from 'lucide-react';
import { motion } from 'framer-motion';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    validateFile(selected);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    validateFile(e.dataTransfer.files[0]);
  };

  const validateFile = (selected) => {
    if(!selected) return;
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (validTypes.includes(selected.type) || selected.name.endsWith('.docx') || selected.name.endsWith('.txt')) {
      setError(''); setFile(selected);
    } else {
      setError('Please upload a valid .PDF, .DOCX, or .TXT file.');
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true); setError('');
    const formData = new FormData();
    formData.append('resume', file);

    try {
      await axios.post('http://localhost:5000/skills/upload-resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${user.token}` },
      });
      navigate('/dashboard');
    } catch (err) {
      const serverMsg = err.response?.data?.details || err.response?.data?.message || 'Unknown error occurred during extraction';
      setError(`Failed to extract data: ${serverMsg}. Try converting to .DOCX!`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="max-w-2xl mx-auto py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black text-gray-800 dark:text-gray-100 tracking-tight">Upload Resume</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3 font-medium text-lg">Let our AI extract your footprint directly from your CV.</p>
      </div>

      <div className="card glass dark:bg-gray-800/80 dark:border-gray-700 p-8 shadow-xl shadow-primary/5">
        {error && <div className="mb-6 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-semibold">{error}</div>}

        {!file ? (
          <div 
            className="border-3 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl p-14 text-center hover:border-primary dark:hover:border-primary hover:bg-primary/5 transition-all cursor-pointer flex flex-col items-center justify-center bg-white/40 dark:bg-gray-900/40 group"
            onClick={() => fileInputRef.current?.click()} onDragOver={e => e.preventDefault()} onDrop={handleDrop}
          >
            <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 group-hover:bg-primary/10 dark:group-hover:bg-primary/20 rounded-2xl flex items-center justify-center mb-6 transition-colors shadow-inner">
              <UploadCloud className="h-10 w-10 text-gray-400 group-hover:text-primary transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 mb-2 group-hover:text-gray-900 dark:group-hover:text-white">Drag & Drop Resume</h3>
            <p className="text-gray-400 dark:text-gray-500 font-medium tracking-wide text-sm bg-gray-100 dark:bg-gray-800 px-4 py-1.5 rounded-full mt-2">Supports PDF, DOCX & TXT (Max 10MB)</p>
            <input type="file" className="hidden" ref={fileInputRef} accept=".pdf,.docx,.txt" onChange={handleFileChange} />
          </div>
        ) : (
          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="flex flex-col items-center py-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-100 dark:border-blue-800/50 rounded-3xl p-8 w-full flex flex-col items-center relative shadow-inner">
              <button onClick={() => setFile(null)} className="absolute top-5 right-5 text-gray-400 hover:text-red-500 p-2 rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-all shadow-sm"><X className="h-5 w-5"/></button>
              <div className="w-20 h-20 bg-white dark:bg-gray-800 shadow-md text-blue-500 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-5"><FileText className="h-10 w-10"/></div>
              <h3 className="font-bold text-gray-800 dark:text-gray-100 text-xl truncate w-full text-center max-w-[80%]">{file.name}</h3>
              <p className="text-blue-400 dark:text-blue-300 font-bold text-sm mt-2 px-4 py-1 bg-white dark:bg-blue-900/50 rounded-full">Ready for extraction</p>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleUpload} disabled={loading}
              className="w-full mt-8 bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-primary/20 disabled:opacity-70 text-lg"
            >
              {loading ? 'Running AI Engine...' : 'Extract & Analyze Skills'}
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Upload;

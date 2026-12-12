import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, FileText, Loader2, Maximize2, Minimize2 } from 'lucide-react';
import { useResume } from '../hooks/useResume';
import { sanitizeSafeUrl } from '../utils/security';

export const ResumePage: React.FC = () => {
  const { resumeUrl: rawResumeUrl, loading } = useResume();
  const resumeUrl = sanitizeSafeUrl(rawResumeUrl, { allowBlob: true }) || '';
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    document.title = 'Rupesh Saha — Resume';
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#0B0C0E] text-[#F2F1EC] flex flex-col font-sans overflow-hidden selection:bg-[#22D3B8]/30 z-50">
      {/* Top Navigation Bar */}
      <header className="h-14 bg-[#141618] border-b border-[#26292D] px-4 sm:px-8 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Return to Portfolio</span>
          </Link>
          <div className="hidden sm:block h-4 w-px bg-[#26292D]" />
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm uppercase tracking-tight text-white">
              RUPESH SAHA
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#22D3B8]/10 text-[#22D3B8] border border-[#22D3B8]/30">
              Resume
            </span>
          </div>
        </div>

        {resumeUrl && (
          <div className="flex items-center gap-2">
            <button
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-xs transition-colors"
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
            </button>
            <a
              href={resumeUrl}
              download="Rupesh_Saha_Resume.pdf"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#22D3B8] text-black font-semibold text-xs hover:bg-[#22D3B8]/90 transition-all shadow-sm"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
          </div>
        )}
      </header>

      {/* Main Resume Viewer Area - 100% Fullscreen */}
      <main className="flex-1 w-full relative bg-[#525659] overflow-hidden">
        {resumeUrl ? (
          <iframe
            src={`${resumeUrl}#view=FitH`}
            title="Rupesh Saha Resume"
            className="absolute inset-0 w-full h-full border-0 block bg-white"
            style={{ width: '100%', height: '100%', display: 'block' }}
          />
        ) : loading ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-[#0B0C0E]">
            <Loader2 size={28} className="animate-spin text-[#22D3B8] mb-3" />
            <p className="text-xs font-mono text-slate-400">Loading resume...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-[#0B0C0E]">
            <div className="p-8 max-w-md bg-[#141618] border border-[#26292D] rounded-2xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                <FileText size={24} />
              </div>
              <h2 className="text-lg font-bold text-white">No Resume Uploaded Yet</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                The administrator has not uploaded an active resume document yet. Please check back soon or visit the portfolio.
              </p>
              <div className="pt-2">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/10 transition-colors"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Homepage</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

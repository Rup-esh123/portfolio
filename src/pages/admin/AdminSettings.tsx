import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  KeyRound,
  Database,
  Check,
  AlertCircle,
  Save,
  Image as ImageIcon,
  Upload,
  Trash2,
  ExternalLink,
  Plus,
  FileText,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useConfirm } from '../../context/ConfirmContext';
import { supabase } from '../../lib/supabase';
import { SITE_IMAGE_SLOTS, DEFAULT_SITE_IMAGES } from '../../hooks/useSiteImages';
import { fetchSiteContent, saveSiteContent } from '../../services/portfolioService';

export const AdminSettings: React.FC = () => {
  const { user, isConfigured } = useAdminAuth();
  const { confirm } = useConfirm();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // ── Section Images Management ──
  const [slots, setSlots] = useState(SITE_IMAGE_SLOTS);
  const [siteImages, setSiteImages] = useState<Record<string, string>>(DEFAULT_SITE_IMAGES);
  const [selectedSlotKey, setSelectedSlotKey] = useState<string>(SITE_IMAGE_SLOTS[0].key);
  const [inputUrl, setInputUrl] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingImage, setSavingImage] = useState(false);
  const [imageMsg, setImageMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showAddCustom, setShowAddCustom] = useState(false);
  const [customKey, setCustomKey] = useState('');
  const [customLabel, setCustomLabel] = useState('');
  const [customSection, setCustomSection] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Resume Management State ──
  const [resumeData, setResumeData] = useState<{ url: string; filename?: string; updated_at?: string } | null>(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [deletingResume, setDeletingResume] = useState(false);
  const [resumeMsg, setResumeMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  // Load site images and resume from Supabase
  useEffect(() => {
    fetchSiteContent('site_images').then((data) => {
      if (data && typeof data === 'object') {
        setSiteImages((prev) => ({ ...prev, ...data }));
      }
    });

    fetchSiteContent('resume').then((data) => {
      if (data && typeof data === 'object') {
        setResumeData(data as any);
      }
    });
  }, []);

  const handleUploadResume = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingResume(true);
    setResumeMsg(null);

    try {
      let finalUrl = '';
      if (isConfigured) {
        const fileExt = file.name.split('.').pop();
        const fileName = `resume_${Date.now()}.${fileExt}`;
        const filePath = `documents/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('portfolio-media')
          .upload(filePath, file, { upsert: true });

        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from('portfolio-media')
            .getPublicUrl(filePath);
          finalUrl = urlData.publicUrl;
        }
      }

      if (!finalUrl) {
        finalUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      const newResume = {
        url: finalUrl,
        filename: file.name,
        updated_at: new Date().toISOString(),
      };

      await saveSiteContent('resume', newResume);
      const about = await fetchSiteContent('about');
      if (about) {
        await saveSiteContent('about', { ...about, resume_url: finalUrl });
      }

      setResumeData(newResume);
      setResumeMsg({ type: 'success', text: `Resume "${file.name}" uploaded successfully! Clicking RESUME in the hero section will now open this file.` });
    } catch (err: any) {
      setResumeMsg({ type: 'error', text: err.message || 'Failed to upload resume.' });
    } finally {
      setUploadingResume(false);
      if (resumeInputRef.current) resumeInputRef.current.value = '';
    }
  };

  const handleDeleteResume = async () => {
    const ok = await confirm({
      title: 'Do you want to delete?',
      message: 'Are you sure you want to delete the active resume? This action cannot be undone.',
      confirmText: 'OK',
      cancelText: 'Cancel',
    });
    if (!ok) return;
    setDeletingResume(true);
    setResumeMsg(null);

    try {
      await saveSiteContent('resume', { url: '', filename: '', updated_at: new Date().toISOString() });
      const about = await fetchSiteContent('about');
      if (about) {
        await saveSiteContent('about', { ...about, resume_url: '' });
      }
      setResumeData(null);
      setResumeMsg({ type: 'success', text: 'Resume deleted successfully.' });
    } catch (err: any) {
      setResumeMsg({ type: 'error', text: err.message || 'Failed to delete resume.' });
    } finally {
      setDeletingResume(false);
    }
  };

  const currentSlot = slots.find((s) => s.key === selectedSlotKey) || slots[0];
  const currentImageUrl = siteImages[currentSlot.key] || currentSlot.defaultUrl;
  const isCustomImage = Boolean(siteImages[currentSlot.key] && siteImages[currentSlot.key] !== currentSlot.defaultUrl);

  useEffect(() => {
    setInputUrl(siteImages[selectedSlotKey] || '');
    setImageMsg(null);
  }, [selectedSlotKey, siteImages]);

  const saveImagesState = async (updated: Record<string, string>) => {
    setSavingImage(true);
    try {
      const res = await saveSiteContent('site_images', updated);
      if (res.error) throw res.error;
      setSiteImages(updated);
      setImageMsg({ type: 'success', text: `Image updated for "${currentSlot.label}".` });
    } catch (err: any) {
      setImageMsg({ type: 'error', text: err.message || 'Failed to save image setting.' });
    } finally {
      setSavingImage(false);
    }
  };

  const handleUpdateUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    const updated = { ...siteImages, [currentSlot.key]: inputUrl.trim() };
    await saveImagesState(updated);
  };

  const handleRemoveImage = async () => {
    const updated = { ...siteImages };
    delete updated[currentSlot.key];
    await saveImagesState(updated);
    setInputUrl('');
    setImageMsg({ type: 'success', text: `Reverted "${currentSlot.label}" to default image.` });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setImageMsg(null);

    try {
      let finalUrl = '';

      if (isConfigured) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${currentSlot.key}_${Date.now()}.${fileExt}`;
        const filePath = `sections/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('portfolio-media')
          .upload(filePath, file, { upsert: true });

        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from('portfolio-media')
            .getPublicUrl(filePath);
          finalUrl = urlData.publicUrl;
        }
      }

      // If storage upload not completed or not configured, convert to data URL
      if (!finalUrl) {
        finalUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      const updated = { ...siteImages, [currentSlot.key]: finalUrl };
      await saveImagesState(updated);
      setInputUrl(finalUrl);
    } catch (err: any) {
      setImageMsg({ type: 'error', text: err.message || 'Failed to upload image.' });
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddCustomSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customKey.trim() || !customLabel.trim()) return;
    const cleanKey = customKey.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_');
    const newSlot = {
      key: cleanKey,
      label: customLabel.trim(),
      section: customSection.trim() || 'Custom Section',
      defaultUrl: '',
      description: `Custom image slot for ${customSection || 'portfolio'}`,
    };
    setSlots((prev) => [...prev, newSlot]);
    setSelectedSlotKey(cleanKey);
    setShowAddCustom(false);
    setCustomKey('');
    setCustomLabel('');
    setCustomSection('');
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setStatusMessage({ type: 'error', text: 'Password must be at least 8 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setStatusMessage({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setSavingPassword(true);
    setStatusMessage(null);

    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setStatusMessage({ type: 'success', text: 'Admin password updated successfully!' });
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Failed to update password.' });
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-6 w-full">
      <div className="pb-6 border-b border-[#26292D]">
        <h1 className="text-2xl font-bold tracking-tight text-white">System & Admin Settings</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Review database integration status, section images, resume documents, and admin credentials.
        </p>
      </div>

      {statusMessage && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center justify-between ${
            statusMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="p-1 hover:text-white">
            <Check size={14} />
          </button>
        </div>
      )}

      {/* ── Top Section: Website Section Images (Stretches Full Width Across Both Sides) ── */}
      <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-5 w-full shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#26292D]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#22D3B8]/10 border border-[#22D3B8]/20 text-[#22D3B8] flex items-center justify-center">
              <ImageIcon size={20} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Website Section Images</h2>
              <p className="text-xs text-slate-400">
                Select a specific section image on your website to add, update, or remove
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowAddCustom(!showAddCustom)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-slate-200 transition-colors shrink-0"
          >
            <Plus size={14} />
            <span>{showAddCustom ? 'Cancel' : 'Add Custom Image Slot'}</span>
          </button>
        </div>

        {/* Modal/Form to add custom image slot */}
        {showAddCustom && (
          <form onSubmit={handleAddCustomSlot} className="p-4 rounded-xl bg-[#0B0C0E] border border-[#26292D] space-y-3 text-xs">
            <div className="font-semibold text-white">Create New Image Target</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-400 mb-1 font-mono">SLOT KEY (e.g. blog_header)</label>
                <input
                  type="text"
                  required
                  placeholder="custom_image"
                  value={customKey}
                  onChange={(e) => setCustomKey(e.target.value)}
                  className="w-full bg-[#141618] border border-[#26292D] rounded-lg px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-mono">LABEL</label>
                <input
                  type="text"
                  required
                  placeholder="Blog Banner"
                  value={customLabel}
                  onChange={(e) => setCustomLabel(e.target.value)}
                  className="w-full bg-[#141618] border border-[#26292D] rounded-lg px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-mono">SECTION NAME</label>
                <input
                  type="text"
                  placeholder="Blog Section"
                  value={customSection}
                  onChange={(e) => setCustomSection(e.target.value)}
                  className="w-full bg-[#141618] border border-[#26292D] rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90"
              >
                Create Slot
              </button>
            </div>
          </form>
        )}

        {/* 1. Selector dropdown / pill switcher spread across */}
        <div className="space-y-2">
          <label className="block text-xs font-mono text-slate-400">SELECT IMAGE TO MANAGE</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {slots.map((s) => {
              const isSelected = s.key === selectedSlotKey;
              const hasCustom = Boolean(siteImages[s.key] && siteImages[s.key] !== s.defaultUrl);
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSelectedSlotKey(s.key)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-[#22D3B8]/10 border-[#22D3B8]/50 text-white shadow-sm'
                      : 'bg-[#0B0C0E] border-[#26292D] text-slate-400 hover:text-white hover:border-[#383C42]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono text-slate-500 uppercase truncate">
                      {s.section}
                    </span>
                    {hasCustom && (
                      <span className="w-2 h-2 rounded-full bg-[#22D3B8]" title="Custom image active" />
                    )}
                  </div>
                  <div className="font-semibold text-xs truncate text-white">{s.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Status message for image actions */}
        {imageMsg && (
          <div
            className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
              imageMsg.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            <div className="flex items-center gap-2">
              {imageMsg.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
              <span>{imageMsg.text}</span>
            </div>
            <button onClick={() => setImageMsg(null)} className="p-1 hover:text-white">
              <Check size={12} />
            </button>
          </div>
        )}

        {/* 2. Selected Image Manager Card */}
        <div className="p-4 sm:p-6 rounded-xl bg-[#0B0C0E] border border-[#26292D] grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Image Preview */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 rounded-xl bg-[#141618] border border-[#26292D] min-h-[220px] relative overflow-hidden group">
            {currentImageUrl ? (
              <img
                src={currentImageUrl}
                alt={currentSlot.label}
                className="max-h-52 max-w-full object-contain rounded-lg drop-shadow-md transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="text-center text-slate-600 text-xs py-8">
                <ImageIcon size={40} className="mx-auto mb-2 opacity-40" />
                <span>No image configured</span>
              </div>
            )}
            <div className="absolute top-2 left-2 flex gap-1.5">
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  isCustomImage
                    ? 'bg-[#22D3B8]/10 text-[#22D3B8] border-[#22D3B8]/30 font-semibold'
                    : 'bg-white/5 text-slate-400 border-white/10'
                }`}
              >
                {isCustomImage ? 'Custom Active' : 'Default Asset'}
              </span>
            </div>
            {currentImageUrl && (
              <a
                href={currentImageUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/70 hover:bg-black text-slate-300 hover:text-white transition-colors"
                title="Open image in new tab"
              >
                <ExternalLink size={13} />
              </a>
            )}
          </div>

          {/* Controls & Actions */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-5 text-xs">
            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-sm text-white">{currentSlot.label}</h3>
                <span className="text-[11px] font-mono text-slate-400">{currentSlot.section}</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                {currentSlot.description}
              </p>

              {/* Action Buttons: Upload or Remove */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadingImage || savingImage}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90 transition-all shadow-sm disabled:opacity-50"
                >
                  <Upload size={14} />
                  <span>{uploadingImage ? 'Uploading Image...' : 'Upload / Add Image'}</span>
                </button>

                {isCustomImage && (
                  <button
                    type="button"
                    disabled={savingImage}
                    onClick={handleRemoveImage}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 transition-colors disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                    <span>Remove / Reset to Default</span>
                  </button>
                )}
              </div>
            </div>

            {/* Direct URL Input / Update */}
            <form onSubmit={handleUpdateUrl} className="pt-3 border-t border-[#26292D] space-y-2">
              <label className="block text-[11px] font-mono text-slate-400">
                OR UPDATE VIA IMAGE URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="https://... or /image.png"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  className="flex-1 bg-[#141618] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white text-xs font-mono placeholder-slate-600 focus:outline-none focus:border-[#22D3B8]"
                />
                <button
                  type="submit"
                  disabled={savingImage || !inputUrl.trim() || inputUrl === currentImageUrl}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium border border-white/10 transition-colors disabled:opacity-40"
                >
                  {savingImage ? 'Saving...' : 'Update URL'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* ── Balanced 2-Column Grid: Evenly spread across Left & Right sides ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full items-start">
        {/* LEFT COLUMN: Resume & Database */}
        <div className="space-y-6 flex flex-col">
          {/* Resume Management */}
          <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-3 pb-3 border-b border-[#26292D]">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <FileText size={20} />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Resume Management</h2>
                <p className="text-xs text-slate-400">
                  Upload or delete your portfolio resume document.
                </p>
              </div>
            </div>

            {resumeMsg && (
              <div
                className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
                  resumeMsg.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  {resumeMsg.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
                  <span>{resumeMsg.text}</span>
                </div>
                <button onClick={() => setResumeMsg(null)} className="p-1 hover:text-white">
                  <Check size={12} />
                </button>
              </div>
            )}

            <div className="p-4 rounded-xl bg-[#0B0C0E] border border-[#26292D] space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white truncate">
                  {resumeData?.filename || (resumeData?.url ? 'resume.pdf' : 'No Resume Uploaded')}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  resumeData?.url
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-semibold'
                    : 'bg-white/5 text-slate-500 border-white/10'
                }`}>
                  {resumeData?.url ? 'Live & Connected' : 'Missing'}
                </span>
              </div>
              <p className="text-slate-400 text-[11px] truncate">
                {resumeData?.url ? `URL: ${resumeData.url}` : 'Click Upload to select a PDF document.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2">
                <input
                  type="file"
                  ref={resumeInputRef}
                  onChange={handleUploadResume}
                  accept=".pdf,.doc,.docx,application/pdf"
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadingResume}
                  onClick={() => resumeInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90 transition-all shadow-sm disabled:opacity-50 text-xs"
                >
                  <Upload size={14} />
                  <span>{uploadingResume ? 'Uploading...' : resumeData?.url ? 'Replace Resume' : 'Upload Resume'}</span>
                </button>

                {resumeData?.url && (
                  <>
                    <Link
                      to="/resume"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors text-xs"
                    >
                      <ExternalLink size={14} />
                      <span>View Resume</span>
                    </Link>

                    <button
                      type="button"
                      disabled={deletingResume}
                      onClick={handleDeleteResume}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 transition-colors disabled:opacity-50 text-xs"
                    >
                      <Trash2 size={14} />
                      <span>{deletingResume ? 'Deleting...' : 'Delete'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Database & Backend Integration */}
          <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-3 pb-3 border-b border-[#26292D]">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 text-[#22D3B8] flex items-center justify-center">
                <Database size={20} />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Database & Backend Integration</h2>
                <p className="text-xs text-slate-400">PostgreSQL, Row Level Security & Supabase Auth</p>
              </div>
            </div>

            <div className="space-y-3 text-xs pt-1">
              <div className="p-3.5 rounded-xl bg-[#0B0C0E] border border-[#26292D] flex items-center justify-between">
                <span className="text-slate-400">Supabase URL</span>
                <span className="font-mono text-white text-[11px] truncate max-w-[220px]">
                  {import.meta.env.VITE_SUPABASE_URL || 'Not configured'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0C0E] border border-[#26292D] flex items-center justify-between">
                <span className="text-slate-400">Connection Status</span>
                <span
                  className={`font-mono text-[11px] px-2.5 py-1 rounded-full ${
                    isConfigured
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  }`}
                >
                  {isConfigured ? 'Connected & Synced' : 'Offline / Fallback Mode'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Password & Admin Profile */}
        <div className="space-y-6 flex flex-col">
          {/* Change Admin Password */}
          <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-3 pb-3 border-b border-[#26292D]">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <KeyRound size={20} />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Change Admin Password</h2>
                <p className="text-xs text-slate-400">Update credentials for your administrator account</p>
              </div>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-3 pt-1 text-xs">
              <div>
                <label className="block font-mono text-slate-400 mb-1">NEW PASSWORD</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 8 characters..."
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">CONFIRM PASSWORD</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password..."
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={savingPassword || !isConfigured}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90 disabled:opacity-50"
                >
                  <Save size={14} />
                  <span>{savingPassword ? 'Updating...' : 'Update Password'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Authenticated Admin User Profile */}
          <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-3 pb-3 border-b border-[#26292D]">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                <Shield size={20} />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Administrator Session</h2>
                <p className="text-xs text-slate-400">Verified through database RLS policies</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div className="p-3 rounded-xl bg-[#0B0C0E] border border-[#26292D]">
                <span className="text-slate-400 block mb-1">Email</span>
                <span className="font-semibold text-white truncate block">{user?.email || 'N/A'}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0B0C0E] border border-[#26292D]">
                <span className="text-slate-400 block mb-1">Role</span>
                <span className="font-mono text-[#22D3B8] font-bold">Admin</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0B0C0E] border border-[#26292D]">
                <span className="text-slate-400 block mb-1">User ID</span>
                <span className="font-mono text-slate-400 text-[10px] truncate block">{user?.id || 'Local'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Save, Check, X, AlertCircle, Plus, Trash2, Upload, ExternalLink } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import {
  fetchSiteContent,
  saveSiteContent,
  fetchSocialLinks,
  saveSocialLink,
  deleteSocialLink,
} from '../../services/portfolioService';
import { CMSSocialLink } from '../../types/cms';

export const AdminContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'contact' | 'social'>('hero');
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Content states
  const [heroContent, setHeroContent] = useState<any>({
    name: 'Rupesh Saha',
    badge: 'AVAILABLE FOR WORK',
    headline: 'Turning ideas into digital solutions - always learing and evolving with technology.',
    subheadline: 'Full-stack developer specializing in React, Next.js, TypeScript, and Generative AI architectures.',
    cta_primary_text: 'Explore Projects',
    cta_primary_url: '#projects',
    cta_secondary_text: 'Get In Touch',
    cta_secondary_url: '#contact',
  });

  const [aboutContent, setAboutContent] = useState<any>({
    heading: 'About Me',
    bio_paragraphs: [
      'I am a passionate software engineer focused on building elegant, resilient web applications and intelligent developer tooling. With a deep foundation in modern TypeScript, React, and Python, I turn complex business challenges into smooth, human-centered digital experiences.',
      'My work spans full-stack engineering, distributed databases, and high-assurance generative AI systems. Whether architecting scalable backend APIs or crafting fluid 60fps user interfaces, I prioritize maintainability, security, and exceptional performance.',
    ],
    location: 'Kolkata, India',
    email: 'rupeshsaha.dev@gmail.com',
    resume_url: '/resume.pdf',
  });

  const [contactContent, setContactContent] = useState<any>({
    heading: "Let's Build Something Exceptional",
    description: "Have an exciting project, an AI concept, or an engineering role you'd like to discuss? My inbox is always open.",
    email: 'rupeshsaha.dev@gmail.com',
    availability: 'Open to select full-time roles & high-impact contracts.',
  });

  const [socialLinks, setSocialLinks] = useState<CMSSocialLink[]>([]);
  const [newSocial, setNewSocial] = useState<Partial<CMSSocialLink>>({ platform: '', url: '', icon: 'Globe' });

  useEffect(() => {
    async function loadAllContent() {
      try {
        const [hero, about, contact, socials] = await Promise.all([
          fetchSiteContent('hero'),
          fetchSiteContent('about'),
          fetchSiteContent('contact'),
          fetchSocialLinks(),
        ]);

        if (hero) setHeroContent(hero);
        if (about) setAboutContent(about);
        if (contact) setContactContent(contact);
        if (socials) setSocialLinks(socials);
      } catch (err) {
        console.error(err);
      }
    }
    loadAllContent();
  }, []);

  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await saveSiteContent('hero', heroContent);
      if (res.error) throw res.error;
      setStatusMessage({ type: 'success', text: 'Hero section content updated.' });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Failed to update hero.' });
    } finally {
      setSaving(false);
    }
  };

  const [uploadingResume, setUploadingResume] = useState(false);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const handleUploadResumeContent = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingResume(true);
    setStatusMessage(null);

    try {
      let finalUrl = '';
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

      if (!finalUrl) {
        finalUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      setAboutContent((prev: any) => ({ ...prev, resume_url: finalUrl }));
      await saveSiteContent('resume', { url: finalUrl, filename: file.name, updated_at: new Date().toISOString() });
      setStatusMessage({ type: 'success', text: `Resume "${file.name}" uploaded. Click "Save About Section" to finalize.` });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Failed to upload resume file.' });
    } finally {
      setUploadingResume(false);
      if (resumeInputRef.current) resumeInputRef.current.value = '';
    }
  };

  const handleDeleteResumeContent = async () => {
    setAboutContent((prev: any) => ({ ...prev, resume_url: '' }));
    await saveSiteContent('resume', { url: '', filename: '', updated_at: new Date().toISOString() });
    setStatusMessage({ type: 'success', text: 'Resume link removed. Click "Save About Section" to finalize.' });
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await saveSiteContent('about', aboutContent);
      if (res.error) throw res.error;
      setStatusMessage({ type: 'success', text: 'About section content updated.' });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Failed to update about.' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await saveSiteContent('contact', contactContent);
      if (res.error) throw res.error;
      setStatusMessage({ type: 'success', text: 'Contact section content updated.' });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Failed to update contact.' });
    } finally {
      setSaving(false);
    }
  };

  const handleAddSocial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSocial.platform || !newSocial.url) return;
    setSaving(true);
    try {
      const res = await saveSocialLink({
        ...newSocial,
        display_order: socialLinks.length + 1,
      });
      if (res.error) throw res.error;
      setStatusMessage({ type: 'success', text: 'Social link added!' });
      setNewSocial({ platform: '', url: '', icon: 'Globe' });
      const updated = await fetchSocialLinks();
      setSocialLinks(updated);
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSocial = async (id?: string) => {
    if (!id) return;
    try {
      const res = await deleteSocialLink(id);
      if (res.error) throw res.error;
      setSocialLinks(socialLinks.filter((s) => s.id !== id));
      setStatusMessage({ type: 'success', text: 'Social link removed.' });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#26292D]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Website Content Management</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Update copy, call-to-actions, introductions, and social profiles live.
          </p>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center justify-between ${statusMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="p-1 hover:text-white">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#26292D] pb-1 overflow-x-auto">
        {(['hero', 'about', 'contact', 'social'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-medium capitalize transition-all ${activeTab === tab
                ? 'bg-[#22D3B8]/15 text-[#22D3B8] border border-[#22D3B8]/30'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
              }`}
          >
            {tab === 'social' ? 'Social Links' : `${tab} Section`}
          </button>
        ))}
      </div>

      {/* ── HERO TAB ── */}
      {activeTab === 'hero' && (
        <form onSubmit={handleSaveHero} className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-slate-400 mb-1.5">NAME DISPLAY</label>
              <input
                type="text"
                value={heroContent.name || ''}
                onChange={(e) => setHeroContent({ ...heroContent, name: e.target.value })}
                className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-slate-400 mb-1.5">AVAILABILITY BADGE TEXT</label>
              <input
                type="text"
                value={heroContent.badge || ''}
                onChange={(e) => setHeroContent({ ...heroContent, badge: e.target.value })}
                className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-slate-400 mb-1.5">HERO HEADLINE</label>
            <input
              type="text"
              value={heroContent.headline || ''}
              onChange={(e) => setHeroContent({ ...heroContent, headline: e.target.value })}
              className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
            />
          </div>

          <div>
            <label className="block font-mono text-slate-400 mb-1.5">HERO SUBHEADLINE</label>
            <textarea
              rows={3}
              value={heroContent.subheadline || ''}
              onChange={(e) => setHeroContent({ ...heroContent, subheadline: e.target.value })}
              className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-slate-400 mb-1.5">PRIMARY CTA BUTTON TEXT</label>
              <input
                type="text"
                value={heroContent.cta_primary_text || ''}
                onChange={(e) => setHeroContent({ ...heroContent, cta_primary_text: e.target.value })}
                className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-slate-400 mb-1.5">SECONDARY CTA BUTTON TEXT</label>
              <input
                type="text"
                value={heroContent.cta_secondary_text || ''}
                onChange={(e) => setHeroContent({ ...heroContent, cta_secondary_text: e.target.value })}
                className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#26292D] flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90"
            >
              <Save size={15} />
              <span>{saving ? 'Saving...' : 'Save Hero Copy'}</span>
            </button>
          </div>
        </form>
      )}

      {/* ── ABOUT TAB ── */}
      {activeTab === 'about' && (
        <form onSubmit={handleSaveAbout} className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-4 text-xs">
          <div>
            <label className="block font-mono text-slate-400 mb-1.5">ABOUT HEADING</label>
            <input
              type="text"
              value={aboutContent.heading || ''}
              onChange={(e) => setAboutContent({ ...aboutContent, heading: e.target.value })}
              className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
            />
          </div>

          <div>
            <label className="block font-mono text-slate-400 mb-1.5">BIO PARAGRAPH 1</label>
            <textarea
              rows={3}
              value={aboutContent.bio_paragraphs?.[0] || ''}
              onChange={(e) => {
                const next = [...(aboutContent.bio_paragraphs || [])];
                next[0] = e.target.value;
                setAboutContent({ ...aboutContent, bio_paragraphs: next });
              }}
              className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white"
            />
          </div>

          <div>
            <label className="block font-mono text-slate-400 mb-1.5">BIO PARAGRAPH 2</label>
            <textarea
              rows={3}
              value={aboutContent.bio_paragraphs?.[1] || ''}
              onChange={(e) => {
                const next = [...(aboutContent.bio_paragraphs || [])];
                next[1] = e.target.value;
                setAboutContent({ ...aboutContent, bio_paragraphs: next });
              }}
              className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-slate-400 mb-1.5">LOCATION</label>
              <input
                type="text"
                value={aboutContent.location || ''}
                onChange={(e) => setAboutContent({ ...aboutContent, location: e.target.value })}
                className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block font-mono text-slate-400">RESUME DOCUMENT (PDF / DOC)</label>
                {aboutContent.resume_url && (
                  <Link
                    to="/resume"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#22D3B8] hover:underline flex items-center gap-1 text-[11px]"
                  >
                    <ExternalLink size={12} /> View Active Resume
                  </Link>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Paste URL or click Upload..."
                  value={aboutContent.resume_url || ''}
                  onChange={(e) => setAboutContent({ ...aboutContent, resume_url: e.target.value })}
                  className="flex-1 bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white text-xs font-mono"
                />
                <input
                  type="file"
                  ref={resumeInputRef}
                  onChange={handleUploadResumeContent}
                  accept=".pdf,.doc,.docx,application/pdf"
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadingResume}
                  onClick={() => resumeInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90 text-xs shrink-0"
                >
                  <Upload size={14} />
                  <span>{uploadingResume ? 'Uploading...' : 'Upload'}</span>
                </button>
                {aboutContent.resume_url && (
                  <button
                    type="button"
                    onClick={handleDeleteResumeContent}
                    className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 text-xs shrink-0"
                  >
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#26292D] flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90"
            >
              <Save size={15} />
              <span>{saving ? 'Saving...' : 'Save About Section'}</span>
            </button>
          </div>
        </form>
      )}

      {/* ── CONTACT TAB ── */}
      {activeTab === 'contact' && (
        <form onSubmit={handleSaveContact} className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-4 text-xs">
          <div>
            <label className="block font-mono text-slate-400 mb-1.5">CONTACT HEADING</label>
            <input
              type="text"
              value={contactContent.heading || ''}
              onChange={(e) => setContactContent({ ...contactContent, heading: e.target.value })}
              className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
            />
          </div>

          <div>
            <label className="block font-mono text-slate-400 mb-1.5">DESCRIPTION / CALL TO ACTION</label>
            <textarea
              rows={3}
              value={contactContent.description || ''}
              onChange={(e) => setContactContent({ ...contactContent, description: e.target.value })}
              className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-slate-400 mb-1.5">CONTACT EMAIL ADDRESS</label>
              <input
                type="email"
                value={contactContent.email || ''}
                onChange={(e) => setContactContent({ ...contactContent, email: e.target.value })}
                className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-slate-400 mb-1.5">CURRENT AVAILABILITY STATUS</label>
              <input
                type="text"
                value={contactContent.availability || ''}
                onChange={(e) => setContactContent({ ...contactContent, availability: e.target.value })}
                className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#26292D] flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90"
            >
              <Save size={15} />
              <span>{saving ? 'Saving...' : 'Save Contact Copy'}</span>
            </button>
          </div>
        </form>
      )}

      {/* ── SOCIAL LINKS TAB ── */}
      {activeTab === 'social' && (
        <div className="space-y-6">
          {/* Add social link form */}
          <form onSubmit={handleAddSocial} className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-white">Add New Social Link</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-slate-400 mb-1">PLATFORM</label>
                <input
                  type="text"
                  required
                  value={newSocial.platform || ''}
                  onChange={(e) => setNewSocial({ ...newSocial, platform: e.target.value })}
                  placeholder="e.g. GitHub"
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-mono text-slate-400 mb-1">URL</label>
                <input
                  type="url"
                  required
                  value={newSocial.url || ''}
                  onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90"
              >
                <Plus size={14} />
                <span>Add Link</span>
              </button>
            </div>
          </form>

          {/* Social links list */}
          <div className="bg-[#141618] border border-[#26292D] rounded-2xl overflow-hidden divide-y divide-[#26292D]">
            {socialLinks.map((s) => (
              <div key={s.id || s.platform} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <span className="font-bold text-white">{s.platform}</span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-slate-400 hover:text-[#22D3B8] truncate max-w-sm font-mono text-[11px]"
                  >
                    {s.url}
                  </a>
                </div>
                <button
                  onClick={() => handleDeleteSocial(s.id)}
                  className="p-1.5 text-rose-400 hover:text-rose-300 rounded"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

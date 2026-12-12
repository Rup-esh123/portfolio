import React, { useEffect, useState, useRef } from 'react';
import {
  UploadCloud,
  Trash2,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
  FolderOpen,
  RefreshCw,
  ImagePlus,
  X,
  Pencil,
  Search,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useConfirm } from '../../context/ConfirmContext';

/* ── Section folders that map to Supabase Storage paths ── */
const SECTIONS = [
  { key: 'projects',      label: 'Projects',       description: 'Project banner / mockup images' },
  { key: 'hero',          label: 'Hero',            description: 'Hero background and profile photo' },
  { key: 'about',         label: 'About',           description: 'About section photos and assets' },
  { key: 'certificates',  label: 'Certificates',    description: 'Award and certificate scans' },
  { key: 'skills',        label: 'Skills / Icons',  description: 'Tech-stack icons and skill images' },
  { key: 'uploads',       label: 'General',         description: 'Miscellaneous uploads' },
];

interface MediaItem {
  name: string;
  id: string;
  created_at: string;
  metadata?: { size?: number; mimetype?: string };
  publicUrl: string;
  folder: string;
}

export const AdminMedia: React.FC = () => {
  const { isConfigured } = useAdminAuth();
  const { confirm } = useConfirm();
  const [activeFolder, setActiveFolder] = useState(SECTIONS[0].key);
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [replaceMode, setReplaceMode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const uploadRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);

  /* ── Helpers ── */
  const getPublicUrl = (folder: string, name: string) => {
    const { data } = supabase.storage
      .from('portfolio-media')
      .getPublicUrl(`${folder}/${name}`);
    return data.publicUrl;
  };

  const loadMedia = async (folder: string) => {
    if (!isConfigured) { setLoading(false); return; }
    setLoading(true);
    try {
      const { data, error } = await supabase.storage
        .from('portfolio-media')
        .list(folder, { limit: 200, sortBy: { column: 'created_at', order: 'desc' } });

      if (error) throw error;

      const items: MediaItem[] = (data || [])
        .filter((f) => f.name !== '.emptyFolderPlaceholder')
        .map((f) => ({
          name: f.name,
          id: f.id || f.name,
          created_at: f.created_at || '',
          metadata: f.metadata as any,
          publicUrl: getPublicUrl(folder, f.name),
          folder,
        }));

      setMediaList(items);
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Failed to load media.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setSearch('');
    setSelectedItem(null);
    loadMedia(activeFolder);
  }, [activeFolder, isConfigured]);

  /* ── Upload new file ── */
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setUploading(true);
    setStatusMessage(null);

    const results = await Promise.allSettled(
      files.map(async (file) => {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const path = `${activeFolder}/${Date.now()}-${safeName}`;
        const { error } = await supabase.storage
          .from('portfolio-media')
          .upload(path, file, { cacheControl: '3600', upsert: false });
        if (error) throw error;
        return safeName;
      })
    );

    const failed = results.filter((r) => r.status === 'rejected').length;
    const succeeded = results.length - failed;

    if (succeeded > 0)
      setStatusMessage({ type: 'success', text: `${succeeded} file${succeeded > 1 ? 's' : ''} uploaded successfully.` });
    if (failed > 0)
      setStatusMessage({ type: 'error', text: `${failed} upload(s) failed.` });

    setUploading(false);
    if (uploadRef.current) uploadRef.current.value = '';
    loadMedia(activeFolder);
  };

  /* ── Replace existing file (same name, overwrite) ── */
  const handleReplace = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedItem) return;

    setUploading(true);
    setStatusMessage(null);

    try {
      const path = `${selectedItem.folder}/${selectedItem.name}`;
      const { error } = await supabase.storage
        .from('portfolio-media')
        .upload(path, file, { cacheControl: '3600', upsert: true });

      if (error) throw error;
      setStatusMessage({ type: 'success', text: `"${selectedItem.name}" replaced successfully.` });
      setSelectedItem(null);
      setReplaceMode(false);
      loadMedia(activeFolder);
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Replace failed.' });
    } finally {
      setUploading(false);
      if (replaceRef.current) replaceRef.current.value = '';
    }
  };

  /* ── Delete ── */
  const handleDelete = async (item: MediaItem) => {
    const ok = await confirm({
      title: 'Do you want to delete?',
      message: `Delete "${item.name}"? This action cannot be undone.`,
      confirmText: 'OK',
      cancelText: 'Cancel',
    });
    if (!ok) return;

    try {
      const { error } = await supabase.storage
        .from('portfolio-media')
        .remove([`${item.folder}/${item.name}`]);

      if (error) throw error;
      setStatusMessage({ type: 'success', text: `"${item.name}" deleted.` });
      if (selectedItem?.name === item.name) setSelectedItem(null);
      loadMedia(activeFolder);
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Delete failed.' });
    }
  };

  /* ── Copy URL to clipboard ── */
  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const filtered = mediaList.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatSize = (bytes?: number) => {
    if (!bytes) return '—';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#26292D]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Media & Images</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Upload, replace, and delete images for any section of your portfolio.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => loadMedia(activeFolder)}
            className="p-2.5 rounded-xl border border-[#26292D] text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            title="Refresh"
          >
            <RefreshCw size={16} />
          </button>

          <label
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all shadow-sm cursor-pointer ${
              uploading || !isConfigured
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-[#22D3B8] text-black hover:bg-[#22D3B8]/90'
            }`}
          >
            <UploadCloud size={15} />
            <span>{uploading ? 'Uploading…' : 'Upload Images'}</span>
            <input
              ref={uploadRef}
              type="file"
              accept="image/*"
              multiple
              disabled={uploading || !isConfigured}
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* ── Status toast ── */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center justify-between ${
            statusMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? <Check size={15} /> : <AlertCircle size={15} />}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)}><X size={14} /></button>
        </div>
      )}

      {/* ── Supabase unconfigured notice ── */}
      {!isConfigured && (
        <div className="p-5 rounded-2xl bg-[#141618] border border-[#26292D] text-xs text-slate-400 space-y-1">
          <div className="flex items-center gap-2 text-amber-400 font-semibold mb-1">
            <AlertCircle size={15} /> Supabase Storage not connected
          </div>
          <p>Create a public bucket named <code className="text-[#22D3B8] bg-black/40 px-1 rounded">portfolio-media</code> in Supabase and add your credentials to <code className="text-white">.env</code>.</p>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ── LEFT: Section tabs ── */}
        <div className="lg:w-52 shrink-0 space-y-1">
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest px-1 mb-2">Sections</p>
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveFolder(s.key)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-left transition-all ${
                activeFolder === s.key
                  ? 'bg-[#22D3B8]/10 text-[#22D3B8] border border-[#22D3B8]/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <FolderOpen size={14} className="shrink-0" />
              <div className="min-w-0">
                <div className="font-semibold truncate">{s.label}</div>
                <div className="text-[10px] text-slate-500 truncate">{s.description}</div>
              </div>
            </button>
          ))}
        </div>

        {/* ── RIGHT: Grid + Preview panel ── */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Search bar */}
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search files…"
              className="w-full bg-[#141618] border border-[#26292D] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#22D3B8]"
            />
          </div>

          {/* Drag-and-drop upload zone */}
          <label
            className={`flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed transition-colors cursor-pointer ${
              isConfigured
                ? 'border-[#26292D] hover:border-[#22D3B8]/50 hover:bg-[#22D3B8]/5'
                : 'border-[#26292D] opacity-40 cursor-not-allowed'
            }`}
          >
            <ImagePlus size={22} className="text-slate-500" />
            <span className="text-xs text-slate-400">
              Drag & drop images here, or <span className="text-[#22D3B8] underline">browse</span>
            </span>
            <span className="text-[10px] text-slate-600">PNG, JPG, WebP, SVG — multiple files allowed</span>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploading || !isConfigured}
              onChange={handleUpload}
              className="hidden"
            />
          </label>

          {/* Image grid */}
          <div className="bg-[#141618] border border-[#26292D] rounded-2xl overflow-hidden">
            <div className="px-5 py-3 border-b border-[#26292D] flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                {SECTIONS.find(s => s.key === activeFolder)?.label} — {filtered.length} file{filtered.length !== 1 ? 's' : ''}
              </span>
            </div>

            {loading ? (
              <div className="py-16 text-center text-xs text-slate-500 font-mono">Loading…</div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center text-xs text-slate-500">
                <UploadCloud size={28} className="mx-auto mb-2 opacity-20" />
                <p>No images in this section yet.</p>
                <p className="mt-1 text-[11px]">Use the upload button or drag files above.</p>
              </div>
            ) : (
              <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                {filtered.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedItem(selectedItem?.id === item.id ? null : item)}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-all text-left ${
                      selectedItem?.id === item.id
                        ? 'border-[#22D3B8] shadow-lg shadow-[#22D3B8]/20'
                        : 'border-transparent hover:border-slate-600'
                    }`}
                  >
                    <div className="aspect-square bg-slate-900 overflow-hidden">
                      <img
                        src={item.publicUrl}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-2 bg-[#0E1012]">
                      <p className="text-[10px] text-slate-300 font-medium truncate">{item.name}</p>
                      <p className="text-[9px] text-slate-600 font-mono">{formatSize(item.metadata?.size)}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── DETAIL PANEL: shown when an image is selected ── */}
      {selectedItem && (
        <div className="bg-[#141618] border border-[#26292D] rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#26292D]">
            <span className="text-xs font-semibold text-white">Selected: {selectedItem.name}</span>
            <button onClick={() => { setSelectedItem(null); setReplaceMode(false); }} className="text-slate-400 hover:text-white">
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-0">
            {/* Preview */}
            <div className="md:w-64 shrink-0 bg-slate-900/60 flex items-center justify-center p-4 border-b md:border-b-0 md:border-r border-[#26292D]">
              <img
                src={selectedItem.publicUrl}
                alt={selectedItem.name}
                className="max-h-48 max-w-full object-contain rounded-lg"
              />
            </div>

            {/* Info & actions */}
            <div className="flex-1 p-5 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <p className="text-slate-500 font-mono mb-1">FILENAME</p>
                  <p className="text-white font-medium truncate">{selectedItem.name}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-mono mb-1">SECTION</p>
                  <p className="text-[#22D3B8] font-medium capitalize">{selectedItem.folder}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-mono mb-1">SIZE</p>
                  <p className="text-white">{formatSize(selectedItem.metadata?.size)}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-mono mb-1">TYPE</p>
                  <p className="text-white">{selectedItem.metadata?.mimetype || 'image'}</p>
                </div>
              </div>

              {/* Public URL */}
              <div>
                <p className="text-slate-500 font-mono mb-1.5">PUBLIC URL</p>
                <div className="flex items-center gap-2 bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2">
                  <span className="flex-1 text-slate-400 font-mono text-[10px] truncate">{selectedItem.publicUrl}</span>
                  <button
                    onClick={() => handleCopy(selectedItem.publicUrl)}
                    className="shrink-0 text-slate-400 hover:text-[#22D3B8] transition-colors"
                    title="Copy URL"
                  >
                    {copiedUrl === selectedItem.publicUrl ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#26292D]">
                {/* Replace */}
                {!replaceMode ? (
                  <button
                    onClick={() => setReplaceMode(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 transition-colors"
                  >
                    <Pencil size={13} />
                    <span>Replace Image</span>
                  </button>
                ) : (
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 transition-colors cursor-pointer">
                    <UploadCloud size={13} />
                    <span>{uploading ? 'Replacing…' : 'Choose replacement file'}</span>
                    <input
                      ref={replaceRef}
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={handleReplace}
                      className="hidden"
                    />
                  </label>
                )}

                {/* View in new tab */}
                <a
                  href={selectedItem.publicUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-[#26292D] text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <ExternalLink size={13} />
                  <span>Open Full Size</span>
                </a>

                {/* Copy URL */}
                <button
                  onClick={() => handleCopy(selectedItem.publicUrl)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-[#26292D] text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {copiedUrl === selectedItem.publicUrl ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  <span>{copiedUrl === selectedItem.publicUrl ? 'Copied!' : 'Copy URL'}</span>
                </button>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(selectedItem)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 transition-colors ml-auto"
                >
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

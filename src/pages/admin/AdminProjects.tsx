import React, { useEffect, useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  ExternalLink,
  Save,
  AlertCircle,
  Eye,
  EyeOff,
  Layers,
} from 'lucide-react';
import { fetchAllProjects, saveProject, deleteProject } from '../../services/portfolioService';
import { useConfirm } from '../../context/ConfirmContext';
import { CMSProject } from '../../types/cms';

export const AdminProjects: React.FC = () => {
  const { confirm } = useConfirm();
  const [projects, setProjects] = useState<CMSProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState<Partial<CMSProject> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await fetchAllProjects();
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreateNew = () => {
    setEditingProject({
      name: '',
      slug: '',
      tagline: '',
      description: '',
      full_description: '',
      problem: '',
      solution: '',
      impact: '',
      status: 'Live',
      tags: [],
      features: [],
      tech_stack: [],
      demo_url: '',
      github_url: '',
      icon: 'TrendingUp',
      display_order: projects.length + 1,
      published: true,
    });
    setIsNew(true);
  };

  const handleEdit = (project: CMSProject) => {
    setEditingProject({ ...project });
    setIsNew(false);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    const ok = await confirm({
      title: 'Do you want to delete?',
      message: 'Are you sure you want to delete this project? This action cannot be undone.',
      confirmText: 'OK',
      cancelText: 'Cancel',
    });
    if (!ok) return;

    try {
      const res = await deleteProject(id);
      if (res.error) {
        setStatusMessage({ type: 'error', text: res.error.message || 'Failed to delete project.' });
      } else {
        setStatusMessage({ type: 'success', text: 'Project deleted successfully.' });
        setProjects((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleTogglePublish = async (project: CMSProject) => {
    try {
      const updated = { ...project, published: !project.published };
      const res = await saveProject(updated);
      if (res.error) {
        setStatusMessage({ type: 'error', text: res.error.message || 'Failed to update status.' });
      } else {
        setStatusMessage({
          type: 'success',
          text: `Project ${updated.published ? 'published' : 'unpublished'}.`,
        });
        loadProjects();
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.name) {
      setStatusMessage({ type: 'error', text: 'Project name is required.' });
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    // Auto slugify if missing
    const slug =
      editingProject.slug ||
      editingProject.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const payload = {
      ...editingProject,
      slug,
    };

    try {
      const res = await saveProject(payload);
      if (res.error) {
        setStatusMessage({ type: 'error', text: res.error.message || 'Failed to save project.' });
      } else {
        setStatusMessage({ type: 'success', text: 'Project saved successfully!' });
        setEditingProject(null);
        loadProjects();
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Error occurred.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#26292D]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Project Management</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Create, edit, reorder, and publish projects to your portfolio.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold text-xs hover:bg-[#22D3B8]/90 transition-all shadow-sm"
        >
          <Plus size={16} />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Status Feedback Toast/Alert */}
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

      {/* Projects List */}
      <div className="bg-[#141618] border border-[#26292D] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 sm:p-5 border-b border-[#26292D] flex items-center justify-between">
          <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">
            All Projects ({projects.length})
          </span>
        </div>

        <div className="divide-y divide-[#26292D]">
          {loading ? (
            <div className="p-8 text-center text-xs text-slate-500 font-mono">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">No projects found. Click Add New Project to begin.</div>
          ) : (
            projects.map((p) => (
              <div
                key={p.slug}
                className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${p.icon_bg || 'bg-slate-800 border-slate-700'}`}>
                    <Layers size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-sm text-white">{p.name}</h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400">
                        /{p.slug}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${p.published !== false
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}
                      >
                        {p.published !== false ? 'Published' : 'Draft'}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#22D3B8]/10 text-[#22D3B8] border border-[#22D3B8]/20">
                        {p.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-1 max-w-2xl">
                      {p.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <button
                    onClick={() => handleTogglePublish(p)}
                    title={p.published !== false ? 'Unpublish' : 'Publish'}
                    className={`p-2 rounded-lg text-xs border transition-colors ${p.published !== false
                        ? 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10'
                        : 'border-slate-700 text-slate-400 hover:bg-white/5'
                      }`}
                  >
                    {p.published !== false ? <Eye size={15} /> : <EyeOff size={15} />}
                  </button>

                  <a
                    href={`/projects/${p.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    title="Preview public page"
                    className="p-2 rounded-lg border border-[#26292D] text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <ExternalLink size={15} />
                  </a>

                  <button
                    onClick={() => handleEdit(p)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#26292D] text-xs text-slate-200 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Edit2 size={13} />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="p-2 rounded-lg border border-rose-500/20 text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Edit / Create Modal or Drawer */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-[#141618] border-l border-[#26292D] h-screen overflow-y-auto p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#26292D] mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {isNew ? 'Create New Project' : `Edit "${editingProject.name}"`}
                  </h2>
                  <p className="text-xs text-slate-400">All fields are dynamically synced to your public website.</p>
                </div>
                <button
                  onClick={() => setEditingProject(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5"
                >
                  <X size={20} />
                </button>
              </div>

              <form id="project-form" onSubmit={handleSave} className="space-y-4 text-xs">
                {/* Name & Slug */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-slate-400 mb-1.5">PROJECT NAME *</label>
                    <input
                      type="text"
                      required
                      value={editingProject.name || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                      placeholder="e.g. FinPilot AI"
                      className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#22D3B8]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-slate-400 mb-1.5">URL SLUG</label>
                    <input
                      type="text"
                      value={editingProject.slug || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                      placeholder="e.g. finpilot-ai"
                      className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#22D3B8]"
                    />
                  </div>
                </div>

                {/* Status & Display Order */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-mono text-slate-400 mb-1.5">STATUS</label>
                    <select
                      value={editingProject.status || 'Live'}
                      onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value })}
                      className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#22D3B8]"
                    >
                      <option value="Live">Live</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-slate-400 mb-1.5">DISPLAY ORDER</label>
                    <input
                      type="number"
                      value={editingProject.display_order ?? 1}
                      onChange={(e) => setEditingProject({ ...editingProject, display_order: parseInt(e.target.value) || 1 })}
                      className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#22D3B8]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-slate-400 mb-1.5">PUBLISHED</label>
                    <div className="pt-2 flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="published"
                        checked={editingProject.published !== false}
                        onChange={(e) => setEditingProject({ ...editingProject, published: e.target.checked })}
                        className="w-4 h-4 rounded text-[#22D3B8] focus:ring-0 bg-[#0B0C0E] border-[#26292D]"
                      />
                      <label htmlFor="published" className="text-slate-300 cursor-pointer">
                        Visible publicly
                      </label>
                    </div>
                  </div>
                </div>

                {/* Short Description */}
                <div>
                  <label className="block font-mono text-slate-400 mb-1.5">SHORT DESCRIPTION (FOR CARDS)</label>
                  <textarea
                    rows={2}
                    value={editingProject.description || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    placeholder="Short summary displayed on public cards..."
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>

                {/* Tagline */}
                <div>
                  <label className="block font-mono text-slate-400 mb-1.5">TAGLINE (SUBTITLE)</label>
                  <input
                    type="text"
                    value={editingProject.tagline || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, tagline: e.target.value })}
                    placeholder="Real-time financial document intelligence..."
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>

                {/* Full Overview Description */}
                <div>
                  <label className="block font-mono text-slate-400 mb-1.5">FULL DETAIL OVERVIEW</label>
                  <textarea
                    rows={4}
                    value={editingProject.full_description || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, full_description: e.target.value })}
                    placeholder="Comprehensive overview shown on /projects/:slug page..."
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>

                {/* Problem Statement */}
                <div>
                  <label className="block font-mono text-slate-400 mb-1.5">THE PROBLEM STATEMENT</label>
                  <textarea
                    rows={3}
                    value={editingProject.problem || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, problem: e.target.value })}
                    placeholder="What user pain point or industry inefficiency does this solve?"
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>

                {/* Architecture / Solution */}
                <div>
                  <label className="block font-mono text-slate-400 mb-1.5">ARCHITECTURE & SOLUTION</label>
                  <textarea
                    rows={3}
                    value={editingProject.solution || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                    placeholder="Technical design and architectural approach..."
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>

                {/* URLs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-slate-400 mb-1.5">LIVE DEMO URL</label>
                    <input
                      type="url"
                      value={editingProject.demo_url || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, demo_url: e.target.value })}
                      placeholder="https://example.com"
                      className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#22D3B8]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-slate-400 mb-1.5">GITHUB REPOSITORY URL</label>
                    <input
                      type="url"
                      value={editingProject.github_url || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, github_url: e.target.value })}
                      placeholder="https://github.com/..."
                      className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#22D3B8]"
                    />
                  </div>
                </div>

                {/* Image URL */}
                <div>
                  <label className="block font-mono text-slate-400 mb-1.5">IMAGE URL / BANNER</label>
                  <input
                    type="text"
                    value={editingProject.image_url || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, image_url: e.target.value })}
                    placeholder="https://... or uploaded media URL"
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>
              </form>
            </div>

            {/* Modal Footer Actions */}
            <div className="pt-6 border-t border-[#26292D] flex items-center justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-4 py-2.5 rounded-xl border border-[#26292D] text-slate-300 hover:text-white hover:bg-white/5 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="project-form"
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90 transition-all disabled:opacity-50"
              >
                <Save size={15} />
                <span>{saving ? 'Saving...' : 'Save Project'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

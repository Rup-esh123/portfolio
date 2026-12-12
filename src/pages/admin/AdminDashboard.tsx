import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderGit2,
  Wrench,
  Briefcase,
  FileText,
  Plus,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Database,
  RefreshCw,
} from 'lucide-react';
import {
  fetchAllProjects,
  fetchSkills,
  fetchExperience,
  syncAllPortfolioToDatabase,
} from '../../services/portfolioService';
import { CMSProject, CMSSkill, CMSExperience } from '../../types/cms';
import { useAdminAuth } from '../../context/AdminAuthContext';

export const AdminDashboard: React.FC = () => {
  const { isConfigured } = useAdminAuth();
  const [projects, setProjects] = useState<CMSProject[]>([]);
  const [skills, setSkills] = useState<CMSSkill[]>([]);
  const [experience, setExperience] = useState<CMSExperience[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadData = async () => {
    try {
      const [proj, skl, exp] = await Promise.all([
        fetchAllProjects(),
        fetchSkills(),
        fetchExperience(),
      ]);
      setProjects(proj);
      setSkills(skl);
      setExperience(exp);
    } catch (err) {
      console.error('Failed to load dashboard metrics:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSyncToDatabase = async () => {
    setSyncing(true);
    setSyncMsg(null);
    const res = await syncAllPortfolioToDatabase();
    setSyncing(false);
    if (res.success) {
      setSyncMsg({ type: 'success', text: 'All website content, 7 projects, 4 achievements & skills synced to Supabase!' });
      loadData();
    } else {
      setSyncMsg({ type: 'error', text: res.error || 'Sync failed.' });
    }
  };

  const publishedProjects = projects.filter((p) => p.published !== false).length;
  const draftProjects = projects.length - publishedProjects;

  return (
    <div className="space-y-8">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#26292D]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Dashboard Overview</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage, publish, and monitor your portfolio content across all sections.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#22D3B8] text-black font-semibold text-xs transition-all hover:bg-[#22D3B8]/90 shadow-sm"
          >
            <Plus size={15} />
            <span>New Project</span>
          </Link>
        </div>
      </div>

      {/* Supabase status pill + Sync All button */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#141618] border border-[#26292D] text-xs">
          <div className="flex items-center gap-2.5">
            <Database size={16} className={isConfigured ? 'text-[#22D3B8]' : 'text-amber-400'} />
            <span className="text-slate-300 font-medium">Database Connection:</span>
            <span
              className={`px-2 py-0.5 rounded-full font-mono text-[11px] ${
                isConfigured
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
              }`}
            >
              {isConfigured ? 'Supabase Realtime Connected' : 'Local Fallback Mode'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {isConfigured && (
              <button
                type="button"
                onClick={handleSyncToDatabase}
                disabled={syncing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#22D3B8]/10 hover:bg-[#22D3B8]/20 text-[#22D3B8] border border-[#22D3B8]/30 font-mono text-[11px] font-semibold transition-colors disabled:opacity-50"
              >
                <RefreshCw size={12} className={syncing ? 'animate-spin' : ''} />
                <span>{syncing ? 'Syncing...' : 'Sync Website → Database'}</span>
              </button>
            )}
            <Link to="/admin/settings" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 font-mono text-[11px]">
              Inspect Settings <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>

        {syncMsg && (
          <div
            className={`px-4 py-2.5 rounded-xl text-xs border ${
              syncMsg.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {syncMsg.text}
          </div>
        )}
      </div>

      {/* Quick Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Projects */}
        <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono text-slate-400">TOTAL PROJECTS</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              <FolderGit2 size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-2">{projects.length}</div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle2 size={12} /> {publishedProjects} published
            </span>
            <span>•</span>
            <span className="text-amber-400 font-medium flex items-center gap-1">
              <Clock size={12} /> {draftProjects} drafts
            </span>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono text-slate-400">TECH STACK SKILLS</span>
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 text-[#22D3B8] flex items-center justify-center">
              <Wrench size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-2">{skills.length}</div>
          <p className="text-xs text-slate-400">Synchronized with interactive grid</p>
        </div>

        {/* Experience Roles */}
        <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono text-slate-400">EXPERIENCE ROLES</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
              <Briefcase size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-2">{experience.length}</div>
          <p className="text-xs text-slate-400">Career journey entries</p>
        </div>
      </div>

      {/* Recent Projects Table Preview */}
      <div className="bg-[#141618] border border-[#26292D] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#26292D] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Featured Portfolio Projects</h2>
            <p className="text-xs text-slate-400">Live projects featured on your showcase</p>
          </div>
          <Link
            to="/admin/projects"
            className="text-xs font-mono text-[#22D3B8] hover:underline flex items-center gap-1"
          >
            Manage All ({projects.length}) <ArrowUpRight size={13} />
          </Link>
        </div>

        <div className="divide-y divide-[#26292D] overflow-x-auto">
          {projects.slice(0, 5).map((p) => (
            <div key={p.slug} className="p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${p.icon_bg || 'bg-slate-800 border-slate-700'}`}>
                  <Layers size={16} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white truncate">{p.name}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                        p.published !== false
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {p.published !== false ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 truncate max-w-md mt-0.5">{p.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  to={`/projects/${p.slug}`}
                  target="_blank"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 text-xs flex items-center gap-1"
                  title="View Public Page"
                >
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  to="/admin/projects"
                  className="px-3 py-1 rounded-lg text-xs bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Access Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/admin/content"
          className="p-5 rounded-2xl bg-[#141618] border border-[#26292D] hover:border-[#22D3B8]/40 transition-colors group"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <FileText size={18} />
          </div>
          <h3 className="font-bold text-sm text-white mb-1">Edit Site Content</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Update Hero headline, personal intro bio, about paragraphs, and contact email.
          </p>
        </Link>

        <Link
          to="/admin/media"
          className="p-5 rounded-2xl bg-[#141618] border border-[#26292D] hover:border-[#22D3B8]/40 transition-colors group"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 text-[#22D3B8] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <Sparkles size={18} />
          </div>
          <h3 className="font-bold text-sm text-white mb-1">Media Storage</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Upload project screenshots, certificate scans, and preview assets in Supabase Storage.
          </p>
        </Link>

        <Link
          to="/admin/skills"
          className="p-5 rounded-2xl bg-[#141618] border border-[#26292D] hover:border-[#22D3B8]/40 transition-colors group"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <Wrench size={18} />
          </div>
          <h3 className="font-bold text-sm text-white mb-1">Tech Stack Skills</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Add or reorder technical skills and customize badge colors and icons.
          </p>
        </Link>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderGit2,
  Wrench,
  Briefcase,
  GraduationCap,
  FileText,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  Award,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/admin/skills', label: 'Skills', icon: Wrench },
  { to: '/admin/achievements', label: 'Achievements', icon: Award },
  { to: '/admin/experience', label: 'Experience', icon: Briefcase },
  { to: '/admin/education', label: 'Education', icon: GraduationCap },
  { to: '/admin/content', label: 'Website Content', icon: FileText },
  { to: '/admin/media', label: 'Media & Images', icon: ImageIcon },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAdminAuth();
  const navigate = useNavigate();
  // Start open on desktop, closed on mobile
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F2F1EC] flex antialiased selection:bg-[#22D3B8]/30 selection:text-white">

      {/* ── SIDEBAR ── */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-[#141618] border-r border-[#26292D] flex flex-col justify-between z-50 transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-64' : 'w-0 overflow-hidden border-r-0'
          }`}
      >
        <div className="p-5 flex flex-col flex-1 overflow-y-auto overflow-x-hidden w-64">

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 whitespace-nowrap ${isActive
                      ? 'bg-[#22D3B8]/10 text-[#22D3B8] border border-[#22D3B8]/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                    }`
                  }
                >
                  <Icon size={16} className="shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-[#26292D] bg-[#0E1012] space-y-2 w-64">
          {/* Live site link */}
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-[#22D3B8] hover:bg-white/[0.03] transition-colors whitespace-nowrap"
          >
            <span className="flex items-center gap-2">
              <ExternalLink size={14} />
              View Public Site
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
              Live
            </span>
          </Link>

          {/* User profile & logout */}
          <div className="pt-2 border-t border-[#26292D]/70 flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <p className="text-[11px] font-medium text-slate-300 truncate">
                {user?.email || 'admin@portfolio'}
              </p>
              <p className="text-[10px] text-[#22D3B8] font-mono">Administrator</p>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors shrink-0"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── BACKDROP (when sidebar open on small screens) ── */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* ── MAIN CONTENT AREA ── */}
      <main
        className={`flex-1 min-h-screen overflow-x-hidden flex flex-col transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'ml-0'
          }`}
      >
        {/* Top Bar with hamburger toggle + logo */}
        <div className="sticky top-0 z-30 flex items-center gap-3 px-5 py-3 bg-[#0B0C0E]/90 backdrop-blur-md border-b border-[#26292D]">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Menu size={20} />
          </button>

          {/* Logo — always visible in top bar, links to dashboard */}
          <NavLink
            to="/admin/dashboard"
            className="font-extrabold uppercase leading-none text-sm tracking-tight select-none hover:opacity-80 transition-opacity"
            aria-label="Go to Dashboard"
          >
            <span className="text-white">RUPESH<br />SAHA</span><span style={{ color: '#22D3B8' }}>.</span>
          </NavLink>
        </div>

        <div className="p-5 sm:p-8 lg:p-10 w-full max-w-[1600px] mx-auto flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import { useClock } from './hooks/useClock';
import { useScrollTop } from './hooks/useScrollTop';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { WorkSection } from './components/sections/WorkSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { ScrollToTop } from './components/ui/ScrollToTop';
import { CustomCursor } from './components/ui/CustomCursor';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })));
const SkillCategoryPage = lazy(() => import('./pages/SkillCategoryPage').then((m) => ({ default: m.SkillCategoryPage })));
const ResumePage = lazy(() => import('./pages/ResumePage').then((m) => ({ default: m.ResumePage })));

// Admin CMS Imports
import { AdminAuthProvider } from './context/AdminAuthContext';
import { ConfirmProvider } from './context/ConfirmContext';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import { AdminLayout } from './components/admin/AdminLayout';

// Code-Split Admin Pages for optimal visitor performance
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));
const AdminProjects = lazy(() => import('./pages/admin/AdminProjects').then((m) => ({ default: m.AdminProjects })));
const AdminSkills = lazy(() => import('./pages/admin/AdminSkills').then((m) => ({ default: m.AdminSkills })));
const AdminExperience = lazy(() => import('./pages/admin/AdminExperience').then((m) => ({ default: m.AdminExperience })));
const AdminEducation = lazy(() => import('./pages/admin/AdminEducation').then((m) => ({ default: m.AdminEducation })));
const AdminContent = lazy(() => import('./pages/admin/AdminContent').then((m) => ({ default: m.AdminContent })));
const AdminMedia = lazy(() => import('./pages/admin/AdminMedia').then((m) => ({ default: m.AdminMedia })));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings').then((m) => ({ default: m.AdminSettings })));
const AdminAchievements = lazy(() => import('./pages/admin/AdminAchievements').then((m) => ({ default: m.AdminAchievements })));

const AdminLoadingFallback = () => (
  <div className="min-h-screen bg-[#0B0C0E] flex flex-col items-center justify-center text-slate-400 font-mono text-xs gap-3">
    <div className="w-8 h-8 rounded-full border-2 border-[#22D3B8] border-t-transparent animate-spin" />
    <span>Loading CMS...</span>
  </div>
);

export default function App() {
  useSmoothScroll();
  const { theme, toggleTheme, colors } = useTheme();
  const clockText = useClock();
  const showTop = useScrollTop();
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith('/admin');
  const isResumeRoute = location.pathname === '/resume';

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }, [location.pathname, location.hash]);

  return (
    <AdminAuthProvider>
      <ConfirmProvider>
        <div
          style={{
            background: isAdminRoute || isResumeRoute ? '#0B0C0E' : colors.bg,
            color: isAdminRoute || isResumeRoute ? '#F2F1EC' : colors.ink,
            fontFamily: 'Inter, sans-serif',
          }}
          className="min-h-screen antialiased selection:bg-[#22D3B8] selection:text-black"
        >
        {/* Custom cursor on public portfolio routes only (not on admin or resume viewer) */}
        {!isAdminRoute && !isResumeRoute && <CustomCursor />}

        <ErrorBoundary>
        <Routes>
          {/* ── ADMIN CMS ROUTES (Code-Split) ── */}
          <Route
            path="/admin/login"
            element={
              <Suspense fallback={<AdminLoadingFallback />}>
                <div className="admin-zone">
                  <AdminLoginPage />
                </div>
              </Suspense>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Suspense fallback={<AdminLoadingFallback />}>
                  <div className="admin-zone h-full">
                    <AdminLayout />
                  </div>
                </Suspense>
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="skills" element={<AdminSkills />} />
            <Route path="achievements" element={<AdminAchievements />} />
            <Route path="experience" element={<AdminExperience />} />
            <Route path="education" element={<AdminEducation />} />
            <Route path="content" element={<AdminContent />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* ── PUBLIC PORTFOLIO HOMEPAGE ── */}
          <Route
            path="/"
            element={
              <div className="relative w-full">
                {/* Sticky Hero: Pinned in viewport during initial scroll */}
                <div className="sticky top-0 z-10 w-full min-h-[100dvh] transform-gpu">
                  <HeroSection theme={theme} toggleTheme={toggleTheme} />
                </div>

                {/* Overlapping Content: Slides up physically over the Hero as user scrolls */}
                <div
                  className="relative z-20 transform-gpu shadow-[0_-20px_50px_rgba(0,0,0,0.25)] rounded-t-[28px] sm:rounded-t-[36px] lg:rounded-t-none border-t border-black/5 dark:border-white/5 lg:border-t-0"
                  style={{
                    background: colors.bg,
                  }}
                >
                  <AboutSection c={colors} clockText={clockText} />
                  <SkillsSection c={colors} />
                  <WorkSection c={colors} />
                  <AchievementsSection c={colors} />
                  <ContactSection c={colors} />
                  {showTop && <ScrollToTop c={colors} />}
                </div>
              </div>
            }
          />

          {/* ── DEDICATED FULL PROJECTS COLLECTION PAGE ── */}
          <Route
            path="/projects"
            element={
              <Suspense fallback={<div className="min-h-screen" style={{ background: colors.bg }} />}>
                <ProjectsPage
                  theme={theme}
                  toggleTheme={toggleTheme}
                  c={colors}
                />
              </Suspense>
            }
          />

          {/* ── DEDICATED INDIVIDUAL PROJECT DETAIL PAGES ── */}
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={<div className="min-h-screen" style={{ background: colors.bg }} />}>
                <ProjectDetailPage
                  theme={theme}
                  toggleTheme={toggleTheme}
                  c={colors}
                />
              </Suspense>
            }
          />

          {/* ── DEDICATED SKILLS & TECHNOLOGIES CATEGORY PAGES ── */}
          <Route
            path="/skills"
            element={<Navigate to="/skills/programming-languages" replace />}
          />
          <Route
            path="/skills/:slug"
            element={
              <Suspense fallback={<div className="min-h-screen" style={{ background: colors.bg }} />}>
                <SkillCategoryPage
                  theme={theme}
                  toggleTheme={toggleTheme}
                  c={colors}
                />
              </Suspense>
            }
          />

          {/* ── DEDICATED RESUME PAGE ── */}
          <Route
            path="/resume"
            element={
              <Suspense fallback={<div className="min-h-screen bg-[#0B0C0E]" />}>
                <div className="admin-zone min-h-screen">
                  <ResumePage />
                </div>
              </Suspense>
            }
          />

          {/* ── CATCH-ALL REDIRECT / FALLBACK ROUTE ── */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
        </ErrorBoundary>
      </div>
      </ConfirmProvider>
    </AdminAuthProvider>
  );
}

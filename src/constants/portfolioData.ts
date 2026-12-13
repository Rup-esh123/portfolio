import { ThemeConfig, SkillItem, ProjectItem, AchievementItem, JourneyData } from '../types/portfolio';

export const ACCENT = "#22D3B8";
export const ACCENT2 = "#7C5CFF";

export const THEMES: ThemeConfig = {
  dark: {
    bg: "#0B0C0E url('/dark_bg.jpg') center top / 100% auto repeat-y",
    surface: "#141618",
    surface2: "#1C1F22",
    border: "#26292D",
    ink: "#F2F1EC",
    muted: "#8A8F98",
  },
  light: {
    bg: "#FAFAF7 url('/light_bg.jpg') center top / 100% auto repeat-y",
    surface: "#F1F1EC",
    surface2: "#E8E8E1",
    border: "#DCDCD4",
    ink: "#111214",
    muted: "#5B5F66",
  },
};

export const HEAT_COLORS = ["", "#123A34", "#1B5C51", "#22886F", "#22D3B8"];

export const SKILLS: SkillItem[] = [
  { name: "Python", color: "#3776AB" },
  { name: "C", color: "#5C6BC0" },
  { name: "C++", color: "#00599C" },
  { name: "Java", color: "#E76F00" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "HTML", color: "#E34F26" },
  { name: "Tailwind CSS", color: "#38BDF8" },
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#FFFFFF" },
  { name: "Node.js", color: "#3C873A" },
  { name: "MongoDB", color: "#47A248" },
  { name: "SQL", color: ACCENT },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: "DHRUVA",
    status: "Live",
    statusColor: ACCENT,
    gradient: "linear-gradient(135deg,#DCEFFB,#93C5FD)",
    tech: ["React", "Node.js", "Supabase", "RAG"],
    description: "A portal for polar research, knowledge repository, media and public outreach.",
    icon: "Compass",
    borderColor: "rgba(59, 130, 246, 0.4)",
    iconBg: "bg-blue-600/20 text-blue-300 border-blue-500/30",
  },
  {
    name: "FinPilot AI",
    status: "Live",
    statusColor: ACCENT,
    gradient: "linear-gradient(135deg,#D9F4EC,#A8E4D0)",
    tech: ["React", "Node.js", "AI/ML", "Supabase"],
    description: "An AI-powered personal finance manager that analyses spending and suggests savings & investments.",
    icon: "TrendingUp",
    borderColor: "rgba(34, 211, 184, 0.35)",
    iconBg: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  },
  {
    name: "Passport Sathi",
    status: "Live",
    statusColor: ACCENT,
    gradient: "linear-gradient(135deg,#DCEFFB,#AFCFEE)",
    tech: ["React", "Express", "PostgreSQL", "Supabase"],
    description: "A passport automation system to streamline application, tracking and document management.",
    icon: "Globe",
    borderColor: "rgba(124, 92, 255, 0.4)",
    iconBg: "bg-purple-600/20 text-purple-300 border-purple-500/30",
  },
  {
    name: "docTalk",
    status: "In Progress",
    statusColor: ACCENT2,
    gradient: "linear-gradient(135deg,#FDE9D9,#F7C9A8)",
    tech: ["React", "Node.js", "PostgreSQL", "Jitsi"],
    description: "Online doctor consultation platform with appointments, video calls, e-prescriptions & tests.",
    icon: "Plus",
    borderColor: "rgba(34, 211, 184, 0.25)",
    iconBg: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  },
  {
    name: "TrustRAG",
    status: "In Progress",
    statusColor: ACCENT2,
    gradient: "linear-gradient(135deg,#E7DEFB,#C6B4F2)",
    tech: ["Python", "RAG", "LLM", "FAISS"],
    description: "A RAG-based QA system that reduces LLM hallucination and improves answer reliability.",
    icon: "Layers",
    borderColor: "rgba(168, 85, 247, 0.35)",
    iconBg: "bg-purple-600/20 text-purple-300 border-purple-500/30",
  },
  {
    name: "PlantGuard",
    status: "Live",
    statusColor: ACCENT,
    gradient: "linear-gradient(135deg,#D9F4EC,#A8E4D0)",
    tech: ["Python", "TensorFlow", "CNN", "OpenCV"],
    description: "A CNN-based plant disease detection system that identifies and classifies plant diseases from leaf images.",
    icon: "Layers",
    borderColor: "rgba(34, 211, 184, 0.35)",
    iconBg: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  },
  {
    name: "Smart Plant Monitoring & Irrigation",
    status: "Live",
    statusColor: ACCENT,
    gradient: "linear-gradient(135deg,#DCFCE7,#86EFAC)",
    tech: ["IoT", "ESP32", "DHT11", "Relay", "LCD"],
    description: "An IoT-based system that monitors soil moisture, temperature, and light, and automates plant irrigation.",
    icon: "Globe",
    borderColor: "rgba(34, 197, 94, 0.35)",
    iconBg: "bg-green-500/20 text-green-400 border-green-500/30",
  },
];

export const ALL_PROJECTS: ProjectItem[] = [
  ...PROJECTS,
];


export const ACHIEVEMENTS: AchievementItem[] = [
  { icon: "🏆", text: "Winner — College Hackathon 2025" },
  { icon: "🥈", text: "2nd Runner-Up — National Coding Championship" },
  { icon: "🎖️", text: "Top 50 Finalist — Smart India Hackathon" },
  { icon: "📜", text: "Certified Full-Stack Web Developer" },
];

export const JOURNEY: JourneyData = {
  experience: [
    { initials: "PC", title: "Software Engineer", org: "Placeholder Company", date: "PRESENT" },
    { initials: "FL", title: "Full-Stack Developer", org: "Freelance", date: "2024 – PRESENT" },
  ],
  internship: [
    { initials: "WD", title: "Web Development Intern", org: "Placeholder Startup", date: "SUMMER 2025" },
    { initials: "SE", title: "Software Engineering Intern", org: "Placeholder Company", date: "2024" },
  ],
  education: [
    { initials: "BT", title: "B.Tech, Computer Science", org: "Placeholder University", date: "2022 – 2026" },
    { initials: "HS", title: "Higher Secondary, Science", org: "Placeholder School", date: "2020 – 2022" },
  ],
};

export const TILE_GRADIENTS = [
  "linear-gradient(135deg,#FDE9D9,#F7C9A8)",
  "linear-gradient(135deg,#DCEFFB,#AFCFEE)",
  "linear-gradient(135deg,#E7DEFB,#C6B4F2)",
  "linear-gradient(135deg,#D9F4EC,#A8E4D0)",
  "linear-gradient(135deg,#FCE4EC,#F3B8CC)",
  "linear-gradient(135deg,#FFF3D6,#FBE0A0)",
];

export function generateHeatmapData(): number[] {
  return Array.from({ length: 53 * 7 }, () => {
    const r = Math.random();
    if (r > 0.95) return 4;
    if (r > 0.88) return 3;
    if (r > 0.75) return 2;
    if (r > 0.55) return 1;
    return 0;
  });
}

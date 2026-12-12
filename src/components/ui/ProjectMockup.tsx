import React from 'react';

interface BannerProps {
  src: string;
  alt: string;
  flush?: boolean;
}

const ProjectBanner: React.FC<BannerProps> = ({ src, alt, flush = false }) => {
  return (
    <div
      className={`w-full h-full bg-[#0B0C0E] flex flex-col overflow-hidden relative select-none ${
        flush ? 'rounded-none' : 'rounded-xl sm:rounded-2xl'
      }`}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

export const DhruvaMockup: React.FC<{ flush?: boolean }> = ({ flush = false }) => (
  <ProjectBanner src="/dhruva_preview.jpg" alt="DHRUVA — Polar Science Outreach Portal" flush={flush} />
);

export const FinPilotMockup: React.FC<{ flush?: boolean }> = ({ flush = false }) => (
  <ProjectBanner src="/finpilot_preview.jpg" alt="FinPilot AI — Smart Personal Finance Manager" flush={flush} />
);

export const PassportSathiMockup: React.FC<{ flush?: boolean }> = ({ flush = false }) => (
  <ProjectBanner src="/passportsathi_preview.jpg" alt="Passport Sathi — Automated Passport Workflow" flush={flush} />
);

export const DocTalkMockup: React.FC<{ flush?: boolean }> = ({ flush = false }) => (
  <ProjectBanner src="/doctalk_preview.jpg" alt="docTalk — Online Doctor Consultation Platform" flush={flush} />
);

export const TrustRAGMockup: React.FC<{ flush?: boolean }> = ({ flush = false }) => (
  <ProjectBanner src="/trustrag_preview.jpg" alt="TrustRAG — High-Assurance RAG System" flush={flush} />
);

export const PlantGuardMockup: React.FC<{ flush?: boolean }> = ({ flush = false }) => (
  <ProjectBanner src="/plantguard_preview.jpg" alt="PlantGuard — CNN Plant Disease Detection" flush={flush} />
);

export const SmartPlantMockup: React.FC<{ flush?: boolean }> = ({ flush = false }) => (
  <ProjectBanner src="/smartplant_preview.jpg" alt="Smart Plant Monitoring & Irrigation" flush={flush} />
);

/* ─────────────────────────────────────────────────────────────────────────────
   Main Selector Component
   ───────────────────────────────────────────────────────────────────────────── */
export const ProjectMockup: React.FC<{ projectName: string; flush?: boolean }> = ({
  projectName,
  flush = false,
}) => {
  const norm = projectName.toLowerCase().replace(/[^a-z0-9]/g, '');

  if (norm.includes('dhruva')) {
    return <DhruvaMockup flush={flush} />;
  }
  if (norm.includes('finpilot')) {
    return <FinPilotMockup flush={flush} />;
  }
  if (norm.includes('passport')) {
    return <PassportSathiMockup flush={flush} />;
  }
  if (norm.includes('doctalk')) {
    return <DocTalkMockup flush={flush} />;
  }
  if (norm.includes('trustrag') || norm.includes('rag')) {
    return <TrustRAGMockup flush={flush} />;
  }
  if (norm.includes('plantguard')) {
    return <PlantGuardMockup flush={flush} />;
  }
  if (norm.includes('smartplant') || norm.includes('irrigation')) {
    return <SmartPlantMockup flush={flush} />;
  }

  // Generic fallback if new project added
  return (
    <div
      className={`w-full h-full bg-[#141618] p-4 flex items-center justify-center ${
        flush ? 'rounded-none' : 'rounded-xl sm:rounded-2xl'
      }`}
    >
      <div className="w-full h-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-4 flex flex-col justify-center items-center text-white">
        <h4 className="font-bold text-base uppercase tracking-tight">{projectName}</h4>
      </div>
    </div>
  );
};

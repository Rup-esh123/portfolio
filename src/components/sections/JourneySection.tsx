import React, { useState, useEffect } from 'react';
import { Reveal } from '../ui/Reveal';
import { ThemeColors } from '../../types/portfolio';
import { ACCENT, JOURNEY } from '../../constants/portfolioData';
import { fetchExperience, fetchEducation } from '../../services/portfolioService';
import { CMSExperience, CMSEducation } from '../../types/cms';

interface JourneySectionProps {
  c: ThemeColors;
}

type TabType = 'experience' | 'education';

export const JourneySection: React.FC<JourneySectionProps> = ({ c }) => {
  const [activeTab, setActiveTab] = useState<TabType>('experience');
  const [experiences, setExperiences] = useState<CMSExperience[]>([]);
  const [educationList, setEducationList] = useState<CMSEducation[]>([]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([fetchExperience(), fetchEducation()]).then(([exp, edu]) => {
      if (isMounted) {
        if (exp && exp.length > 0) setExperiences(exp);
        if (edu && edu.length > 0) setEducationList(edu);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const cardStyle = { background: c.surface, border: `1px solid ${c.border}` };

  const currentItems =
    activeTab === 'experience'
      ? experiences.length > 0
        ? experiences.map((item) => ({
            title: item.role,
            org: item.company,
            date: item.period,
            desc: item.description,
            initials: item.company.slice(0, 2).toUpperCase(),
          }))
        : JOURNEY.experience.map((item) => ({
            title: item.title,
            org: item.org,
            date: item.date,
            desc: '',
            initials: item.initials,
          }))
      : educationList.length > 0
      ? educationList.map((item) => ({
          title: item.degree,
          org: item.institution,
          date: item.period,
          desc: item.details || '',
          initials: item.institution.slice(0, 2).toUpperCase(),
        }))
      : JOURNEY.education.map((item) => ({
          title: item.title,
          org: item.org,
          date: item.date,
          desc: '',
          initials: item.initials,
        }));

  return (
    <section id="journey" className="py-20 sm:py-24 px-5 sm:px-8 md:px-12" style={{ borderBottom: `1px solid ${c.border}` }}>
      <div className="max-w-6xl mx-auto">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <h2 className="font-bold text-3xl sm:text-4xl mb-3" style={{ color: c.ink }}>
              My Journey
            </h2>
            <p className="text-sm sm:text-base" style={{ color: c.muted }}>
              Academic background and professional experience in software engineering:
            </p>
          </div>
          <div
            className="inline-flex p-1 rounded-full self-start"
            style={{ background: c.surface, border: `1px solid ${c.border}` }}
          >
            {(['experience', 'education'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-5 py-2 rounded-full text-xs sm:text-sm font-semibold capitalize transition-all duration-200"
                style={
                  activeTab === tab
                    ? { background: ACCENT, color: '#000000' }
                    : { color: c.muted }
                }
              >
                {tab}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {currentItems.map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="rs-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1" style={cardStyle}>
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-xs shrink-0"
                  style={{ background: c.surface2, color: ACCENT }}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-base sm:text-lg truncate" style={{ color: c.ink }}>
                    {item.title}
                  </p>
                  <p className="text-xs sm:text-sm truncate" style={{ color: c.muted }}>
                    {item.org}
                  </p>
                </div>
              </div>

              {item.desc && (
                <p className="text-xs leading-relaxed mb-4 line-clamp-3" style={{ color: c.muted }}>
                  {item.desc}
                </p>
              )}

              <span
                className="text-[11px] font-mono px-3 py-1 rounded-full inline-block"
                style={{ background: c.surface2, color: c.muted }}
              >
                {item.date}
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

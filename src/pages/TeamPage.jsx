import { memo, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { User, RotateCw } from 'lucide-react';
import { PageHeader3D } from '../components/PageHeader3D';
import { usePageMeta } from '../hooks/usePageMeta';
import teamData from '../data/team.json';

const TeamFlipCard = memo(function TeamFlipCard({ member, isHi, isFlipped, onToggle }) {
  return (
    <div
      className="perspective-1000 h-72 cursor-pointer"
      onClick={() => onToggle(member.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onToggle(member.id)}
      aria-label={`Flip card for ${member.name}`}
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        <div className="glass-card backface-hidden absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-forest/10 text-forest">
            <User className="h-9 w-9" />
          </div>
          <h2 className="font-display text-lg font-bold text-forest">{member.name}</h2>
          <p className="mt-1 text-xs font-semibold text-leaf">
            {isHi ? member.roleHi : member.roleEn}
          </p>
          <span className="mt-5 inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
            <RotateCw className="h-3 w-3" /> Tap to flip
          </span>
        </div>
        <div className="glass-card-dark backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-cream">
          <h3 className="font-display text-lg font-bold text-marigold-soft">{member.name}</h3>
          <p className="mt-3 text-xs leading-relaxed text-cream/90">
            {isHi ? member.bioHi : member.bioEn}
          </p>
          <span className="mt-5 inline-flex items-center gap-1 text-[11px] text-cream/70">
            <RotateCw className="h-3 w-3" /> Tap to return
          </span>
        </div>
      </div>
    </div>
  );
});

export default function TeamPage() {
  const { i18n } = useTranslation();
  const isHi = i18n.language === 'hi';
  const [flipped, setFlipped] = useState({});

  usePageMeta('Our Team & Directors', 'Board members, directors, and advisors placeholder profiles for Oorja Health Care Foundation.');

  const toggle = useCallback((id) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <div>
      <PageHeader3D
        eyebrow={isHi ? 'हमारी टीम / निदेशक' : 'Governance & Team'}
        title={isHi ? 'निदेशक मंडल एवं सलाहकार' : 'Our Team & Directors'}
        subtitle={
          isHi
            ? 'विवरण देखने के लिए किसी भी कार्ड पर क्लिक करें। वास्तविक नाम और परिचय सत्यापन के बाद जोड़े जाएंगे।'
            : 'Tap any card to flip it. Placeholder names are used intentionally until verified board details are provided.'
        }
        theme="canopy"
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-marigold/40 bg-marigold/15 px-5 py-3 text-sm text-forest">
          <strong>Placeholder Notice:</strong> No team members or credentials have been invented. Replace `[Director Name]` entries in `src/data/team.json`.
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamData.map((member) => (
            <TeamFlipCard
              key={member.id}
              member={member}
              isHi={isHi}
              isFlipped={!!flipped[member.id]}
              onToggle={toggle}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Radio } from 'lucide-react';
import { FLOATING_TECH_BADGES, SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';
import { GenAIVisual } from './ui/GenAIVisual';
import { Python3DGraphic } from './ui/Python3DGraphic';
import { SectionHeader } from './ui/SectionHeader';
import { SkillConstellation } from './ui/SkillConstellation';
import { SpotlightCard } from './ui/SpotlightCard';
import { TechIcon3D } from './ui/TechIcon3D';

const STAGE_STYLES = {
  'Core Foundation': 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#BFDBFE]',
  'Actively Using': 'border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#DDD6FE]',
  'Hands-on Learning': 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200',
  Exploring: 'border-white/[0.14] bg-white/[0.04] text-[#CBD0E6]',
};

const GROUP_CATEGORIES = SKILL_CATEGORIES.filter((cat) => cat.id !== 'all');

function SkillCard({ skill, idx, isHighlighted, onSelectRelated }) {
  const isBlue = skill.accent === 'blue';
  const stageClass = STAGE_STYLES[skill.stage] || STAGE_STYLES.Exploring;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.4,
        delay: Math.min((idx % 3) * 0.06, 0.18),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <SpotlightCard
        maxTilt={3}
        className={`card-surface hairline-top group flex h-full flex-col rounded-2xl p-5 sm:p-6 ${
          isHighlighted
            ? 'border-[#8B5CF6]/65 shadow-[0_0_32px_-12px_rgba(139,92,246,0.55)]'
            : ''
        }`}
      >
        {/* Top Row: Interactive 3D Icon + Title + Honest Stage Pill */}
        <div className="flex items-start gap-3.5">
          <TechIcon3D
            name={skill.icon}
            accent={skill.accent}
            delay={Math.min((idx % 3) * 0.05, 0.15)}
          />
          <div className="min-w-0 flex-1">
            <h4 className="font-display text-[16px] font-semibold leading-snug text-[#F5F5FA] transition-colors group-hover:text-white">
              {skill.name}
            </h4>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider ${stageClass}`}
              >
                {skill.stage}
              </span>
            </div>
          </div>
        </div>

        {/* Concise Practical Context */}
        <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-[#A4A7BE]">
          {skill.context}
        </p>

        {/* Bottom Connection Strip — uniform visual baseline across every card */}
        <div className="mt-5 flex min-h-[30px] flex-wrap items-center gap-1.5 border-t border-white/[0.07] pt-3.5">
          <span
            className={`mr-1 h-1.5 w-1.5 rounded-full ${
              isBlue ? 'bg-[#60A5FA]' : 'bg-[#A78BFA]'
            }`}
            aria-hidden="true"
          />
          {skill.related.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => onSelectRelated(label)}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[9.5px] text-[#B8BCD2] transition hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/12 hover:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [highlightedId, setHighlightedId] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleGroups =
    activeCategory === 'all'
      ? GROUP_CATEGORIES
      : GROUP_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const pulseSkillCard = (skillId) => {
    setHighlightedId(skillId);
    window.setTimeout(() => {
      setHighlightedId((curr) => (curr === skillId ? null : curr));
    }, 1800);
  };

  const handleConstellationSelect = (skillId) => {
    const matched = SKILLS.find((item) => item.id === skillId);
    if (matched) {
      if (activeCategory !== 'all' && activeCategory !== matched.category) {
        setActiveCategory('all');
      }
      pulseSkillCard(matched.id);
    }
  };

  const handleSelectRelated = (label) => {
    const matched = SKILLS.find((item) => item.name.toLowerCase() === label.toLowerCase());
    if (matched) {
      if (activeCategory !== 'all' && activeCategory !== matched.category) {
        setActiveCategory(matched.category);
      }
      pulseSkillCard(matched.id);
    }
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#04050A] py-24 sm:py-28 lg:py-32"
    >
      {/* Atmospheric Purple & Electric-Blue Ambient Lighting */}
      <div
        className="pointer-events-none absolute right-[-8%] top-20 h-[480px] w-[480px] rounded-full opacity-22 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.48), transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[-8%] bottom-24 h-[460px] w-[460px] rounded-full opacity-22 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Python, Generative AI &"
          highlight="modern web craft."
          description="Organized across Programming, AI & GenAI, Web Development, and Tools. No synthetic percentages are used—each card honestly notes my current learning stage."
        />

        {/* Animated Python 3D Graphic + Generative AI Visual Showcase */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <Python3DGraphic />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <GenAIVisual />
          </motion.div>
        </div>

        {/* Floating Technology Badges */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          aria-label="Key technology highlights"
        >
          {FLOATING_TECH_BADGES.map((badge, index) => (
            <motion.span
              key={badge.label}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: index % 2 === 0 ? [0, -4, 0] : [0, 4, 0] }
              }
              transition={{
                duration: 4.4 + (index % 4) * 0.65,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: index * 0.14,
              }}
              className={`glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition hover:scale-[1.04] ${
                badge.accent === 'blue'
                  ? 'border-[#3B82F6]/30 text-[#DBEAFE]'
                  : 'border-[#8B5CF6]/30 text-[#EDE9FE]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  badge.accent === 'blue' ? 'bg-[#60A5FA]' : 'bg-[#A78BFA]'
                }`}
                aria-hidden="true"
              />
              {badge.label}
            </motion.span>
          ))}
        </div>

        {/* Interactive Technology Connections Constellation */}
        <SkillConstellation onSelectSkill={handleConstellationSelect} />

        {/* Category Filter Tabs */}
        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex max-w-full flex-wrap gap-1.5 rounded-xl border border-white/[0.09] bg-[#0B0C14]/90 p-1.5"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected ? 'text-white' : 'text-[#9698AE] hover:text-[#E5E6F2]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-white/[0.12] bg-gradient-to-r from-[#8B5CF6]/30 to-[#3B82F6]/24"
                    />
                  ) : null}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-[#8386A0]">
            4 Categories · {SKILLS.length} Technologies
          </span>
        </div>

        {/* Separated Category Blocks with Uniform Animated Skill Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 space-y-12"
          >
            {visibleGroups.map((group) => {
              const groupSkills = SKILLS.filter((skill) => skill.category === group.id);
              const isBlue = group.accent === 'blue';

              return (
                <div key={group.id}>
                  {/* Category Header Rule */}
                  <div className="mb-6 flex flex-col gap-2 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-editorial text-xl font-bold ${
                          isBlue ? 'text-[#60A5FA]' : 'text-[#A78BFA]'
                        }`}
                      >
                        {group.index}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {group.label}
                      </h3>
                    </div>
                    <p className="max-w-md text-xs leading-relaxed text-[#9295B0] sm:text-right sm:text-[13px]">
                      {group.description}
                    </p>
                  </div>

                  {/* Visually Consistent Responsive Grid */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {groupSkills.map((skill, idx) => (
                      <SkillCard
                        key={skill.id}
                        skill={skill}
                        idx={idx}
                        isHighlighted={highlightedId === skill.id}
                        onSelectRelated={handleSelectRelated}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Honest Transparency Footer + IoT Continuity */}
        <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-[#080A12]/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] leading-relaxed text-[#8588A2]">
            Stage labels reflect current coursework and hands-on project practice—no invented percentages or expert-level claims.
          </p>
          <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#3B82F6]/25 bg-[#3B82F6]/10 px-3 py-1 font-mono text-[10.5px] text-[#BFDBFE] sm:self-auto">
            <Radio className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
            Also Exploring: IoT
          </span>
        </div>
      </div>
    </section>
  );
}

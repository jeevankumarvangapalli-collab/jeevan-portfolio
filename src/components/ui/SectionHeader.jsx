import { motion } from 'framer-motion';

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  id,
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${isCentered ? 'mx-auto text-center' : ''}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-6 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="text-3xl font-semibold leading-[1.12] tracking-tight text-[#F4F4F8] sm:text-4xl lg:text-[2.65rem]"
      >
        {title}{' '}
        {highlight ? <span className="text-accent-gradient">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1B5] sm:text-base">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 px-5 sm:px-8 scroll-mt-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] [text-wrap:balance]">
            {portfolio.education.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA]">
            {portfolio.education.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {portfolio.education.items.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="card-surface card-surface-hover card-sheen rounded-2xl p-6 sm:p-8 flex flex-col h-full"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-xl bg-[#F59E0B]/12 border border-[#F59E0B]/30 text-[#D97706] dark:text-[#F59E0B] font-mono text-xs font-bold tracking-wider inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {edu.monogram}
                </div>
                <span className="font-mono text-xs text-zinc-500 dark:text-[#71717A] whitespace-nowrap pt-1">
                  {edu.status}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] leading-snug">
                {edu.institution}
              </h3>

              <div className="mt-3 flex items-start gap-2 text-sm sm:text-[15px] font-medium text-[#D97706] dark:text-[#F59E0B]">
                <GraduationCap className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{edu.degree}</span>
              </div>

              {edu.note && (
                <p className="mt-4 pt-4 border-t border-zinc-900/10 dark:border-white/10 text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                  {edu.note}
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

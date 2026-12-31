import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react';
import { portfolio } from '../data/portfolio';

function renderCertIcon(iconName: string) {
  switch (iconName) {
    case 'graduation':
      return <GraduationCap className="w-5 h-5" />;
    case 'award':
      return <Award className="w-5 h-5" />;
    case 'briefcase':
      return <Briefcase className="w-5 h-5" />;
    case 'users':
      return <Users className="w-5 h-5" />;
    default:
      return <Award className="w-5 h-5" />;
  }
}

export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24 px-5 sm:px-8 scroll-mt-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] [text-wrap:balance]">
            {portfolio.certifications.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA]">
            {portfolio.certifications.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {portfolio.certifications.items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="card-surface card-surface-hover card-sheen rounded-2xl p-6 sm:p-7 flex flex-col h-full"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div
                  className="w-11 h-11 rounded-xl bg-[#F59E0B]/12 border border-[#F59E0B]/30 text-[#D97706] dark:text-[#F59E0B] inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {renderCertIcon(item.icon)}
                </div>
                <span className="font-mono text-xs text-zinc-500 dark:text-[#71717A] whitespace-nowrap pt-1">
                  {item.type}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] leading-snug">
                {item.organization}
              </h3>

              <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#D97706] dark:text-[#F59E0B]">
                {item.title}
              </p>

              <p className="mt-auto pt-4 border-t border-zinc-900/10 dark:border-white/10 text-xs sm:text-sm font-mono text-zinc-600 dark:text-[#71717A]">
                {item.timeline}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

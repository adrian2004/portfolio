import { Shield, Server, Cloud, Activity, BarChart2, Box, Database } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFadeInUp } from '../hooks/useScrollAnimation';

const serviceIcons = {
  hardening: Shield,
  servers: Server,
  cloud: Cloud,
  siem: Activity,
  monitoring: BarChart2,
  containers: Box,
  postgres: Database,
};

export default function Services() {
  const { t } = useLanguage();
  const sectionRef = useFadeInUp('.service-anim', { stagger: 0.09 });

  return (
    <section id="services" style={{ background: 'var(--bg-card)' }}>
      <div className="shell" ref={sectionRef}>
        <div className="section-head max-w-2xl">
          <p className="service-anim section-label">{t.services.section_label}</p>
          <h2 className="service-anim headline">{t.services.headline}</h2>
        </div>

        <div className="grid-cards">
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[service.id] || Shield;
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="service-anim card group relative overflow-hidden p-[var(--card-pad)]"
              >
                {/* Índice em mono — ancora a leitura e dá ordem à grade */}
                <span
                  className="mono pointer-events-none absolute right-[var(--card-pad)] top-[var(--card-pad)] text-xs font-semibold text-[var(--color-text-dim)] transition-colors duration-300 group-hover:text-[var(--color-glow)]"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                  style={{
                    background:
                      'radial-gradient(ellipse at top left, rgba(59,130,246,0.08) 0%, transparent 65%)',
                  }}
                />

                <div
                  className="relative mb-[var(--stack-sm)] flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
                  style={{ background: 'var(--tint-2)', border: '1px solid var(--tint-3)' }}
                >
                  <Icon size={22} className="text-[var(--color-primary)]" aria-hidden="true" />
                </div>

                <h3
                  className="relative mb-[var(--stack-xs)] font-bold transition-colors duration-300 group-hover:text-[var(--color-glow)]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-h3)',
                    letterSpacing: '-0.015em',
                  }}
                >
                  {service.title}
                </h3>

                <p className="relative text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

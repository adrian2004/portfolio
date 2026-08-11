import { useEffect, useState } from 'react';
import { CheckCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFadeInUp } from '../hooks/useScrollAnimation';
import { CONTACT } from '../data/profile';
import { CONTACT_PREFILL } from '../data/events';

export default function Contact() {
  const { t } = useLanguage();
  const sectionRef = useFadeInUp('.contact-anim', { stagger: 0.12 });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  /* "Falar sobre esse projeto", lá no modal do portfólio, chega aqui: a
     mensagem já vem escrita e o visitante só completa nome e email. O
     `sent` volta a false porque o painel de sucesso pode estar na tela de
     um envio anterior — e ele esconde o formulário inteiro. */
  useEffect(() => {
    const onPrefill = (event) => {
      setForm((prev) => ({ ...prev, message: event.detail.message }));
      setSent(false);
    };

    window.addEventListener(CONTACT_PREFILL, onPrefill);
    return () => window.removeEventListener(CONTACT_PREFILL, onPrefill);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, message } = form;
    const subject = encodeURIComponent(`${t.contact.mail_subject} — ${name}`);
    const body = encodeURIComponent(
      `${t.contact.form.name}: ${name}\n${t.contact.form.email}: ${email}\n\n${t.contact.form.message}:\n${message}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const infoItems = [
    {
      icon: Mail,
      label: t.contact.info.email_label,
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    {
      icon: Phone,
      label: t.contact.info.phone_label,
      value: CONTACT.phone,
      href: `tel:+${CONTACT.phoneRaw}`,
    },
    {
      icon: MapPin,
      label: t.contact.info.location_label,
      value: t.contact.info.location,
      href: null,
    },
  ];

  const fields = [
    { name: 'name', type: 'text', label: t.contact.form.name, autoComplete: 'name' },
    { name: 'email', type: 'email', label: t.contact.form.email, autoComplete: 'email' },
  ];

  return (
    <section id="contact" style={{ background: 'var(--bg-card)' }}>
      <div className="shell" ref={sectionRef}>
        <div className="section-head max-w-2xl">
          <p className="contact-anim section-label">{t.contact.section_label}</p>
          <h2 className="contact-anim headline mb-[var(--stack-xs)]">{t.contact.headline}</h2>
          <p className="contact-anim lead">{t.contact.description}</p>
        </div>

        <div className="split items-start lg:grid-cols-[0.85fr_1.15fr]">
          {/* Canais diretos */}
          <div className="contact-anim flex flex-col gap-[var(--grid-gap)]">
            {infoItems.map(({ icon: Icon, label, value, href }) => {
              const Wrapper = href ? 'a' : 'div';
              return (
                <Wrapper
                  key={label}
                  {...(href ? { href } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-[var(--color-border)] p-[calc(var(--card-pad)*0.75)] transition-all duration-300 hover:border-[var(--tint-line)] hover:bg-[var(--tint-1)]"
                  style={{ background: 'var(--bg-elevated)' }}
                >
                  <span
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                    style={{ background: 'var(--tint-2)', border: '1px solid var(--tint-3)' }}
                  >
                    <Icon size={19} className="text-[var(--color-primary)]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="mono block text-[0.65rem] uppercase tracking-[0.16em] text-[var(--color-text-dim)]">
                      {label}
                    </span>
                    <span className="block truncate font-semibold text-[var(--color-text)] transition-colors group-hover:text-[var(--color-glow)]">
                      {value}
                    </span>
                  </span>
                </Wrapper>
              );
            })}
          </div>

          {/* Formulário */}
          <div
            className="contact-anim rounded-2xl border border-[var(--color-border)] p-[calc(var(--card-pad)*1.15)]"
            style={{ background: 'var(--bg-elevated)' }}
          >
            <p aria-live="polite" className="sr-only">
              {sent ? t.contact.form.success : ''}
            </p>

            {sent ? (
              <div className="flex flex-col items-center justify-center gap-4 py-14 text-center">
                <CheckCircle size={44} className="text-[var(--color-success)]" aria-hidden="true" />
                <p className="text-lg font-semibold">{t.contact.form.success}</p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {t.contact.form.success_hint}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-[var(--stack-sm)]"
                id="contact-form"
              >
                <div className="grid gap-[var(--stack-sm)] sm:grid-cols-2">
                  {fields.map((field) => (
                    <div key={field.name}>
                      <label className="field-label" htmlFor={`contact-${field.name}`}>
                        {field.label}
                      </label>
                      <input
                        id={`contact-${field.name}`}
                        className="field"
                        type={field.type}
                        name={field.name}
                        autoComplete={field.autoComplete}
                        required
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.label}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="field-label" htmlFor="contact-message">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="contact-message"
                    className="field resize-none"
                    name="message"
                    rows={6}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t.contact.form.message}
                  />
                </div>

                <button type="submit" id="contact-submit" className="btn-primary w-full">
                  {t.contact.form.submit}
                  <Send size={16} aria-hidden="true" />
                </button>

                <p className="mono text-center text-[0.68rem] leading-relaxed text-[var(--color-text-dim)]">
                  {t.contact.form.disclaimer}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Icon } from "../components/Icon";
import { SUPPORT_EMAIL } from "../config";
import { useLanguage } from "../i18n";

export function Support() {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-3xl px-4 pt-28 pb-24 sm:px-6">
      <a href="/" className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white">
        <Icon name="arrowLeft" className="h-4 w-4" />
        {t.legal.back}
      </a>
      <h1 className="mt-6 text-4xl font-bold tracking-tight">{t.support.title}</h1>
      <p className="mt-4 text-lg text-white/85">{t.support.intro}</p>
      <div className="mt-10 rounded-3xl border border-white/20 bg-gradient-to-br from-sky-top to-glass p-8 shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-white/75">{t.support.emailLabel}</p>
        <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-2 inline-flex items-center gap-3 text-lg font-bold break-all hover:underline sm:text-2xl">
          <Icon name="mail" className="h-7 w-7 shrink-0" />
          {SUPPORT_EMAIL}
        </a>
        <p className="mt-4 text-sm text-white/75">{t.support.emailHint}</p>
      </div>
      <h2 className="mt-14 text-2xl font-bold tracking-tight">{t.support.faqTitle}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {t.support.topics.map((topic) => (
          <section key={topic.title} className="glass rounded-3xl p-6">
            <h3 className="font-semibold">{topic.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{topic.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

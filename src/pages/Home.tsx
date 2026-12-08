import type { CSSProperties } from "react";
import { AppStoreButton } from "../components/AppStoreButton";
import { Icon, type IconName } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { APPLE_WEATHER_ATTRIBUTION_URL, CC_BY_URL, OPEN_METEO_URL } from "../config";
import { useLanguage } from "../i18n";

const SHOTS = ["home-1", "home-wind-first", "detail-rain", "onb-4-priorities"];
const FEATURE_ICONS: IconName[] = ["rain", "wind", "vote", "bolt", "wave", "pin"];
const PRIVACY_ICONS: IconName[] = ["pin", "person", "eyeOff", "phone"];
const TOPIC_ICONS: IconName[] = ["rain", "wind", "wave", "thermo", "sun", "dots"];

/** Example day for the model-vote chart: hour, rain (mm) from the best-match model, models expecting rain (of 4). */
const VOTE_HOURS: [string, number, number][] = [
  ["10", 0, 0], ["11", 0, 0], ["12", 0, 1], ["13", 0.1, 1], ["14", 0.4, 2], ["15", 1.2, 2],
  ["16", 2.6, 3], ["17", 1.8, 3], ["18", 0.6, 2], ["19", 0.2, 1], ["20", 0, 0], ["21", 0, 0],
];

function Eyebrow({ children }: { children: string }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70">{children}</p>;
}

function Hero() {
  const { t } = useLanguage();
  const h = t.home.hero;
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      <img src="/assets/icons/cloudy.webp" alt="" aria-hidden="true" width={160} height={160}
        className="drift pointer-events-none absolute left-[-40px] top-24 w-40 opacity-40 blur-[1px]" style={{ "--duration": "36s" } as CSSProperties} />
      <img src="/assets/icons/partly-cloudy-day.webp" alt="" aria-hidden="true" width={160} height={160}
        className="drift pointer-events-none absolute right-[-30px] top-[60%] hidden w-36 opacity-30 md:block" style={{ "--duration": "44s" } as CSSProperties} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hero-in text-center lg:text-left">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-rounded)" }}>
            {h.title}
            <span className="block text-white/75">{h.highlight}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85 lg:mx-0">{h.subtitle}</p>
          <div className="mt-8 flex justify-center lg:justify-start">
            <AppStoreButton />
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
            {h.badges.map((badge) => (
              <li key={badge} className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-sm font-medium ring-1 ring-white/20">
                <Icon name="check" className="h-3.5 w-3.5" />
                {badge}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-in relative mx-auto w-full max-w-[320px]" style={{ animationDelay: "150ms" }}>
          <img src="/assets/shots/home-1.webp" alt={t.home.shots.alts[0]} width={600} height={1305}
            className="w-full rounded-[2.6rem] border-[6px] border-navy/80 shadow-2xl shadow-night/50" fetchPriority="high" />
          <div className="glass animate-float absolute -bottom-6 -left-4 w-60 rounded-2xl p-4 sm:-left-16">
            <div className="flex items-center gap-2">
              <img src="/assets/icons/rain.webp" alt="" width={36} height={36} className="h-9 w-9" />
              <p className="text-xs font-semibold uppercase tracking-wider text-white/70">{t.home.consensus.label}</p>
            </div>
            <p className="mt-2 text-sm font-medium leading-snug">{t.home.consensus.sentence}</p>
            <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
              {[1, 1, 0, 0].map((on, index) => (
                <span key={index} className={`h-2.5 flex-1 rounded-full ${on ? "bg-rain" : "bg-white/20"}`} />
              ))}
              <span className="num ml-1 text-sm font-semibold">2/4</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const { t } = useLanguage();
  const f = t.home.features;
  return (
    <section id="features" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>{f.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{f.title}</h2>
          <p className="mt-4 text-lg text-white/80">{f.subtitle}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {f.items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 80} className="glass rounded-3xl p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12 ring-1 ring-white/15">
                <Icon name={FEATURE_ICONS[index]} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-white/75">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Vote() {
  const { t } = useLanguage();
  const v = t.home.vote;
  const max = Math.max(...VOTE_HOURS.map(([, mm]) => mm));
  return (
    <section id="vote" className="scroll-mt-20 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>{v.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{v.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">{v.text}</p>
          <ul className="mt-6 space-y-3">
            {v.points.map((point) => (
              <li key={point} className="flex gap-3 text-white/85">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gust" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120} className="glass rounded-3xl p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <img src="/assets/icons/rain.webp" alt="" width={44} height={44} className="h-11 w-11" loading="lazy" />
            <p className="font-semibold leading-snug">{v.sentence}</p>
          </div>
          <div className="mt-6 flex h-36 items-end gap-1.5 sm:gap-2" role="img" aria-label={v.legend}>
            {VOTE_HOURS.map(([hour, mm], index) => (
              <div key={hour} className="flex h-full flex-1 flex-col justify-end">
                {mm > 0 && (
                  <span className="num mb-1 hidden text-center text-[10px] text-white/70 sm:block">{mm.toFixed(1)}</span>
                )}
                <div className="bar-grow rounded-t-md bg-rain" style={{ height: `${Math.max(mm / max, mm > 0 ? 0.04 : 0) * 100}%`, "--delay": `${index * 50}ms` } as CSSProperties} />
              </div>
            ))}
          </div>
          <div className="mt-2 h-px bg-white/20" />
          <div className="mt-3 flex gap-1.5 sm:gap-2">
            {VOTE_HOURS.map(([hour, , votes]) => (
              <div key={hour} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex flex-col-reverse gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3].map((slot) => (
                    <span key={slot} className={`h-1.5 w-3 rounded-full sm:w-4 ${slot < votes ? (votes >= 3 ? "bg-gust" : "bg-rain") : "bg-white/15"}`} />
                  ))}
                </div>
                <span className="num text-[11px] text-white/80">{votes}/4</span>
                <span className="num text-[11px] text-white/55">{hour}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-rain" /> mm</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-gust" /> {v.legend}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Personal() {
  const { t } = useLanguage();
  const p = t.home.personal;
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal className="lg:order-2">
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">{p.text}</p>
        </Reveal>
        <Reveal delay={120} className="glass mx-auto w-full max-w-md rounded-3xl p-3 lg:order-1">
          <ol>
            {p.topics.map((topic, index) => (
              <li key={topic} className="flex items-center gap-4 border-b border-white/10 px-3 py-3 last:border-0">
                <span className="num w-5 text-sm text-white/50">{index + 1}</span>
                <Icon name={TOPIC_ICONS[index]} className="h-6 w-6" />
                <span className="flex-1 font-medium">{topic}</span>
                <span className={`h-6 w-10 rounded-full p-0.5 ${index < 4 ? "bg-green-500" : "bg-white/20"}`} aria-hidden="true">
                  <span className={`block h-5 w-5 rounded-full bg-white transition ${index < 4 ? "translate-x-4" : ""}`} />
                </span>
                <Icon name="grip" className="h-4 w-4 text-white/40" />
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Screenshots() {
  const { t } = useLanguage();
  const s = t.home.shots;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{s.title}</h2>
        </Reveal>
        <div className="-mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {SHOTS.map((shot, index) => (
            <Reveal key={shot} delay={index * 80} as="figure" className="w-[68%] shrink-0 snap-center sm:w-[40%] lg:w-auto">
              <img src={`/assets/shots/${shot}.webp`} alt={s.alts[index]} width={600} height={1305} loading="lazy"
                className="w-full rounded-[2rem] border-4 border-navy/70 shadow-xl shadow-night/40" />
              <figcaption className="mt-3 text-center text-sm text-white/75">{s.captions[index]}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Privacy() {
  const { t } = useLanguage();
  const p = t.home.privacy;
  return (
    <section id="privacy" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h2>
          <p className="mt-4 text-lg text-white/80">{p.subtitle}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 70} className="glass rounded-3xl p-6">
              <Icon name={PRIVACY_ICONS[index]} className="h-6 w-6 text-gust" />
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="/privacy/" className="inline-flex items-center gap-2 font-semibold text-white/90 hover:text-white">
            {p.more}
            <Icon name="arrowRight" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Sources() {
  const { t } = useLanguage();
  const s = t.home.sources;
  const links = [
    [{ label: "open-meteo.com", href: OPEN_METEO_URL }, { label: "CC BY 4.0", href: CC_BY_URL }],
    [{ label: "Apple Weather data sources", href: APPLE_WEATHER_ATTRIBUTION_URL }],
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal className="text-center">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{s.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">{s.text}</p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {s.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="glass rounded-3xl p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {links[index].map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-rain hover:underline">
                    {link.label}
                    <Icon name="external" className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const { t } = useLanguage();
  const f = t.home.faq;
  return (
    <section id="faq" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal as="h2" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{f.title}</Reveal>
        <div className="mt-10 space-y-3">
          {f.items.map((item) => (
            <details key={item.q} className="glass group rounded-2xl px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Icon name="chevron" className="h-5 w-5 shrink-0 text-white/60 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-white/75">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  const { t } = useLanguage();
  return (
    <section className="px-4 pt-10 pb-24 sm:px-6">
      <Reveal className="glass relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] px-6 py-14 text-center">
        <img src="/assets/icons/clear-night.webp" alt="" aria-hidden="true" width={120} height={120} className="mx-auto h-24 w-24" loading="lazy" />
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.home.cta.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{t.home.cta.subtitle}</p>
        <div className="mt-8 flex justify-center">
          <AppStoreButton />
        </div>
      </Reveal>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Vote />
      <Personal />
      <Screenshots />
      <Privacy />
      <Sources />
      <Faq />
      <CallToAction />
    </>
  );
}

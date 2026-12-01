import { useEffect } from 'react';
import { motion } from 'motion/react';
import SmoothScroll from '../components/site/SmoothScroll.jsx';
import Footer from '../components/site/Footer.jsx';
import WhatsAppButton from '../components/site/WhatsAppButton.jsx';
import Reveal, { Eyebrow, SectionHead } from '../components/site/Reveal.jsx';
import { KnordMark } from '../components/site/Marks.jsx';
import LeadForm from '../components/LeadForm.jsx';
import { openWhatsApp } from '../lib/whatsapp.js';

// MedOrbit's own colours (from its brand artwork): navy, blue and teal.
const NAVY = 'text-[#021440]';
const ACCENT = 'text-[#0b6fb8]';
const EASE = [0.22, 1, 0.36, 1];

const LINKS = [
  { href: '#how', label: 'How it works' },
  { href: '#modules', label: 'Modules' },
  { href: '#trust', label: 'Trust' },
  { href: '#start', label: 'Getting started' },
];

const PROBLEMS = [
  ['Referrals arrive everywhere', 'Calls, WhatsApp messages and paper slips from referring doctors, with no single place to see them or follow them up.'],
  ['Enquiries go cold', 'Leads from ads, the website and walk-ins wait too long for a first call, and nobody can see which ones were missed.'],
  ['Nobody knows what works', 'Marketing spend and field visits are hard to tie to the patients who actually came to the hospital.'],
];

const STEPS = [
  ['Capture', 'A doctor refers a patient from the app in under a minute, or an enquiry arrives from Meta, Google or your website. Consent is recorded for each purpose.'],
  ['Connect', 'Your care team sees it at once, with a first-response timer, and books the appointment straight into your hospital information system. WhatsApp confirms it in the patient’s language.'],
  ['Care', 'When the patient visits, the hospital system confirms it. The referring doctor sees the progress, and your managers see what really brings patients in.'],
];

const MODULES = [
  ['Referral network', 'Referring doctors add a patient from a phone or browser and follow each referral to the visit. Referral counts are factual attribution only.'],
  ['Leads and Patient 360', 'Every enquiry in one list, from calls, website forms and ad campaigns, with response timers, ownership and the next best action.'],
  ['Booking in your HIS', 'Appointments are booked directly in your hospital information system (Mednet supported), so there is no double entry. Attendance and outcomes come from the HIS.'],
  ['WhatsApp Business', 'Approved message templates for confirmations, reminders and payment links, in English, Bengali, Hindi and more. Logistics only, never clinical details.'],
  ['Field force', 'Doctors assigned to each executive, visit plans, and check-in and check-out at the clinic. Location is captured only at that moment, never tracked in the background.'],
  ['Insights', 'Territories, campaigns and response times, with marketing spend shown beside visits and revenue confirmed by the hospital system.'],
  ['Payment links', 'Secure links for advances and diagnostics through the hospital’s own gateway. Card details are never stored; payments are marked paid only when the gateway confirms.'],
  ['Privacy and audit', 'Consent per purpose, as easy to withdraw as to give, patients’ rights requests, retention rules and a tamper-evident audit trail.'],
];

const ROLES = [
  ['Marketing manager', 'One view of enquiries, referrals, campaigns and territories.'],
  ['Care coordinator', 'A clear work list: who to call first, book, confirm and follow up.'],
  ['Field executive and team leader', 'Their own doctors, visit plans and check-ins, on the phone.'],
  ['Referring doctor', 'Refer in under a minute and see when the patient visited.'],
  ['Privacy officer', 'Consent records, requests, retention and the audit trail.'],
  ['Hospital admin', 'Users, roles, departments, services and integrations in one place.'],
];

const INTEGRATIONS = ['Mednet HIS', 'WhatsApp Business Platform', 'Meta Lead Ads (Facebook, Instagram)', 'Google Ads lead forms', 'Your website forms', 'Payment gateway (Cashfree)'];

const TRUST = [
  ['Designed around India’s DPDP Act', 'Purpose-specific consent in the patient’s language, recorded and revocable, with rights requests and retention built in.'],
  ['Data hosted in India', 'Each hospital has its own encrypted database on servers in India, with encrypted backups kept in India.'],
  ['No referral commissions, ever', 'MedOrbit records referrals as facts. It never calculates or pays any incentive to doctors.'],
  ['No clinical advice', 'Messages carry logistics only. MedOrbit never diagnoses, prescribes or gives medical advice.'],
  ['Secure by default', 'Two-step sign-in for staff, role-based access, encryption in transit and at rest, and an audit trail of every important action.'],
  ['Your HIS stays the record', 'MedOrbit works beside your hospital information system through its API and never writes to its database.'],
];

const START = [
  ['A walkthrough with your workflows', 'We show MedOrbit with your departments, referral network and territories in mind.'],
  ['Your data, loaded from Excel', 'Departments, services, territories, staff and referring doctors come in from simple templates.'],
  ['Connect your systems', 'Your HIS, WhatsApp Business number, ad accounts and website form, all under your own accounts.'],
  ['Train every role', 'Short training videos in English and Hindi, plus live sessions for each team.'],
  ['Go live with support', 'Daily check-ins with our team for the first two weeks.'],
];

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className="mt-[3px] shrink-0 text-[#0b6fb8]">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MedOrbitMark({ size = 36 }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-[10px] border border-line bg-paper" style={{ width: size, height: size }}>
      <img src="/brand/medorbit/medorbit-mark-on-light.png" alt="" width={size - 6} height={Math.round((size - 6) * 0.47)} className="object-contain" />
    </span>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-[1180px] items-center justify-between gap-4 px-[clamp(16px,4vw,40px)]">
        <a href="/" className="flex items-center gap-2.5" aria-label="Knord Technologies home">
          <KnordMark size={28} />
          <b className="text-[16px] font-bold tracking-[-0.03em]">Knord</b>
          <span className="text-line-strong" aria-hidden="true">/</span>
          <b className={`text-[16px] font-bold tracking-[-0.03em] ${NAVY}`}>MedOrbit</b>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="MedOrbit">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-[14.5px] text-ink-3 hover:bg-sunk hover:text-ink">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#demo" className="whitespace-nowrap rounded-[10px] bg-[#021440] px-4 py-2.5 text-[14px] font-semibold text-on-ink transition hover:-translate-y-px">Book a demo</a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-[clamp(16px,4vw,40px)] pb-[clamp(48px,7vw,88px)] pt-[clamp(40px,6vw,80px)]">
      <div aria-hidden="true" className="glow-drift pointer-events-none absolute -right-[10%] -top-[20%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(closest-side,rgba(20,209,198,0.16),transparent)]" />
      <div aria-hidden="true" className="glow-drift pointer-events-none absolute -left-[12%] top-[20%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(11,111,184,0.12),transparent)] [animation-duration:22s]" />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-[clamp(32px,5vw,64px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
            <Eyebrow className={ACCENT}>MedOrbit · Hospital growth CRM</Eyebrow>
            <h1 className={`mt-4 text-[clamp(36px,5.6vw,64px)] font-bold leading-[1.04] tracking-[-0.035em] ${NAVY}`}>
              Every referral, every enquiry, every patient journey, in one place.
            </h1>
            <p className="mt-5 max-w-[56ch] text-[clamp(16px,1.7vw,19px)] leading-[1.6] text-muted">
              MedOrbit brings referring doctors, patient enquiries and your growth team together, and works beside your
              hospital information system, so visits and revenue are confirmed, not guessed.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.15 }} className="mt-7 flex flex-wrap gap-3">
            <a href="#demo" className="rounded-[10px] bg-[#021440] px-5 py-3 text-[15px] font-semibold text-on-ink transition hover:-translate-y-px">Book a walkthrough</a>
            <a href="#how" className="rounded-[10px] border border-line bg-paper px-5 py-3 text-[15px] font-semibold transition hover:-translate-y-px">See how it works</a>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-ink-3">
            {['Built for Indian hospitals', 'Connects to Mednet', 'WhatsApp Business', 'Data hosted in India'].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check />{t}</li>
            ))}
          </motion.ul>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="rounded-[28px] border border-line bg-paper p-[clamp(28px,4vw,48px)] shadow-[0_30px_60px_-40px_rgba(2,20,64,0.45)]">
          <img src="/brand/medorbit/medorbit-lockup-on-light.png" alt="MedOrbit — Capture. Connect. Care." width="800" height="503" className="mx-auto h-auto w-full max-w-[420px]" />
          <p className="mt-5 text-center text-[14px] text-muted">A Knord Technologies product</p>
        </motion.div>
      </div>
    </section>
  );
}

const section = 'px-[clamp(16px,4vw,40px)] pb-[clamp(64px,9vw,112px)]';

export default function MedOrbitPage() {
  useEffect(() => {
    document.title = 'MedOrbit — Hospital growth CRM by Knord Technologies';
    const d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', 'MedOrbit connects referring doctors, patient enquiries and your growth team, beside your hospital information system. Built for Indian hospitals, data hosted in India.');
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink">
      <SmoothScroll />
      <Header />
      <main id="top">
        <Hero />

        <section className={section}>
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="The problem" accent={ACCENT} title="Hospitals grow through relationships that are hard to see." />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PROBLEMS.map(([t, b], i) => (
                <Reveal key={t} delay={i * 0.08} className="rounded-[20px] border border-line bg-paper p-6">
                  <h3 className="text-[18px] font-semibold">{t}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-muted">{b}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className={`${section} scroll-mt-20`}>
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="How it works" accent={ACCENT} title="Capture. Connect. Care." lede="One journey from the first referral or enquiry to a confirmed visit, with every team seeing their part of it." />
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {STEPS.map(([t, b], i) => (
                <Reveal as="li" key={t} delay={i * 0.08} className="relative rounded-[20px] bg-[#021440] p-6 text-on-ink">
                  <span className="font-mono text-[12px] text-[#14d1c6]">0{i + 1}</span>
                  <h3 className="mt-2 text-[22px] font-bold tracking-[-0.02em]">{t}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-on-ink/70">{b}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="modules" className={`${section} scroll-mt-20`}>
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="Modules" accent={ACCENT} title="Everything your growth team needs, connected." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MODULES.map(([t, b], i) => (
                <Reveal key={t} delay={(i % 4) * 0.06} className="rounded-[20px] border border-line bg-paper p-6">
                  <h3 className={`text-[17px] font-semibold ${NAVY}`}>{t}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">{b}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto grid max-w-[1180px] gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <Reveal className="rounded-[22px] border border-line bg-paper p-[clamp(24px,4vw,40px)]">
              <Eyebrow className={ACCENT}>For every role</Eyebrow>
              <h2 className="mt-3 text-[clamp(24px,3vw,32px)] font-bold leading-[1.15] tracking-[-0.025em]">Each person sees only what their work needs.</h2>
              <ul className="mt-6 grid gap-3">
                {ROLES.map(([t, b]) => (
                  <li key={t} className="grid gap-0.5 border-t border-line pt-3">
                    <span className="text-[15px] font-semibold">{t}</span>
                    <span className="text-[14px] text-muted">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="grid gap-4">
              <Reveal delay={0.08} className="rounded-[22px] border border-line bg-paper p-[clamp(24px,4vw,40px)]">
                <Eyebrow className={ACCENT}>Integrations</Eyebrow>
                <h2 className="mt-3 text-[clamp(22px,2.6vw,28px)] font-bold leading-[1.15] tracking-[-0.02em]">Works with the systems you already use.</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {INTEGRATIONS.map((t) => <li key={t} className="rounded-full border border-line bg-canvas px-3 py-1.5 text-[13.5px] font-medium">{t}</li>)}
                </ul>
                <p className="mt-4 text-[13.5px] text-muted">Each runs under the hospital’s own account. More hospital information systems can be connected through the same adapter.</p>
              </Reveal>
              <Reveal delay={0.12} className="rounded-[22px] bg-[#021440] p-[clamp(24px,4vw,40px)] text-on-ink">
                <Eyebrow className="text-[#14d1c6]">Mobile app</Eyebrow>
                <h2 className="mt-3 text-[clamp(22px,2.6vw,28px)] font-bold leading-[1.15] tracking-[-0.02em]">In the field and in the clinic.</h2>
                <p className="mt-2 text-[15px] leading-[1.6] text-on-ink/70">
                  The MedOrbit app for Android and iPhone gives field executives their doctors, visit plans and check-ins, and lets
                  referring doctors refer a patient and follow the journey. Unlock with Face ID or fingerprint.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="trust" className={`${section} scroll-mt-20`}>
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="Trust" accent={ACCENT} title="Built for patient data from day one." lede="Patient trust is the hospital’s most valuable asset. MedOrbit is designed to protect it." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TRUST.map(([t, b], i) => (
                <Reveal key={t} delay={(i % 3) * 0.06} className="flex gap-3 rounded-[20px] border border-line bg-paper p-6">
                  <Check />
                  <div>
                    <h3 className="text-[16px] font-semibold">{t}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted">{b}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="start" className={`${section} scroll-mt-20`}>
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="Getting started" accent={ACCENT} title="From walkthrough to go-live, step by step." />
            <ol className="mt-10 grid gap-3 md:grid-cols-5">
              {START.map(([t, b], i) => (
                <Reveal as="li" key={t} delay={i * 0.06} className="rounded-[18px] border border-line bg-paper p-5">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#e6f0fb] font-mono text-[13px] font-semibold text-[#0b6fb8]">{i + 1}</span>
                  <h3 className="mt-3 text-[15.5px] font-semibold leading-[1.3]">{t}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted">{b}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="demo" className="px-[clamp(16px,4vw,40px)] pb-[clamp(56px,8vw,96px)] scroll-mt-20">
          <Reveal className="relative mx-auto grid max-w-[1180px] gap-[clamp(28px,5vw,64px)] overflow-hidden rounded-3xl bg-ink p-[clamp(24px,5vw,64px)] text-on-ink lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div aria-hidden="true" className="glow-drift pointer-events-none absolute -bottom-[300px] -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(20,209,198,0.4),transparent)]" />
            <div className="relative">
              <h2 className="text-[clamp(30px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em]">See MedOrbit with your hospital’s workflows.</h2>
              <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.6] text-on-ink/60">
                A walkthrough built around your departments, referral network and territories. Tell us a little about your hospital.
              </p>
              <div className="mt-8 grid gap-4">
                <button type="button" onClick={() => openWhatsApp()} className="inline-flex w-fit items-center gap-2 rounded-[10px] border border-on-ink/15 px-4 py-2.5 text-[14.5px] font-semibold text-on-ink transition hover:bg-on-ink/5">
                  Prefer chat? Message us on WhatsApp
                </button>
                <div>
                  <small className="block font-mono text-[11.5px] uppercase tracking-[0.06em] text-on-ink/50">Or email</small>
                  <a href="mailto:hello@knordtechnologies.com" className="text-[18px] font-semibold">hello@knordtechnologies.com</a>
                </div>
              </div>
            </div>
            <div className="relative">
              <LeadForm
                product="MedOrbit"
                submitLabel="Book my walkthrough"
                messageLabel="About your hospital"
                messagePlaceholder="Hospital name and city, number of beds or departments, the HIS you use, and what you want to improve."
              />
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

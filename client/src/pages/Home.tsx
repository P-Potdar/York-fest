import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Bell,
  Camera,
  Check,
  Gift,
  Heart,
  Menu,
  Music2,
  Search,
  Sparkles,
  TreePine,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { ExperienceControls } from "@/components/ExperienceControls";
import FestiveSnow from "@/components/FestiveSnow";
import SantaFlight from "@/components/SantaFlight";
import { ChristmasTree, SantaFace } from "@/components/Art";
import SwarmLoader from "@/components/SwarmLoader";
import { useChristmasExperience } from "@/contexts/ChristmasExperienceContext";
import {
  campusIdentity,
  contactDetails,
  events,
  galleryPlaceholders,
  otherActivityIdeas,
  secretSanta,
} from "@/data/christmasWeek";

type GalleryItem = (typeof galleryPlaceholders)[number];

const ThreeChristmasScene = lazy(() => import("@/components/ThreeChristmasScene"));

const navItems = [
  { href: "#about", label: "The week" },
  { href: "#schedule", label: "Schedule" },
  { href: "#moments", label: "Moments" },
  { href: "#involved", label: "Get involved" },
];

const eventIcon = {
  tree: TreePine,
  hunt: Search,
  sparkles: Sparkles,
  gift: Gift,
  heart: Heart,
};

function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  const start = useMemo(() => new Date("2026-12-07T09:30:00+05:30").getTime(), []);
  const end = useMemo(() => new Date("2026-12-11T18:30:00.000Z").getTime(), []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = Math.max(0, start - now);
  const values = [
    Math.floor(remaining / 86_400_000),
    Math.floor((remaining % 86_400_000) / 3_600_000),
    Math.floor((remaining % 3_600_000) / 60_000),
    Math.floor((remaining % 60_000) / 1000),
  ];
  const labels = ["Days", "Hours", "Minutes", "Seconds"];
  const status = now < start ? "Until the week begins" : now <= end ? "Christmas Week is here" : "A week to remember";

  return (
    <div className="countdown" aria-label={`${status}. ${values[0]} days, ${values[1]} hours, ${values[2]} minutes and ${values[3]} seconds`}>
      <div className="countdown-heading"><span>{status}</span><span className="countdown-date">7 DEC · 9:30 AM · MUMBAI</span></div>
      <div className="countdown-units">
        {values.map((value, index) => (
          <div className="countdown-unit" key={labels[index]}>
            <span className="countdown-number" aria-hidden="true">{String(value).padStart(2, "0")}</span>
            <span className="countdown-label">{labels[index]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MusicToggle() {
  const { preferences, setPreference } = useChristmasExperience();
  const enabled = preferences.soundsEnabled;

  return (
    <button className={`music-toggle${enabled ? " is-playing" : ""}`} type="button" onClick={() => setPreference("soundsEnabled", !enabled)} aria-pressed={enabled} aria-label={enabled ? "Mute Christmas sounds" : "Enable Christmas sounds"}>
      <Music2 size={16} aria-hidden="true" />
      <span>{enabled ? "Sound on" : "Sound off"}</span>
    </button>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="header-inner">
        <a href="#top" className="header-brand" aria-label="Christmas Week 2026 home">
          <span className="event-wordmark-mark" aria-hidden="true"><TreePine size={18} strokeWidth={1.5} /></span>
          <span className="event-wordmark-copy"><strong>Christmas Week</strong><span>7–11 Dec · Mumbai</span></span>
        </a>
        <nav id="mobile-navigation" className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
          <a className="nav-cta" href="#schedule" onClick={() => setMenuOpen(false)}>See the week <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
        <div className="header-actions">
          <img className="header-logo" src="/images/york-mumbai-white.png" alt="University of York Mumbai" width="1200" height="640" />
          <MusicToggle />
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <SantaFlight />
    </header>
  );
}

function EventCard({ event, index, motionProps }: { event: (typeof events)[number]; index: number; motionProps: object }) {
  const Icon = eventIcon[event.icon];
  const day = String(Number(event.date.split(" ")[0])).padStart(2, "0");
  return (
    <motion.article className="event-card" {...motionProps}>
      <span className="event-bell" aria-hidden="true"><Bell size={22} /></span>
      <div className="event-top">
        <div className="event-date"><strong>{day}</strong><span>Dec · {event.day.slice(0, 3)}</span></div>
        <span className="event-icon-wrap"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
      </div>
      <h3>{event.title}</h3>
      <p className="event-subtitle">{event.subtitle}</p>
      <p className="event-description">{event.description}</p>
      <span className="event-index" aria-hidden="true">0{index + 1}</span>
    </motion.article>
  );
}

function SantaGreetingCard() {
  const { greetingPlaying, playGreeting, stopGreeting, preferences, setPreference } = useChristmasExperience();
  return (
    <aside className="santa-message-card">
      <SantaFace />
      <h3>Say hello to Santa</h3>
      <p>Tap to hear a very merry greeting. Sound only plays when you choose.</p>
      <div className="santa-actions">
        <button className="button button--gold" type="button" onClick={() => (greetingPlaying ? stopGreeting() : playGreeting())} data-bell>
          <Volume2 size={16} aria-hidden="true" /> {greetingPlaying ? "Stop" : "Ho! Ho! Ho!"}
        </button>
        <button className="button button--outline" type="button" aria-pressed={!preferences.soundsEnabled} onClick={() => { if (preferences.soundsEnabled) stopGreeting(); setPreference("soundsEnabled", !preferences.soundsEnabled); }}>
          {preferences.soundsEnabled ? "Mute sounds" : "Sounds muted"}
        </button>
      </div>
    </aside>
  );
}

function PhotoPlaceholder({ item, onOpen, index }: { item: GalleryItem; onOpen: (item: GalleryItem) => void; index: number }) {
  const palettes = ["photo-slot--pine", "photo-slot--ivory", "photo-slot--gold"];
  return (
    <button className={`photo-slot ${palettes[index % palettes.length]}`} type="button" onClick={() => onOpen(item)} aria-label={`Open photo placeholder: ${item.title}`}>
      <span className="photo-slot-top"><Camera size={18} aria-hidden="true" /> Photo placeholder</span>
      <span className="photo-slot-art" aria-hidden="true"><TreePine size={46} strokeWidth={1} /><Sparkles size={17} /></span>
      <span className="photo-slot-bottom"><strong>{item.title}</strong><span>{item.caption}</span></span>
      <span className="photo-slot-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
    </button>
  );
}

function GiftTraditionCard() {
  const [opened, setOpened] = useState(false);
  return (
    <article className="tradition-card tradition-card--gift">
      <span className="tradition-number">02 / THOUGHTFUL</span>
      <button className={`tradition-art gift-open-toggle${opened ? " is-open" : ""}`} type="button" aria-pressed={opened} aria-label={opened ? "Close the Secret Santa gift" : "Open the Secret Santa gift"} onClick={() => setOpened((value) => !value)}><Gift size={54} strokeWidth={1} aria-hidden="true" /></button>
      <h3>A note with every gift</h3>
      <p>Secret Santa keeps it personal: pair a thoughtful gift with a written card or message.</p>
      {opened && <p className="gift-note" role="status">A little campus wish: may your week be kind, bright and full of good company.</p>}
      <a href="#involved" aria-label="Read Secret Santa details"><ArrowUpRight size={18} /></a>
    </article>
  );
}

export default function Home() {
  const { reducedMotion: reduceMotion } = useChristmasExperience();
  const { scrollY } = useScroll();
  const treeParallax = useSpring(useTransform(scrollY, [0, 700], [0, -48]), { stiffness: 80, damping: 22 });
  const treeTilt = useTransform(scrollY, [0, 700], [0, -2.5]);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [lit, setLit] = useState(false);
  const [treeInvitationOpen, setTreeInvitationOpen] = useState(false);

  useEffect(() => {
    document.title = "Christmas Week 2026 | University of York Mumbai Campus";
    const description = "Celebrate Christmas Week 2026 at the University of York Mumbai Campus, 7–11 December. Explore the confirmed schedule, Secret Santa, the HOPE donation drive and more.";
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, []);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto]);

  useEffect(() => {
    if (!treeInvitationOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTreeInvitationOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [treeInvitationOpen]);

  const motionInitial = reduceMotion ? false : { opacity: 0, y: 22 };
  const motionReveal = reduceMotion ? {} : { opacity: 1, y: 0 };
  const motionTransition = reduceMotion ? { duration: 0 } : { duration: 0.65, ease: "easeOut" as const };

  return (
    <>
      <SwarmLoader />
      <FestiveSnow />
      <ExperienceControls />
      <Header />
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-sky" aria-hidden="true"><span className="moon" /><span className="stars" /></div>
          <div className="hero-lights" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}</div>
          <div className="shell hero-inner">
            <motion.div className="hero-copy" initial={motionInitial} animate={motionReveal} transition={motionTransition}>
              <div className="hero-eyebrow"><span className="eyebrow-line" /> <span>{campusIdentity.dateLabel}</span></div>
              <h1 id="hero-title">Christmas Week <em>2026</em></h1>
              <p className="hero-description">{campusIdentity.supportingLine}</p>
              <div className="hero-buttons">
                <a className="button button--gold" href="#schedule">Explore Events <ArrowRight size={16} aria-hidden="true" /></a>
                <a className="button button--outline" href="#about">Discover the Celebration <ArrowDown size={15} aria-hidden="true" /></a>
              </div>
              <Countdown />
            </motion.div>
            <motion.div className="hero-tree" style={reduceMotion ? undefined : { y: treeParallax, rotate: treeTilt }} initial={motionInitial} animate={motionReveal} transition={{ ...motionTransition, delay: reduceMotion ? 0 : 0.15 }}>
              <button type="button" className={`tree-button${lit ? " is-lit" : ""}`} aria-pressed={lit} aria-expanded={treeInvitationOpen} aria-controls="tree-invitation" aria-label="Open the Christmas tree decoration invitation" onClick={() => { setLit(true); setTreeInvitationOpen(true); }} data-bell>
                {reduceMotion ? <ChristmasTree /> : <Suspense fallback={<ChristmasTree />}><ThreeChristmasScene lit={lit} reducedMotion={reduceMotion} /></Suspense>}
              </button>
              <span className="tree-hint" aria-hidden="true">Tap the tree</span>
              <AnimatePresence>
                {treeInvitationOpen && (
                  <motion.aside id="tree-invitation" className="tree-invitation" role="dialog" aria-labelledby="tree-invitation-title" initial={reduceMotion ? false : { opacity: 0, y: 12, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0, y: 8, scale: .96 }}>
                    <button type="button" className="tree-invitation-close" onClick={() => setTreeInvitationOpen(false)} aria-label="Close Christmas tree invitation"><X size={17} aria-hidden="true" /></button>
                    <span className="tree-invitation-kicker"><Sparkles size={14} aria-hidden="true" /> A festive invitation</span>
                    <h2 id="tree-invitation-title">Want to decorate this Christmas tree?</h2>
                    <p>Join us on campus on <strong>7 December</strong> and help make the season sparkle.</p>
                    <div className="tree-invitation-meta"><CalendarDays size={16} aria-hidden="true" /><span><strong>7 December 2026</strong><small>Timing: To be confirmed</small></span></div>
                    <a className="button button--gold" href="#schedule" onClick={() => setTreeInvitationOpen(false)}>See the full schedule <ArrowRight size={15} aria-hidden="true" /></a>
                  </motion.aside>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
          <svg className="hills" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90 Q240 20 520 80 T1040 70 T1440 60 V160 H0Z" fill="#0a2a1f" /><path d="M0 120 Q300 70 640 115 T1440 100 V160 H0Z" fill="#071d15" /></svg>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="shell about-layout">
            <motion.div className="section-intro" initial={motionInitial} whileInView={motionReveal} viewport={{ once: true, amount: 0.25 }} transition={motionTransition}>
              <span className="section-label"><span className="label-sparkle"><Sparkles size={14} /></span> The spirit of the week</span>
              <h2>Make room for<br /><em>a little wonder.</em></h2>
            </motion.div>
            <motion.div className="about-copy" initial={motionInitial} whileInView={motionReveal} viewport={{ once: true, amount: 0.25 }} transition={{ ...motionTransition, delay: reduceMotion ? 0 : 0.12 }}>
              <p className="about-lead">A week-long celebration before the winter break—made brighter by the people and clubs that make this campus feel like home.</p>
              <p>{campusIdentity.aboutLine}</p>
              <a className="text-link" href="#schedule">Find your moment <ArrowRight size={16} aria-hidden="true" /></a>
            </motion.div>
          </div>
          <div className="shell week-ribbon" aria-label="Christmas Week dates and participants">
            <div><span className="ribbon-icon"><CalendarDays size={17} /></span><span><small>One joyful week</small><strong>7–11 December 2026</strong></span></div>
            <span className="ribbon-divider" aria-hidden="true" />
            <div><span className="ribbon-icon"><Users size={18} /></span><span><small>Made for everyone</small><strong>Students · friends · community</strong></span></div>
            <span className="ribbon-divider" aria-hidden="true" />
            <div><span className="ribbon-icon"><Heart size={18} /></span><span><small>A week with purpose</small><strong>Joy, giving &amp; belonging</strong></span></div>
          </div>
        </section>

        <section className="schedule-section section-pad" id="schedule">
          <div className="shell">
            <div className="section-heading-row">
              <div>
                <span className="section-label"><span className="label-sparkle"><CalendarDays size={14} /></span> The celebration, day by day</span>
                <h2>Five days.<br /><em>So many ways to join.</em></h2>
              </div>
              <p className="section-aside">From decorations to games and giving, join in your own way across five festive days.</p>
            </div>
            <div className="event-list">
              {events.map((event, index) => (
                <EventCard key={event.id} event={event} index={index}
                  motionProps={{ initial: motionInitial, whileInView: motionReveal, viewport: { once: true, amount: 0.15 }, transition: { ...motionTransition, delay: reduceMotion ? 0 : Math.min(index * 0.05, 0.2) } }} />
              ))}
            </div>
            <div className="pending-programme">
              <div className="pending-programme-heading"><span className="section-label"><span className="label-sparkle"><Sparkles size={14} /></span> More ways to celebrate</span><h3>More festive moments,<br /><em>details to follow.</em></h3><p>Additional activity details are to be confirmed.</p></div>
              <div className="pending-activity-grid">{otherActivityIdeas.map((idea) => <article className="pending-activity" key={idea.title}><Sparkles size={15} aria-hidden="true" /><strong>{idea.title}</strong><span>{idea.status}</span></article>)}</div>
            </div>
            <div className="weeklong-note"><span><Heart size={18} /></span><p><strong>Running all week</strong> The HOPE donation drive continues throughout Christmas Week and culminates in an orphanage visit.</p><span className="weeklong-tag">7 — 11 DEC</span></div>
          </div>
        </section>

        <section className="traditions-section section-pad" id="highlights">
          <div className="shell">
            <div className="section-heading-row traditions-heading">
              <div><span className="section-label section-label--light"><span className="label-sparkle"><Sparkles size={14} /></span> Small traditions, big-hearted moments</span><h2>Celebrate the<br /><em>way that feels like you.</em></h2></div>
              <p className="section-aside section-aside--light">From the first lights on the tree to a gift with a handwritten note, every detail is an invitation to take part.</p>
            </div>
            <div className="tradition-grid">
              <article className="tradition-card tradition-card--tree"><span className="tradition-number">01 / TOGETHER</span><span className="tradition-art"><TreePine size={58} strokeWidth={1} /></span><h3>Light up the season</h3><p>Decorate the Christmas tree and help bring a festive feeling to campus.</p><a href="#schedule" aria-label="See the Christmas tree decoration event"><ArrowUpRight size={18} /></a></article>
              <GiftTraditionCard />
              <article className="tradition-card tradition-card--heart"><span className="tradition-number">03 / GIVING</span><span className="tradition-art"><Heart size={52} strokeWidth={1} /></span><h3>Share a little hope</h3><p>The HOPE donation drive runs throughout the week and ends with an orphanage visit.</p><a href="#schedule" aria-label="See the HOPE donation drive"><ArrowUpRight size={18} /></a></article>
            </div>
          </div>
        </section>

        <section className="santa-section section-pad" id="involved">
          <div className="shell santa-layout">
            <div className="santa-copy"><span className="section-label"><span className="label-sparkle"><Gift size={14} /></span> A thoughtful little exchange</span><h2>Secret Santa,<br /><em>with a note from you.</em></h2><p>Make the message personal and let the thought behind it do the talking.</p>
              <div className="santa-rule-list">{secretSanta.rules.map((rule, index) => <div className="santa-rule" key={rule}><span className="rule-number">0{index + 1}</span><span>{rule}</span><Check size={17} aria-hidden="true" /></div>)}</div>
              <div className="santa-date"><CalendarDays size={16} aria-hidden="true" /><span>Organised by Interaction Circuit Commons · 10 December</span></div>
            </div>
            <SantaGreetingCard />
          </div>
        </section>

        <section className="gallery-section section-pad" id="moments">
          <div className="shell">
            <div className="section-heading-row gallery-heading"><div><span className="section-label"><span className="label-sparkle"><Camera size={14} /></span> Christmas memories</span><h2>Made together.<br /><em>Remembered together.</em></h2></div><p className="section-aside">A place for the decorations, faces and little moments of the week. Real campus photos can be added here after the celebration.</p></div>
            <div className="gallery-grid">{galleryPlaceholders.map((item, index) => <PhotoPlaceholder key={item.id} item={item} index={index} onOpen={setSelectedPhoto} />)}</div>
            <p className="gallery-footnote"><span className="gallery-footnote-dot" /> Photo placeholders only · awaiting genuine campus event images</p>
          </div>
        </section>

        <section className="closing-section section-pad" id="contact">
          <div className="shell closing-card">
            <div className="closing-lights" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
            <span className="closing-sparkle"><Sparkles size={20} /></span>
            <span className="section-label section-label--light">Come as you are. Leave with a memory.</span>
            <h2>Let’s make this<br /><em>week feel like ours.</em></h2>
            <p>One campus, many traditions, and a little more joy in every day.</p>
            <p className="contact-placeholder">{contactDetails.email ? <>Contact the event team at <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>.</> : contactDetails.note}</p>
            <a className="button button--gold" href="#schedule">Find your place in the week <ArrowRight size={16} /></a>
            <span className="closing-star closing-star--one" aria-hidden="true">✦</span><span className="closing-star closing-star--two" aria-hidden="true">✧</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-top"><div className="footer-message"><span>Christmas Week 2026</span><strong>7–11 December · Mumbai Campus</strong></div><a className="footer-back" href="#top">Back to the top <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        <div className="shell footer-bottom"><img className="footer-logo" src="/images/york-mumbai-white.png" alt="University of York Mumbai" width="1200" height="640" loading="lazy" decoding="async" /><span>Made for a week of joy, togetherness and giving.</span></div>
      </footer>

      <div className="maker-credit"><span>Made by Prabhat Potdar from Innovation Circuit.</span><img src="/images/innovation-circuit.jpg" alt="Innovation Circuit" width="784" height="415" loading="lazy" decoding="async" /></div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div className="lightbox-backdrop" role="dialog" aria-modal="true" aria-label={`${selectedPhoto.title} photo placeholder`} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedPhoto(null)}>
            <motion.div className="lightbox-card" initial={reduceMotion ? false : { scale: 0.96, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97 }} onClick={(event) => event.stopPropagation()}>
              <button className="lightbox-close" type="button" onClick={() => setSelectedPhoto(null)} aria-label="Close photo placeholder"><X size={19} /></button>
              <span className="lightbox-icon"><Camera size={28} /></span>
              <span className="section-label">Real memories belong here</span>
              <h2>{selectedPhoto.title}</h2>
              <p>This gallery slot is ready for an authentic Christmas Week campus photo. No event image has been added yet.</p>
              <button className="button button--green" type="button" onClick={() => setSelectedPhoto(null)}>Close <Check size={15} /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}

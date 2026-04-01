import WaitlistForm from "./waitlist-form";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Butlr",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  audience: {
    "@type": "Audience",
    audienceType: "Busy families",
  },
  description:
    "Butlr is an AI-powered family operating system that helps households remember, organize, coordinate, and stay on top of everyday life.",
};

const painPoints = [
  "Household information lives across chat threads, notes, calendars, inboxes, and paper.",
  "Invisible work falls on one person, while responsibilities stay hard to see and harder to track.",
  "Small misses pile up into stress: bills, appointments, school details, shopping, recurring chores.",
];

const features = [
  {
    title: "Family Memory",
    description:
      "Keep bills, school details, medical notes, pet records, schedules, and household documents in one shared system.",
  },
  {
    title: "Life Tasks",
    description:
      "Track chores, shopping, bills, and recurring responsibilities without juggling five different tools.",
  },
  {
    title: "Smart Reminders",
    description:
      "Get timely prompts before things become urgent, so important tasks do not slip through the cracks.",
  },
  {
    title: "Shared Coordination",
    description:
      "Make responsibilities visible, assign work clearly, and reduce the friction that comes from ambiguity.",
  },
  {
    title: "AI Insights",
    description:
      "Over time, Butlr helps households spot patterns, improve routines, and run with less mental overhead.",
  },
];

const focusAreas = [
  {
    kicker: "01",
    title: "Household record keeping",
    description:
      "A durable memory layer for the details families cannot afford to lose.",
  },
  {
    kicker: "02",
    title: "Automatic organization",
    description:
      "Loose information becomes structured, searchable, and useful without extra manual effort.",
  },
  {
    kicker: "03",
    title: "Intelligent reminders",
    description:
      "Context-aware prompts help the right person stay ahead of what matters next.",
  },
];

const steps = [
  {
    number: "01",
    title: "Capture the moving pieces",
    description:
      "Add tasks, documents, school details, appointments, notes, and recurring responsibilities in one place.",
  },
  {
    number: "02",
    title: "Let Butlr organize them",
    description:
      "The system groups what belongs together, keeps family context intact, and makes ownership visible.",
  },
  {
    number: "03",
    title: "Stay aligned over time",
    description:
      "Reminders, tracking, and insight loops help the household run more smoothly week after week.",
  },
];

const signalList = [
  "Not a chatbot.",
  "A coordination layer for home life.",
  "Built for real households, not generic productivity workflows.",
];

export default function Home() {
  return (
    <main className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="page-orb page-orb-left" />
      <div className="page-orb page-orb-right" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Butlr home">
          <span className="brand-mark">B</span>
          <span className="brand-name">Butlr</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#waitlist">Waitlist</a>
        </nav>
      </header>

      <section className="hero section" id="top">
        <div className="hero-copy reveal" style={{ "--delay": "0s" }}>
          <p className="eyebrow">AI-powered family operating system</p>
          <h1>Run your home with less chaos.</h1>
          <p className="hero-text">
            Butlr helps households remember, organize, coordinate, and stay on
            top of everyday life. It turns scattered family logistics into one
            shared, structured system.
          </p>
          <div className="cta-row">
            <a className="button button-primary" href="#waitlist">
              Join the waitlist
            </a>
            <a className="button button-secondary" href="#how-it-works">
              See how it works
            </a>
          </div>
          <p className="supporting-copy">
            Family life runs on invisible work. Bills, chores, appointments,
            reminders, school details, shopping lists, recurring tasks. Butlr
            brings it all into one system, so nothing important gets lost and
            everyone stays aligned.
          </p>
        </div>

        <div className="hero-panel reveal" style={{ "--delay": "0.12s" }}>
          <div className="hero-panel-header">
            <span>Household pulse</span>
            <span>Today</span>
          </div>
          <div className="hero-panel-grid">
            <article className="panel-card panel-card-featured">
              <p className="panel-label">Upcoming reminder</p>
              <h2>School payment due tomorrow</h2>
              <p>
                Assigned to Alex. Supporting docs and past payment history are
                already attached.
              </p>
            </article>
            <article className="panel-card">
              <p className="panel-label">Family memory</p>
              <ul>
                <li>Insurance renewal</li>
                <li>Pediatric contact details</li>
                <li>Pet medication schedule</li>
              </ul>
            </article>
            <article className="panel-card">
              <p className="panel-label">Task flow</p>
              <ul>
                <li>Groceries assigned</li>
                <li>Trash completed</li>
                <li>Electricity bill pending</li>
              </ul>
            </article>
            <article className="panel-card">
              <p className="panel-label">Household insight</p>
              <p>
                Tuesdays are your highest-friction day. Prep dinner tasks on
                Monday to reduce last-minute load.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section split-section">
        <div className="section-heading reveal" style={{ "--delay": "0s" }}>
          <p className="eyebrow">Why families feel overloaded</p>
          <h2>The problem is not effort. It is fragmentation.</h2>
        </div>
        <div className="stack reveal" style={{ "--delay": "0.08s" }}>
          {painPoints.map((item) => (
            <article className="info-card" key={item}>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section solution-section">
        <div className="section-heading reveal" style={{ "--delay": "0s" }}>
          <p className="eyebrow">What Butlr does</p>
          <h2>One calm layer across the moving parts of home life.</h2>
          <p className="section-copy">
            Butlr is not just another assistant sitting beside your workflow.
            It is the operating layer that helps a household remember what
            matters, keep work visible, and reduce the number of things that
            depend on someone simply remembering.
          </p>
        </div>
        <div className="signal-strip reveal" style={{ "--delay": "0.1s" }}>
          {signalList.map((item) => (
            <span className="signal-pill" key={item}>
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="section" id="features">
        <div className="section-heading reveal" style={{ "--delay": "0s" }}>
          <p className="eyebrow">Feature grid</p>
          <h2>Built around the work families actually do.</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature, index) => (
            <article
              className="feature-card reveal"
              key={feature.title}
              style={{ "--delay": `${0.04 * index}s` }}
            >
              <p className="feature-title">{feature.title}</p>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="mvp-focus">
        <div className="section-heading reveal" style={{ "--delay": "0s" }}>
          <p className="eyebrow">MVP focus</p>
          <h2>Start narrow. Solve the right problems first.</h2>
        </div>
        <div className="focus-grid">
          {focusAreas.map((item, index) => (
            <article
              className="focus-card reveal"
              key={item.title}
              style={{ "--delay": `${0.06 * index}s` }}
            >
              <p className="focus-kicker">{item.kicker}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="section-heading reveal" style={{ "--delay": "0s" }}>
          <p className="eyebrow">How it works</p>
          <h2>Three steps from scattered to coordinated.</h2>
        </div>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article
              className="step-card reveal"
              key={step.number}
              style={{ "--delay": `${0.08 * index}s` }}
            >
              <p className="step-number">{step.number}</p>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section final-cta" id="waitlist">
        <div className="final-cta-copy reveal" style={{ "--delay": "0s" }}>
          <p className="eyebrow">Early access</p>
          <h2>Bring structure to the invisible work of family life.</h2>
          <p className="section-copy">
            Join the waitlist to follow the first version of Butlr as it
            evolves into a smarter, calmer way to run a household.
          </p>
        </div>
        <div className="final-cta-card reveal" style={{ "--delay": "0.1s" }}>
          <WaitlistForm />
        </div>
      </section>

      <footer className="footer">
        <p>Butlr</p>
        <p>AI-powered family operating system</p>
      </footer>
    </main>
  );
}

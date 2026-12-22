import { useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  RotateCcw,
  Menu,
  X,
  ShieldCheck,
  PlugZap,
  Wallet,
  Plus,
} from "lucide-react";
import { steps, rules, trust, questions } from "./copy.json";
import "@fontsource/cal-sans/latin.css";
import "@fontsource-variable/inter/index.css";
import "./style.css";

const email = "mailto:owain@quoterecover.co.uk?subject=QuoteRecover%2030-Day%20Pilot";
const hello = <a href="mailto:hello@quoterecover.co.uk">hello@quoterecover.co.uk</a>;
const chat = (
  <a className="btn" href={email}>
    Email Owain for a 10-Minute Chat <ArrowRight />
  </a>
);
const icons = [Wallet, ShieldCheck, PlugZap];
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
        }
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <RotateCcw />
          QuoteRecover
        </a>
        <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>
          <a href="#how">How It Works</a>
          <a href="#pricing">Pricing</a>
          <a href="#compliance">Compliance</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="btn" href={email}>
          Email Owain <ArrowRight />
        </a>
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export default function HomePage() {
  return (
    <div id="top">
      <Header />
      <main>
        <section className="wrap hero">
          <h1>
            Turn quiet kitchen and bathroom quotes back into <span>booked appointments.</span>
          </h1>
          <p>
            A quiet inbox after a showroom visit or home survey doesn’t always mean the homeowner
            has ruled out the project. QuoteRecover follows up politely in your own name, handles
            the replies, and books interested homeowners back into your diary.
          </p>
          <div className="actions">
            {chat}
            <a className="btn secondary" href="#pricing">
              See How the 30-Day Pilot Works <ArrowDown />
            </a>
          </div>
        </section>
        <div className="strip">
          <div className="wrap three">
            {trust.map(([title, text], i) => {
              const Icon = icons[i];
              return (
                <div className="point" key={title}>
                  <Icon />
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <section className="wrap split">
          <h2>Following up on old quotes can slip down the list.</h2>
          <div>
            <p>
              You spend hours on showroom consultations, site surveys, and detailed quotes. Some
              homeowners buy straight away. Plenty of others say they’ll “think it over” and go
              quiet.
            </p>
            <p>
              When your diary is full of active jobs, nobody has time to chase 60 or 100 past quotes
              consistently. Those homeowners aren’t necessarily lost — many are still planning the
              work and just need a polite, timely nudge.
            </p>
          </div>
        </section>
        <section id="how">
          <div className="wrap">
            <h2>How the 30-day pilot works</h2>
            <div className="grid">
              {steps.map(([title, text], i) => (
                <article key={title}>
                  <b>0{i + 1}</b>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="pricing" className="wrap split">
          <div>
            <h2>£0 upfront. Pay only when we put a homeowner back in your diary.</h2>
            <h3>What counts as a qualified booked appointment?</h3>
            <p>
              A homeowner from your unconverted quotes who replies confirming they are still
              considering the project and books a confirmed date and time for a showroom visit, home
              survey, or quote-review call.
            </p>
            <p>
              There is <strong>no charge</strong> for polite “no thanks” replies, homeowners who
              already bought elsewhere, or anyone who doesn’t book.
            </p>
            <h3>After the 30-day pilot</h3>
            <p>
              Carry on at £100 per booked appointment, or switch to a flat{" "}
              <strong>£299/month</strong> retainer if you prefer predictable monthly billing. No
              long contracts — stop anytime.
            </p>
          </div>
          <article className="price">
            <h3>30-Day Pilot</h3>
            <p>
              <b>£0</b> setup
            </p>
            <p>
              <b>£100</b> per qualified booked appointment
            </p>
            <p>Minimum requirement of 50+ unconverted quotes from the last 6–12 months</p>
            {chat}
          </article>
        </section>
        <section id="compliance">
          <div className="wrap">
            <h2>How we handle customer data</h2>
            <div className="three">
              {rules.map(([title, text]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="faq" className="wrap">
          <h2>Common questions</h2>
          {questions.map(([title, text]) => (
            <details key={title}>
              <summary>
                {title}
                <Plus />
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </section>
        <section className="wrap contact">
          <h2>Talk directly to the founder.</h2>
          <p>
            QuoteRecover is run by <strong>Owain Williams</strong> in the UK. No call centres, no
            account managers — when you email or book a call, you speak directly with the person
            running your pilot.
          </p>
          {chat}
          <p>
            <a href={email}>owain@quoterecover.co.uk</a>
            <br />
            General enquiries &amp; opt-outs · {hello}
          </p>
        </section>
      </main>
      <footer>
        <div className="wrap">
          © 2026 QuoteRecover (quoterecover.co.uk) · Operated in the UK by Owain Williams.
          <h3>Privacy &amp; B2B Outreach Notice</h3>
          <p>
            We contact UK Limited companies using publicly published business contact details under
            UK PECR corporate-subscriber rules and UK GDPR legitimate interests. To opt out of any
            future contact or request deletion of your details, reply “no thanks” to any email or
            write to {hello}. Complaints are acknowledged within 30 days.
          </p>
        </div>
      </footer>
    </div>
  );
}

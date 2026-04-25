/* Outland Safari — components & sections */

const { useState, useEffect, useRef } = React;

/* ─── Stock photography (Unsplash) ─── */
const U = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const PHOTOS = {
  hero:    U("photo-1516426122078-c23e76319801", 2400),
  itin: {
    "01": U("photo-1547471080-7cc2caa01a7e", 1200),
    "02": U("photo-1534177616072-ef7dc120449d", 1200),
    "03": U("photo-1505881502353-a1986add3762", 1200),
    "04": U("photo-1547471080-7cc2caa01a7e", 1200),
    "05": U("photo-1502323777036-f29e3972d82f", 1200),
  },
  fleet: [
    U("photo-1503376780353-7e6692767b70", 1400),
    U("photo-1492144534655-ae79c964c9d7", 1400),
    U("photo-1544636331-e26879cd4d9b", 1400),
    U("photo-1503376780353-7e6692767b70", 1400),
    U("photo-1533473359331-0135ef1b58bf", 1400),
    U("photo-1606664515524-ed2f786a0bd6", 1400),
  ],
  atelier: U("photo-1507003211169-0a1dd7228f2d", 1200),
  journal: [
    U("photo-1547471080-7cc2caa01a7e", 1200),
    U("photo-1492144534655-ae79c964c9d7", 1200),
    U("photo-1505881502353-a1986add3762", 1200),
  ],
  booking: U("photo-1547471080-7cc2caa01a7e", 2000),
};

/* ─── Image wrapper ─── */
function ImgPh({ caption, tag, dark = false, style, className = "", src, alt = "" }) {
  return (
    <div className={`imgph ${dark ? "dark" : ""} ${src ? "has-img" : ""} ${className}`} style={style}>
      {src && <img src={src} alt={alt} loading="lazy" className="imgph-photo" />}
      {tag && <div className="imgph-tag">{tag}</div>}
      <div className="imgph-frame"></div>
      {caption && !src && <div className="imgph-cap">{caption}</div>}
    </div>
  );
}

/* ─── Reveal on scroll ─── */
function Reveal({ children, delay = 0, clip = false, as: As = "div", className = "", ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      const r = requestAnimationFrame(() => setSeen(true));
      return () => cancelAnimationFrame(r);
    }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0, rootMargin: "0px 0px -5% 0px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <As
      ref={ref}
      className={`${clip ? "reveal-clip" : "reveal"} ${seen ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}s` }}
      {...rest}
    >
      {children}
    </As>
  );
}

/* ─── Nav ─── */
function Nav() {
  return (
    <nav className="nav">
      <a href="#" className="brand">
        Outland Safari
        <span className="mark">EST. 2019 · NBO</span>
      </a>
      <ul className="nav-links">
        <li><a href="#itineraries">Itineraries</a></li>
        <li><a href="#fleet">The Fleet</a></li>
        <li><a href="#about">Atelier</a></li>
        <li><a href="#journal">Journal</a></li>
      </ul>
      <a href="#book" className="nav-cta">Reserve</a>
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  const bgRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      if (!bgRef.current) return;
      bgRef.current.style.transform = `translateY(${window.scrollY * 0.35}px) scale(1.08)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="hero">
      <div className="hero-bg" ref={bgRef}>
        <ImgPh src={PHOTOS.hero} alt="Kenya savanna at golden hour" />
      </div>
      <div className="hero-vignette"></div>
      <div className="hero-corner tr">N 01°17′ · E 36°49′ — NAIROBI</div>
      <div className="hero-corner bl">VOL. IV · MMXXVI</div>

      <div className="hero-content">
        <div className="hero-headline">
          <Reveal className="hero-eyebrow">
            <span className="dot"></span>
            <span className="eyebrow on-dark">Private supercar journeys · Kenya</span>
          </Reveal>
          <h1 className="display">
            <Reveal delay={0.05} clip>The horizon,</Reveal>
            <br />
            <Reveal delay={0.25} clip><em>at speed.</em></Reveal>
          </h1>
        </div>

        <div className="hero-foot">
          <Reveal delay={0.4} className="lede">
            Bespoke road expeditions across the Rift Valley, Maasai Mara, and the
            shores of Lake Turkana — composed for the discerning traveller.
          </Reveal>
          <Reveal delay={0.5} className="stat">
            <span className="stat-num">14</span>
            <span className="stat-label">Curated routes</span>
          </Reveal>
          <Reveal delay={0.55} className="hero-cta">
            <a href="#itineraries" className="btn btn-light">
              <span>Discover Routes</span>
              <span className="arrow"></span>
            </a>
            <span className="meta on-dark">Departures · Jun — Oct · 2026</span>
          </Reveal>
        </div>
      </div>
    </header>
  );
}

/* ─── Marquee ─── */
function Marquee() {
  const items = ["Maasai Mara", "Lake Naivasha", "Mount Kenya", "Samburu", "Amboseli", "Lake Turkana", "Lewa", "Nairobi"];
  const loop = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {loop.map((s, i) => <span key={i}>{s}</span>)}
      </div>
    </div>
  );
}

/* ─── Itineraries ─── */
const ITINS = [
  { num: "01", name: "The Rift Crossing",        route: "Nairobi → Naivasha → Lake Bogoria → Baringo",   days: "5 days",  km: "1 240 km", car: "Aston Martin DB12",           season: "Jun — Sep" },
  { num: "02", name: "Mara at First Light",       route: "Nairobi → Narok → Maasai Mara → Loita Hills",  days: "7 days",  km: "1 580 km", car: "Bentley Continental GT",       season: "Jul — Oct" },
  { num: "03", name: "Coast Highway, Kenyan Sun", route: "Nairobi → Tsavo → Kilifi → Lamu",              days: "9 days",  km: "2 410 km", car: "Porsche 911 Targa 4 GTS",     season: "Year-round" },
  { num: "04", name: "Northern Frontier",         route: "Nanyuki → Samburu → Marsabit → Turkana",       days: "11 days", km: "2 980 km", car: "Land Rover Defender V8",      season: "Aug — Mar" },
  { num: "05", name: "Mountains & Meadows",       route: "Nairobi → Aberdares → Mount Kenya → Lewa",     days: "6 days",  km: "1 150 km", car: "Ferrari Roma Spider",          season: "Jun — Oct" },
];

function Itineraries() {
  return (
    <section id="itineraries" className="section section--ivory">
      <div className="container">
        <div className="section-head">
          <Reveal className="lhs">
            <h2 className="display">Curated <em>itineraries</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="rhs">
            <span className="meta">II — JOURNEYS</span>
            <p style={{ marginTop: 12 }}>
              Every route is privately scouted and individually composed. Drivers, lodges,
              and pace adjusted to the cadence of your party — never to a coach schedule.
            </p>
          </Reveal>
        </div>

        <div className="itineraries-grid">
          {ITINS.map((it, i) => (
            <Reveal key={it.num} delay={i * 0.05} className="itin">
              <div className="itin-num">{it.num} / {String(ITINS.length).padStart(2, "0")}</div>
              <div className="itin-name">{it.name}</div>
              <div className="itin-route">{it.route}</div>
              <div className="itin-stats">
                <div className="row"><span>Length</span><span>{it.days}</span></div>
                <div className="row"><span>Distance</span><span>{it.km}</span></div>
                <div className="row"><span>Vehicle</span><span>{it.car}</span></div>
              </div>
              <div className="itin-arrow"></div>
              <div className="itin-preview">
                <ImgPh src={PHOTOS.itin[it.num]} tag={it.num} alt={it.name} style={{ width: "100%", height: "100%" }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Fleet ─── */
const FLEET = [
  { name: "Aston Martin DB12",      year: "2024", power: "671 hp", drive: "RWD", trans: "8-spd auto" },
  { name: "Bentley Continental GT", year: "2024", power: "542 hp", drive: "AWD", trans: "8-spd DCT"  },
  { name: "Porsche 911 Targa 4 GTS",year: "2025", power: "473 hp", drive: "AWD", trans: "8-spd PDK"  },
  { name: "Ferrari Roma Spider",     year: "2024", power: "612 hp", drive: "RWD", trans: "8-spd DCT"  },
  { name: "Land Rover Defender V8",  year: "2025", power: "518 hp", drive: "AWD", trans: "8-spd auto" },
  { name: "Range Rover SV LWB",      year: "2025", power: "615 hp", drive: "AWD", trans: "8-spd auto" },
];

function Fleet() {
  return (
    <section id="fleet" className="section section--dark">
      <div className="container">
        <div className="section-head">
          <Reveal className="lhs">
            <h2 className="display" style={{ color: "var(--paper)" }}>The <em>fleet</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="rhs">
            <span className="meta on-dark">III — INSTRUMENTS</span>
            <p style={{ marginTop: 12, color: "rgba(245,241,234,0.78)" }}>
              A small, exact collection. Maintained in-house in Karen, Nairobi.
              Each vehicle accompanied by a lead driver and chase support.
            </p>
          </Reveal>
        </div>

        <div className="fleet-rail">
          {FLEET.slice(0, 3).map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className="fleet-card">
              <ImgPh dark src={PHOTOS.fleet[i]} alt={c.name} tag={`0${i+1}`} />
              <div className="info">
                <h3>{c.name}</h3>
                <span className="yr">MY {c.year}</span>
              </div>
              <div className="specs">
                <span>Power<b>{c.power}</b></span>
                <span>Drive<b>{c.drive}</b></span>
                <span>Trans<b>{c.trans}</b></span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="rule rule-dark" style={{ margin: "64px 0" }}></div>

        <div className="fleet-rail">
          {FLEET.slice(3).map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className="fleet-card">
              <ImgPh dark src={PHOTOS.fleet[i+3]} alt={c.name} tag={`0${i+4}`} />
              <div className="info">
                <h3>{c.name}</h3>
                <span className="yr">MY {c.year}</span>
              </div>
              <div className="specs">
                <span>Power<b>{c.power}</b></span>
                <span>Drive<b>{c.drive}</b></span>
                <span>Trans<b>{c.trans}</b></span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Philosophy ─── */
function Philosophy() {
  return (
    <section id="about" className="section section--bone">
      <div className="container">
        <div className="philosophy">
          <Reveal>
            <ImgPh src={PHOTOS.atelier} alt="Founder, Karen, Nairobi" tag="ATELIER" />
          </Reveal>
          <Reveal delay={0.15} className="copy">
            <span className="meta">IV — PHILOSOPHY</span>
            <h2 className="display">
              A <em>quieter</em> way to see Kenya — at one hundred and forty kilometres an hour.
            </h2>
            <p>
              Outland Safari was founded on a simple instinct: that the most cinematic country
              in the world deserves a more deliberate kind of journey. We lend you a car, a
              driver who has known these roads for thirty years, and the discretion to disappear
              into them.
            </p>
            <p>No fixed groups. No coach windows. Twelve guests a season, by introduction.</p>
            <div className="signature">
              Mwangi Karanja
              <small>FOUNDER · LEAD DRIVER · 1996—</small>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
const QUOTES = [
  { q: "The first morning out of Naivasha, with the Rift opening up in front of us, I understood why they choose these particular cars. It is engineering meeting geography.", who: "Lorenzo M.", where: "Milan · DB12 · 7 days" },
  { q: "Discreet to the point of invisibility, exacting in every other respect. Mwangi knew the road like a sentence he had written himself.", who: "Eleanor R.", where: "London · Continental GT · 9 days" },
  { q: "I have travelled Africa for thirty years. This was the first time the country felt like it was mine for the week.", who: "Dr. Henrik B.", where: "Copenhagen · Defender V8 · 11 days" },
  { q: "We arrived at Lewa at dusk. Nobody spoke for a long time. The trip was already worth it.", who: "Anaïs & Paul L.", where: "Paris · Roma Spider · 6 days" },
];

function Testimonials() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="section-head" style={{ borderBottomColor: "rgba(245,241,234,0.18)" }}>
          <Reveal className="lhs">
            <h2 className="display" style={{ color: "var(--paper)" }}>In their <em>own words</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="rhs">
            <span className="meta on-dark">V — DISPATCHES</span>
            <p style={{ marginTop: 12, color: "rgba(245,241,234,0.78)" }}>
              Selected correspondence from prior guests.
              References available privately, by request.
            </p>
          </Reveal>
        </div>
        <div className="testimonials">
          {QUOTES.map((t, i) => (
            <Reveal key={i} delay={i * 0.08} className="testimonial">
              <div className="quote">"{t.q}"</div>
              <div className="attr">
                <b>— {t.who}</b>
                <span>{t.where}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Journal ─── */
const POSTS = [
  { cat: "Field notes", date: "MAR · 2026", title: "On the road to Loiyangalani",  lede: "Notes from a five-day reconnaissance through the Suguta Valley — and why we no longer drive it after eleven." },
  { cat: "The fleet",   date: "FEB · 2026", title: "A Ferrari, in Nairobi",         lede: "How the Roma Spider was prepared, shipped, and re-tuned for the highland air at six thousand feet." },
  { cat: "Routes",      date: "JAN · 2026", title: "Why we drive the long way to Lamu", lede: "The case for nine days when seven would do — and the small towns that make the difference." },
];

function Journal() {
  return (
    <section id="journal" className="section section--ivory">
      <div className="container">
        <div className="section-head">
          <Reveal className="lhs">
            <h2 className="display">From the <em>journal</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="rhs">
            <span className="meta">VI — STORIES</span>
            <p style={{ marginTop: 12 }}>
              Dispatches from the workshop and the road. Published occasionally, when there
              is something worth saying.
            </p>
          </Reveal>
        </div>
        <div className="journal-grid">
          {POSTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <a className="journal-card" href="#">
                <ImgPh src={PHOTOS.journal[i]} alt={p.title} tag={`0${i+1}`} />
                <div className="meta-row">
                  <span className="cat">{p.cat}</span>
                  <span className="meta">{p.date}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.lede}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Booking ─── */
function Booking() {
  return (
    <section id="book" className="booking">
      <div className="booking-bg">
        <ImgPh src={PHOTOS.booking} alt="Kenya highway at dusk" />
      </div>
      <div className="container booking-content">
        <Reveal>
          <span className="eyebrow on-dark">VII — RESERVE</span>
          <h2 className="display" style={{ marginTop: 20 }}>
            A season, by <em>introduction.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="rhs">
          <p>
            Twelve guest parties per season. Inquiries are reviewed personally.
            Initial conversations take place by telephone or in our atelier in Karen.
          </p>
          <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Email address" required />
            <select defaultValue="">
              <option value="" disabled>Itinerary</option>
              {ITINS.map(it => <option key={it.num}>{it.name}</option>)}
            </select>
            <select defaultValue="">
              <option value="" disabled>Window</option>
              <option>Jun — Aug 2026</option>
              <option>Sep — Oct 2026</option>
              <option>Nov — Mar 2027</option>
              <option>Open</option>
            </select>
            <button className="submit" type="submit">Begin</button>
          </form>
          <span className="meta on-dark">+254 · 20 · 5022 · 100 — concierge@outlandsafari.co.ke</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="name">Outland Safari</div>
            <p>Private supercar journeys across the Republic of Kenya. Operating from Karen, Nairobi since 2019.</p>
          </div>
          <div>
            <h4>Journeys</h4>
            <ul>
              {ITINS.slice(0, 4).map(it => <li key={it.num}><a href="#">{it.name}</a></li>)}
            </ul>
          </div>
          <div>
            <h4>Atelier</h4>
            <ul>
              <li><a href="#">Philosophy</a></li>
              <li><a href="#">The fleet</a></li>
              <li><a href="#">Drivers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <h4>Reach us</h4>
            <ul>
              <li><a href="#">+254 · 20 · 5022 · 100</a></li>
              <li><a href="#">concierge@outlandsafari.co.ke</a></li>
              <li><a href="#">Karen Road · Nairobi</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© MMXXVI · Outland Safari Ltd · KEN</span>
          <span>Designed in Nairobi · Made for the long way around</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  Reveal, ImgPh, Nav, Hero, Marquee,
  Itineraries, Fleet, Philosophy, Testimonials, Journal, Booking, Footer,
});

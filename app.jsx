// Pollos Asados Moraga — landing page
// All sections built from "puzzle pieces" that assemble on scroll.

const { useEffect, useRef } = React;

// --- Placeholder helper (textured beige rectangles with mono labels) ---
function Placeholder({ label, sub, variant }) {
  return (
    <div className={`placeholder${variant ? ' ' + variant : ''}`}>
      <div className="pl-inner">
        <strong>{label}</strong>
        {sub && <small>{sub}</small>}
      </div>
    </div>
  );
}

// --- Hook: scroll-driven puzzle assembly. Works in any iframe context. ---
function usePuzzleFallback() {
  useEffect(() => {
    let raf = 0;
    const reveal = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const trigger = vh * 0.92; // reveal when top is in upper 92% of viewport
      const pending = document.querySelectorAll('.piece:not(.is-in)');
      let groupCounters = new WeakMap();
      pending.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < trigger && r.bottom > 0) {
          const parent = el.parentElement;
          const c = (groupCounters.get(parent) || 0);
          groupCounters.set(parent, c + 1);
          const delay = Math.min(c * 50, 420);
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add('is-in');
        }
      });
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; reveal(); });
    };
    // Initial passes — first one catches above-the-fold pieces;
    // delayed pass catches anything that mounted/loaded late.
    reveal();
    const t1 = setTimeout(reveal, 100);
    const t2 = setTimeout(reveal, 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(t1); clearTimeout(t2);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

// --- Animated logotype — mirrors the brand logo: script line on top, slab name below ---
function HeroTitle() {
  // pseudo-random scatter — deterministic per index
  const scatter = (i, salt = 0) => {
    const seed = (i * 137 + salt * 41) % 360;
    const tx = ((seed * 13) % 220) - 110;
    const ty = ((seed * 7) % 180) - 90;
    const rot = ((seed * 3) % 70) - 35;
    return { '--tx': `${tx}px`, '--ty': `${ty}px`, '--rot': `${rot}deg`, '--scl': 0.6 };
  };
  const pre = ['Churrería', '·', 'Pollos', 'Asados'];
  const word = 'Moraga';
  return (
    <div className="hero-titleblock">
      <div className="hero-pre">
        {pre.map((w, i) => (
          <span key={i} className="piece" style={{ display: 'inline-block', marginRight: w === '·' ? 16 : 18, ...scatter(i, 9) }}>
            {w === '·' ? <span className="dot">·</span> : w}
          </span>
        ))}
      </div>
      <h1 className="hero-title">
        <span className="row">
          {word.split('').map((ch, i) => (
            <span
              key={i}
              className="letter piece"
              style={scatter(i, 1)}
            >
              {ch}
            </span>
          ))}
        </span>
      </h1>
    </div>
  );
}

function Hero() {
  return (
    <header className="hero">
      <nav className="nav">
        <div className="nav-mark">
          <img src="assets/logo-moraga.png" alt="Pollos Asados Moraga" />
        </div>
        <div className="nav-links">
          <a href="#pollo">El Pollo</a>
          <a href="#patatas">Patatas</a>
          <a href="#churros">Churros</a>
          <a href="#contacto">Contacto</a>
        </div>
        <a className="nav-cta" href="#contacto">Pide por teléfono</a>
      </nav>

      <div className="hero-stage">
        <div className="hero-left">
          <HeroTitle />

          <p className="hero-tag piece" style={{ '--tx': '0px', '--ty': '40px' }}>
            Pollos asados al asador, churros del día,
            patatas fritas. <em>Todo hecho a mano.</em>
          </p>

          <div className="hero-meta">
            <div className="hero-meta-item piece" style={{ '--tx': '-30px', '--ty': '40px' }}>
              <div className="lbl">Abierto Miércoles, Sábados y Domingos</div>
              <div className="val">08:00 — 14:30</div>
            </div>
            <div className="hero-meta-item piece" style={{ '--tx': '0px', '--ty': '60px' }}>
              <div className="lbl">Llama y reserva</div>
              <div className="val">+34 606 380 940</div>
            </div>
            <div className="hero-meta-item piece" style={{ '--tx': '30px', '--ty': '40px' }}>
              <div className="lbl">Encuéntranos</div>
              <div className="val">C/ Las Cañadillas, 1, 02100</div>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-tile tile-1 piece">
            <Placeholder
              label="Pollo entero asado"
              sub="hero shot · 1200×900"
              variant="warm"
            />
          </div>
          <div className="hero-tile tile-2 piece">
            <Placeholder
              label="Churros con chocolate"
              sub="overhead · 900×700"
            />
          </div>
          <div className="hero-tile tile-3 piece">
            <Placeholder
              label="Patatas artesanas"
              sub="closeup · 700×700"
              variant="dark"
            />
          </div>
          <div className="hero-tile tile-mark piece">
            Hecho<br/><strong>a&nbsp;mano</strong><br/>cada día
          </div>
        </div>
      </div>

      <div className="scroll-hint">
        <span>Desliza</span>
        <span className="line" />
      </div>
    </header>
  );
}

function Marquee() {
  const items = [
    'Pollos asados',
    'Patatas a cuchillo',
    'Churros del día',
    'Chocolate espeso',
    'Croquetas caseras',
    'Porras de toda la vida',
  ];
  // duplicate for seamless loop
  const doubled = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {doubled.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

function Values() {
  const rows = [
    { n: '01', t: 'Pollos frescos, asados despacio'},
    { n: '02', t: 'Patatas a cuchillo', d: 'Pelamos, cortamos y freímos en aceite limpio cada servicio.' },
    { n: '03', t: 'Masa hecha a mano', d: 'Churros y porras amasados y fritos al momento.' },
    { n: '04', t: 'Chocolate de verdad', d: 'Cobertura derretida a fuego suave. Espeso, como debe ser.' },
  ];
  return (
    <section className="section values">
      <div className="container">
        <div className="values-grid">
          <div>
            <div className="eyebrow piece" style={{ '--tx': '-30px' }}>Nuestra cocina</div>
            <h2 className="values-headline piece" style={{ '--tx': '-30px', '--ty': '20px' }}>
              Todo <em>artesano</em>,<br/>
              todo del día,<br/>
              todo a mano.
            </h2>
          </div>
          <div className="values-list">
            {rows.map((r, i) => (
              <div
                key={r.n}
                className="values-row piece"
                style={{ '--tx': `${40 + i * 10}px`, '--ty': `${20 + i * 8}px`, '--rot': `${(i % 2 === 0 ? 1 : -1) * 1.5}deg` }}
              >
                <div className="values-num">{r.n}</div>
                <div>
                  <h4>{r.t}</h4>
                  <p>{r.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- Chicken section -----
function ChickenSection() {
  return (
    <section id="pollo" className="section product chicken">
      <div className="container">
        <div className="product-head">
          <div className="product-num piece" style={{ '--tx': '-60px', '--rot': '-8deg' }}>01</div>
          <h2 className="product-title piece" style={{ '--tx': '40px', '--ty': '20px' }}>
            El <em>pollo</em> asado
          </h2>
          <div className="product-meta piece" style={{ '--tx': '60px' }}>
            <span>asado lento · en su jugo</span>
          </div>
        </div>

        <div className="chicken-grid">
          <div className="chicken-hero piece" style={{ '--tx': '-80px', '--ty': '60px', '--rot': '-3deg' }}>
            <Placeholder label="Pollo entero asado" sub="full-bleed · 1000×1200" variant="warm" />
          </div>

          <div className="chicken-side">
            <div className="option-card piece" style={{ '--tx': '80px', '--ty': '-40px', '--rot': '3deg' }}>
              <div className="option-tag">¼</div>
              <div>
                <h5>Cuarto de pollo</h5>
              </div>
            </div>

            <div className="option-card piece" style={{ '--tx': '100px', '--ty': '40px', '--rot': '-2deg' }}>
              <div className="option-tag">½</div>
              <div>
                <h5>Medio pollo</h5>
              </div>
            </div>

            <div className="option-card piece" style={{ '--tx': '120px', '--ty': '20px', '--rot': '2deg' }}>
              <div className="option-tag">1</div>
              <div>
                <h5>Pollo entero</h5>
              </div>
            </div>

            <div className="chicken-quote piece" style={{ '--tx': '60px', '--ty': '80px' }}>
              <div className="script">"Asado despacio. Sin prisa."</div>
              <div className="sig">— Asador Moraga</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- Fries section -----
function FriesSection() {
  const sizes = [
    { id: 's', tag: 'S', name: 'Ración pequeña', grams: '180 g', cls: 'fry-s', sub: '300×340' },
    { id: 'm', tag: 'M', name: 'Ración mediana', grams: '320 g', cls: 'fry-m', sub: '300×440' },
    { id: 'l', tag: 'L', name: 'Ración familiar', grams: '500 g', cls: 'fry-l', sub: '300×540' },
  ];
  return (
    <section id="patatas" className="section product fries">
      <div className="container">
        <div className="product-head">
          <div className="product-num piece" style={{ '--tx': '-60px', '--rot': '8deg' }}>02</div>
          <h2 className="product-title piece" style={{ '--tx': '-40px', '--ty': '20px' }}>
            Las <em>patatas</em>
          </h2>
          <div className="product-meta piece" style={{ '--tx': '60px' }}>
            <span className="price">3 tamaños</span>
            <span>cortadas a cuchillo</span>
          </div>
        </div>

        <div className="fries-row">
          {sizes.map((s, i) => (
            <div
              key={s.id}
              className={`fry ${s.cls} piece`}
              style={{ '--tx': `${(i - 1) * 80}px`, '--ty': `${80 + i * 30}px`, '--rot': `${(i - 1) * 4}deg` }}
            >
              <div className="fry-img">
                <span className="fry-size-tag">Tam. {s.tag}</span>
                <Placeholder label={s.name} sub={s.sub} />
              </div>
              <h4>{s.name}</h4>
              <div className="grams">{s.grams}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ----- Churros section -----
function ChurrosSection() {
  return (
    <section id="churros" className="section product churros">
      <div className="container">
        <div className="product-head">
          <div className="product-num piece" style={{ '--tx': '-60px', '--rot': '-8deg' }}>03</div>
          <h2 className="product-title piece" style={{ '--tx': '40px', '--ty': '20px' }}>
            Los <em>churros</em>
          </h2>
          <div className="product-meta piece" style={{ '--tx': '60px' }}>
            <span className="price">3 variantes</span>
            <span>fritos al momento</span>
          </div>
        </div>

        <div className="churros-stage">
          <div className="churro churro-1 piece">
            <Placeholder label="Porras" sub="closeup · 600×900" />
          </div>
          <div className="churro churro-2 piece">
            <Placeholder label="Churro clásico" sub="closeup · 600×1000" variant="warm" />
          </div>
          <div className="churro churro-3 piece">
            <Placeholder label="Churro bañado" sub="closeup · 600×900" variant="dark" />
          </div>

          <div className="churro-label label-1 piece">
            <h5>Porras</h5>
            <p>Gruesas · crujientes</p>
          </div>
          <div className="churro-label label-2 piece">
            <h5>Churro</h5>
            <p>Fino · al momento</p>
          </div>
          <div className="churro-label label-3 piece">
            <h5>Bañado en chocolate</h5>
            <p>Cobertura espesa</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- Pair: hot chocolate + croquetas -----
function PairSection() {
  return (
    <section className="section product pair">
      <div className="container">
        <div className="product-head">
          <div className="product-num piece" style={{ '--tx': '-60px', '--rot': '6deg' }}>04</div>
          <h2 className="product-title piece" style={{ '--tx': '40px', '--ty': '20px' }}>
            Y para <em>acompañar</em>
          </h2>
          <div className="product-meta piece" style={{ '--tx': '60px' }}>
            <span className="price">imprescindibles</span>
            <span>de la casa, de toda la vida</span>
          </div>
        </div>

        <div className="pair-grid">
          <div className="pair-card pair-1 piece">
            <div className="pair-img">
              <Placeholder label="Chocolate espeso" sub="taza vertical · 800×840" variant="dark" />
            </div>
            <div className="pair-body">
              <h3>Chocolate <em>a la taza</em></h3>
              <div className="pair-foot">
                <span className="note">Pídelo con churros</span>
              </div>
            </div>
          </div>

          <div className="pair-card pair-2 piece">
            <div className="pair-img">
              <Placeholder label="Croquetas caseras" sub="ración · 800×840" variant="warm" />
            </div>
            <div className="pair-body">
              <h3>Croquetas <em>de la casa</em></h3>
              <div className="pair-foot">
                <span className="note">Recién fritas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- Contact -----
function ContactSection() {
  const hours = [
    ['Miércoles', '08:00 — 14:30', 'Tarazona de la Mancha'],
    ['Sábado', '08:00 — 14:30', 'Cenizate'],
    ['Domingo', '08:00 — 14:00', 'Tarazona de la Mancha'],
  ];
  return (
    <section id="contacto" className="section contact">
      <div className="container">
        <div className="eyebrow piece" style={{ '--tx': '-40px' }}>Visítanos · llama · encárgalo</div>
        <h2 className="contact-head piece" style={{ '--tx': '-40px', '--ty': '30px' }}>
          Pásate por <em>Moraga</em>.
        </h2>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-block piece" style={{ '--tx': '-60px', '--ty': '20px' }}>
              <div className="lbl">Dirección</div>
              <div className="val">
                Calle Las Cañadillas, 1<br/>
                02100 Tarazona de la Mancha, Albacete · España
              </div>
            </div>

            <div className="contact-block piece" style={{ '--tx': '-40px', '--ty': '30px' }}>
              <div className="lbl">Reservas y encargos</div>
              <div className="val">
                <a href="tel:+34912345678">+34 606 380 940</a><br/>
                <a href="mailto:hola@pollosmoraga.es">hola@pollosmoraga.es</a>
              </div>
            </div>

            <div className="contact-block piece" style={{ '--tx': '-20px', '--ty': '40px' }}>
              <div className="lbl">Horario</div>
              <div className="hours-grid" style={{ marginTop: 14 }}>
                {hours.map(([d, t, closed]) => (
                  <React.Fragment key={d}>
                    <div className="day">{d}</div>
                    <div className={`time ${closed ? 'closed' : ''}`}>{t}</div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="map-card piece" style={{ '--tx': '80px', '--ty': '40px', '--rot': '3deg' }}>
            <Placeholder label="Plano del local" sub="mapa · 800×800" variant="dark" />
          </div>
        </div>

        <footer>
          <div className="left">
            <strong>Pollos Asados Moraga</strong> · Desde 2008
          </div>
          <div className="right">© {new Date().getFullYear()} · Hecho a mano </div>
        </footer>
      </div>
    </section>
  );
}

function App() {
  usePuzzleFallback();
  return (
    <>
      <Hero />
      <Marquee />
      <Values />
      <ChickenSection />
      <FriesSection />
      <ChurrosSection />
      <PairSection />
      <ContactSection />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

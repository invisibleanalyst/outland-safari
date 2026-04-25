/* App shell — assembles sections and wires reorder tweak */

const TWEAK_DEFAULTS = {
  "sectionOrder": ["itineraries", "fleet", "philosophy", "testimonials", "journal"]
};

const SECTION_MAP = {
  itineraries:  { label: "Itineraries",  node: () => <Itineraries /> },
  fleet:        { label: "The Fleet",    node: () => <Fleet /> },
  philosophy:   { label: "Philosophy",   node: () => <Philosophy /> },
  testimonials: { label: "Testimonials", node: () => <Testimonials /> },
  journal:      { label: "Journal",      node: () => <Journal /> },
};

function SectionReorder({ order, onChange }) {
  const dragIdx = React.useRef(null);
  const [hover, setHover] = React.useState(null);

  const move = (from, to) => {
    if (from === to || from == null || to == null) return;
    const next = [...order];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {order.map((key, i) => (
        <div
          key={key}
          draggable
          onDragStart={() => { dragIdx.current = i; }}
          onDragOver={(e) => { e.preventDefault(); setHover(i); }}
          onDragLeave={() => setHover(null)}
          onDrop={(e) => { e.preventDefault(); move(dragIdx.current, i); setHover(null); dragIdx.current = null; }}
          onDragEnd={() => { setHover(null); dragIdx.current = null; }}
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "8px 10px", borderRadius: 6,
            background: hover === i ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.55)",
            border: "0.5px solid rgba(0,0,0,0.08)",
            cursor: "grab", userSelect: "none", fontSize: 11.5,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "ui-monospace, monospace", color: "rgba(0,0,0,0.4)", fontSize: 10 }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{SECTION_MAP[key].label}</span>
          </span>
          <span style={{ color: "rgba(0,0,0,0.3)", fontSize: 14 }}>≡</span>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const order = (t.sectionOrder || TWEAK_DEFAULTS.sectionOrder).filter(k => SECTION_MAP[k]);
  const fullOrder = [...order, ...Object.keys(SECTION_MAP).filter(k => !order.includes(k))];

  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      {fullOrder.map(key => (
        <React.Fragment key={key}>{SECTION_MAP[key].node()}</React.Fragment>
      ))}
      <Booking />
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Section order" />
        <div style={{ fontSize: 10.5, color: "rgba(41,38,27,0.55)", lineHeight: 1.5, marginBottom: 4 }}>
          Drag to reorder. Hero, marquee, booking and footer stay fixed.
        </div>
        <SectionReorder
          order={fullOrder}
          onChange={next => setTweak("sectionOrder", next)}
        />
        <TweakButton
          label="Reset order"
          secondary
          onClick={() => setTweak("sectionOrder", ["itineraries", "fleet", "philosophy", "testimonials", "journal"])}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

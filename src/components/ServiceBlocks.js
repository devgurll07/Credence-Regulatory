// Text blocks shared by the service pages and the country pages. Styles are in service.css.

// Items can be a string or a { title, text } object
const norm = (arr = []) => arr.map((x) => (typeof x === "string" ? { title: x } : x));

export const Paragraphs = ({ items }) => (
  <div className="cr-svc-text">{items.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
);

export const Points = ({ items }) => (
  <dl className="cr-svc-points">
    {norm(items).map((it) => (
      <div key={it.title}>
        <dt>{it.title}</dt>
        {it.text && <dd>{it.text}</dd>}
      </div>
    ))}
  </dl>
);

export const Marked = ({ items, icon: Icon, warn = false }) => (
  <ul className="cr-svc-marked" data-warn={warn || undefined}>
    {norm(items).map((it) => (
      <li key={it.title}>
        <Icon aria-hidden="true" />
        <span>
          <span className={it.text ? "block font-bold text-ink" : ""}>{it.title}</span>
          {it.text && <span className="mt-1 block">{it.text}</span>}
        </span>
      </li>
    ))}
  </ul>
);

export const Steps = ({ items }) => (
  <ol className="cr-steps">
    {items.map((p, i) => (
      <li key={p.title} className="flex gap-5">
        <span className="cr-step-no">{i + 1}</span>
        <div className="pt-1.5">
          <h3 className="text-lg font-bold text-ink">{p.title}</h3>
          <p className="mt-1 leading-relaxed">{p.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

export const Faq = ({ items }) => (
  <div className="cr-svc-faq">
    {items.map((f) => (
      <details key={f.q}>
        <summary>{f.q}</summary>
        <p>{f.a}</p>
      </details>
    ))}
  </div>
);

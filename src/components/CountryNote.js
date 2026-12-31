// Sources and the date of the last check. Shown on every country page.
export default function CountryNote({ checked, sources }) {
  return (
    <div className="cr-svc-panel">
      {sources?.length > 0 && (
        <>
          <p className="font-bold text-ink">Official sources</p>
          <ul className="mb-5 mt-2 space-y-1.5">
            {sources.map(([label, url]) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold underline underline-offset-4">{label}</a>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="text-[15px] leading-relaxed">
        Rules checked on {checked}. This page is general information, not legal or tax advice. Rules and amounts change, and some steps must be
        carried out by a lawyer, notary, tax adviser or representative who is based in the country. We tell you when that applies to your case.
      </p>
    </div>
  );
}

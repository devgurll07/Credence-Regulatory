import "./home.css";
import "./service.css";

export default function LegalLayout({ title, updated, sections }) {
  return (
    <main className="cr-home cr-theme">
      <section className="cr-svc-head">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16">
          <h1>{title}</h1>
          <p className="mt-3">Last updated: {updated}</p>
        </div>
      </section>
      <div className="bg-white">
        <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 md:py-20">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-[700] text-ink">{s.title}</h2>
              <p className="mt-2.5 max-w-[44rem] text-[1.0625rem] leading-8">{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";
import "./home.css";
import "./auth.css";

// Shared frame for the login, sign up, password and account pages.
// side: heading for the picture panel. Leave it out for a single narrow card.
export default function AuthShell({ side, title, sub, children }) {
  return (
    <main className="cr-home cr-theme cr-auth">
      <div className="cr-auth-card" data-side={side ? "" : undefined}>
        {side && (
          <section className="cr-auth-side">
            <Image src="/images/light/auth.webp" alt="" width={1100} height={1100} sizes="(min-width: 1024px) 560px, 1px" />
            <h2 className="cr-auth-title">{side}</h2>
          </section>
        )}
        <section className="cr-auth-form">
          <h1 className="cr-auth-title">{title}</h1>
          {sub && <p className="mt-2">{sub}</p>}
          {children}
        </section>
      </div>
    </main>
  );
}

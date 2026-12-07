import { Link, useLocation } from "react-router-dom";
import "../components/styles/not-found.css";

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <main className="nf-page">
      <p className="nf-code">404</p>
      <h1 className="nf-title">Nothing lives here</h1>
      <p className="nf-text">
        There is no page at <code>{pathname}</code>. It may have moved, or the link has a typo.
      </p>
      <Link className="nf-home" to="/">← Back to the hub</Link>
    </main>
  );
}

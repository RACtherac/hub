// Shown while a page's code downloads the first time it is opened.
export default function PageLoading() {
  return (
    <p style={{ padding: "2rem", fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
      Loading…
    </p>
  );
}

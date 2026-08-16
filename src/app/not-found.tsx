import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 / route not found</p>
      <h1>That road is not on this map.</h1>
      <p>Return to the planning workspace and choose the next step that fits your import journey.</p>
      <Link className="button button-dark" href="/">Back to KeiWay</Link>
    </main>
  );
}

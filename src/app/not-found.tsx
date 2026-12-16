import Link from "next/link";
export default function NotFound() {
  return <main className="not-found"><p className="eyebrow">ERROR 404 / EXPECTED SOMETHING ELSE?</p><h1>YOU FOUND<br />A BUG.</h1><p>This page doesn&apos;t exist. Neither does your bug-free code.</p><Link className="button button-dark" href="/">BACK TO THE DAMAGE</Link></main>;
}

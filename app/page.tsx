import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Legal",
  description: "Legal information for Photo Magic Report."
};

export default function HomePage() {
  return (
    <article className="page page--index">
      <p className="eyebrow">Legal</p>
      <h1>Photo Magic Report</h1>
      <p className="lead">Legal information for Photo Magic Report.</p>
      <ul className="link-list">
        <li>
          <Link href="/privacy">Privacy Policy</Link>
        </li>
        <li>
          <Link href="/terms">Terms of Service</Link>
        </li>
      </ul>
    </article>
  );
}

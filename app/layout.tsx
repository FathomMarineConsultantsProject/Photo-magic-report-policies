import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const appName = "Photo Magic Report";
const contactEmail = "contact@fathommarineconsultants.com";

export const metadata: Metadata = {
  metadataBase: new URL("https://photo-magic-report.vercel.app"),
  title: {
    default: `${appName} Legal`,
    template: `%s | ${appName}`
  },
  description: `Legal information for ${appName}.`
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="site-header__inner">
              <Link className="brand" href="/">
                {appName}
              </Link>
              <nav aria-label="Main navigation" className="site-nav">
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/terms">Terms of Service</Link>
              </nav>
            </div>
          </header>
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            <div className="site-footer__inner">
              <p>{appName}</p>
              <nav aria-label="Footer navigation">
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/terms">Terms of Service</Link>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </nav>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

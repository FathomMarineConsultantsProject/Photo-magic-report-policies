import type { Metadata } from "next";

const contactEmail = "contact@fathommarineconsultants.com";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Photo Magic Report."
};

export default function TermsOfServicePage() {
  return (
    <article className="page">
      <p className="eyebrow">Terms of Service</p>
      <h1>Terms of Service</h1>
      <p className="updated">Last updated: June 25, 2026</p>

      <h2>Acceptance of Terms</h2>
      <p>
        These Terms of Service govern your use of Photo Magic Report. By
        accessing or using the app, you agree to these Terms. If you do not
        agree, you should not use Photo Magic Report.
      </p>

      <h2>Description of Service</h2>
      <p>
        Photo Magic Report helps users create marine inspection reports and
        export reports as PDFs. The app provides tools for entering inspection
        information, attaching photos, managing report details, and generating
        report documents from user-entered content.
      </p>

      <h2>User Responsibilities</h2>
      <p>You are responsible for your use of Photo Magic Report, including:</p>
      <ul>
        <li>Providing accurate report data and reviewing report contents.</li>
        <li>
          Having authority, permission, or consent to enter client, vessel,
          company, and contact details.
        </li>
        <li>Ensuring you have rights to uploaded photos and report content.</li>
        <li>
          Not uploading illegal, harmful, misleading, abusive, or
          copyright-infringing content.
        </li>
      </ul>

      <h2>Marine and Professional Disclaimer</h2>
      <p>
        Reports are generated from data, photos, and other content entered by
        users. Photo Magic Report does not certify vessel safety,
        seaworthiness, regulatory compliance, class status, insurance status, or
        legal compliance.
      </p>
      <p>
        Photo Magic Report does not replace professional judgment,
        classification society review, regulator approval, insurer assessment,
        or legal advice. You remain responsible for inspection conclusions,
        professional decisions, report accuracy, and any use or reliance on
        reports you create.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Premium access unlocks paid report features, premium report types,
        unlimited inspection creation, and PDF exports. Payments are handled by
        Apple App Store or Google Play.
      </p>
      <p>
        Subscriptions renew automatically unless cancelled through Apple App
        Store or Google Play before renewal. Restore purchases is available in
        the app where supported. Refunds are handled by Apple or Google
        according to their policies. Deleting your Photo Magic Report account
        does not automatically cancel an Apple App Store or Google Play
        subscription.
      </p>

      <h2>Account Deletion</h2>
      <p>
        You can delete your account from the Profile area of the app. Active
        subscribers may need to cancel their Apple App Store or Google Play
        subscription first to prevent future renewal or charges through the
        platform where the subscription was purchased.
      </p>

      <h2>Copyright and Takedown</h2>
      <p>
        You must own, license, or otherwise have the necessary rights to upload
        photos, images, text, and other report content to Photo Magic Report.
        Copyright or takedown complaints may be sent to{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>

      <h2>Acceptable Use</h2>
      <p>
        You must not misuse Photo Magic Report, interfere with the app or its
        services, attempt unauthorized access, upload malicious content, violate
        laws, infringe third-party rights, or use the app in a way that could
        harm other users, service providers, or the operation of the app.
      </p>

      <h2>Availability</h2>
      <p>
        Photo Magic Report may be updated, interrupted, limited, suspended, or
        discontinued from time to time. We do not guarantee that the app or any
        feature will always be available, error-free, or uninterrupted.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        Photo Magic Report is provided as-is and as available. To the maximum
        extent allowed by law, we are not liable for missed defects, inaccurate
        user entries, inspection conclusions, commercial losses, third-party
        reliance, lost profits, lost data, business interruption, or indirect,
        incidental, special, consequential, or punitive damages arising from or
        related to use of the app or reports generated through it.
      </p>

      <h2>Changes to Terms</h2>
      <p>
        We may update these Terms from time to time. When we make changes, we
        will update the "Last updated" date above. Continued use of Photo Magic
        Report after changes are posted means you accept the updated Terms.
      </p>

      <h2>Contact</h2>
      <p>
        For legal, copyright, takedown, or Terms questions, contact{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    </article>
  );
}

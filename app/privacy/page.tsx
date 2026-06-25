import type { Metadata } from "next";

const contactEmail = "contact@fathommarineconsultants.com";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Photo Magic Report."
};

export default function PrivacyPolicyPage() {
  return (
    <article className="page">
      <p className="eyebrow">Privacy Policy</p>
      <h1>Privacy Policy</h1>
      <p className="updated">Last updated: June 25, 2026</p>

      <h2>Introduction</h2>
      <p>
        This Privacy Policy explains how Photo Magic Report collects, uses, and
        handles information when you use the app and related services. Photo
        Magic Report is designed to help users create marine inspection reports,
        manage report-related information, and export reports as PDFs.
      </p>

      <h2>Data We Collect</h2>
      <p>Depending on how you use the app, we may collect and process:</p>
      <ul>
        <li>Account data, such as your sign-in details and account identifiers.</li>
        <li>Profile data, including your name, profile details, and profile image.</li>
        <li>Device and session data used to manage access, sessions, and security.</li>
        <li>Inspection and report data entered or created in the app.</li>
        <li>
          Vessel, client, company, and contact details that you choose to enter.
        </li>
        <li>Photos and images attached to reports.</li>
        <li>Generated PDFs and report contents.</li>
        <li>Subscription entitlement and status data.</li>
      </ul>

      <h2>How We Use Data</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Create, maintain, and manage user accounts.</li>
        <li>Support report creation, editing, storage, and PDF export.</li>
        <li>Provide profile features within the app.</li>
        <li>Manage device sessions and help protect account access.</li>
        <li>Confirm subscription access and premium feature availability.</li>
        <li>Respond to support requests and meet compliance obligations.</li>
      </ul>

      <h2>Third-Party Service Providers</h2>
      <p>
        Photo Magic Report uses third-party providers to operate core app
        functionality. Supabase is used for authentication, database services,
        and storage. RevenueCat is used for subscription entitlement management.
        Apple App Store and Google Play handle payment processing for purchases
        and subscriptions made through their platforms.
      </p>

      <h2>Payment Information</h2>
      <p>
        Photo Magic Report does not directly collect or store card numbers,
        payment card details, or payment account credentials. Payments and
        subscriptions are processed by Apple App Store or Google Play according
        to their own terms, privacy policies, and payment procedures.
      </p>

      <h2>User-Entered Third-Party Data</h2>
      <p>
        You are responsible for ensuring that you have the necessary authority,
        permission, or consent to enter client, vessel, company, and contact
        personal data into Photo Magic Report. You should not enter information
        that you are not permitted to use for inspection, reporting, or related
        professional purposes.
      </p>

      <h2>Photos and Reports</h2>
      <p>
        Inspection photos and images that you upload may be used in reports,
        displayed within the app, and embedded into exported PDFs. Report
        contents may include information entered by you, attached images, and
        generated PDF output based on that information.
      </p>

      <h2>Profile Images</h2>
      <p>
        If you upload a profile image, the image or its URL may be public or
        accessible to anyone with the URL if it is stored in a public storage
        location. Avoid uploading a profile image if you do not want it to be
        accessible in that way.
      </p>

      <h2>Account Deletion and Retention</h2>
      <p>
        You can delete your account from the Profile area of the app. Account
        deletion removes account, profile, and app data where technically
        possible. Some information may remain temporarily or as required in
        backups, logs, legal records, provider records, billing records, or
        similar operational records.
      </p>
      <p>
        Deleting your Photo Magic Report account does not automatically cancel
        any Apple App Store or Google Play subscription. You must manage or
        cancel subscriptions through the platform where the subscription was
        purchased.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable safeguards intended to protect information handled by
        Photo Magic Report. However, no app, network, storage system, or online
        service is perfectly secure, and we cannot guarantee absolute security.
      </p>

      <h2>Children</h2>
      <p>
        Photo Magic Report is not intended for children or minors. The app
        should be used only by users who are legally permitted to use it for
        inspection, reporting, or related professional purposes.
      </p>

      <h2>International Processing</h2>
      <p>
        Your information may be processed or stored in countries other than the
        country where you live. Data protection laws may differ between
        jurisdictions. By using Photo Magic Report, you understand that
        information may be handled by service providers in different locations.
      </p>

      <h2>User Rights and Contact</h2>
      <p>
        You may contact us about privacy or data requests at{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Depending on
        your location and applicable law, you may have rights to request access,
        correction, deletion, or other handling of your personal data.
      </p>

      <h2>Changes to this Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. When we make
        changes, we will update the "Last updated" date above. Continued use of
        Photo Magic Report after changes are posted means the updated policy
        applies to your use of the app.
      </p>
    </article>
  );
}

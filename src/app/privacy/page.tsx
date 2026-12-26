import { enquiryEmail, enquiryLink } from "@/lib/contact";
import { pageMetadata } from "@/lib/search";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy Policy | Ayan AI Studio",
  `How Ayan AI Studio handles website enquiries and usage information. Contact ${enquiryEmail} with privacy questions.`,
);

export default function PrivacyPage() {
  return (
    <main className="studio-page">
      <article style={{ maxWidth: "48rem", margin: "auto", padding: "9rem 6% 5rem", lineHeight: 1.75 }}>
        <h1 className="section-title">Privacy Policy</h1>
        <p>When you contact Ayan AI Studio, we use the details you share to understand your project, respond to your enquiry and follow up with you.</p>
        <h2 style={{ marginTop: "2rem" }}>Contact forms and email</h2>
        <p>Depending on the form, we receive your name, email address, phone number, service selection and project details. Our website sends these details through Resend to our business inbox. We use your email address to reply. Please leave passwords, payment details and other sensitive information out of your message.</p>
        <h2 style={{ marginTop: "2rem" }}>Website usage</h2>
        <p>We use Vercel Web Analytics and Speed Insights to see which pages people visit and how quickly those pages load. Vercel also hosts this website.</p>
        <h2 style={{ marginTop: "2rem" }}>Privacy questions and requests</h2>
        <p>To ask about your information or request a correction or deletion, email{" "}
          <a href={enquiryLink} style={{ color: "var(--growrev-cyan)", overflowWrap: "anywhere" }}>{enquiryEmail}</a>.
          Include the address you used and the approximate date of your enquiry so we can find it.</p>
      </article>
    </main>
  );
}

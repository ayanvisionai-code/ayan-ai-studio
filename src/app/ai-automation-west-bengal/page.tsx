import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

import { origin as home } from "@/lib/search";
import { enquiryEmail } from "@/lib/contact";
const url = home + "/ai-automation-west-bengal";
const portrait = "/1781421868452-q78na3.png";
const title = "AI Automation Agency in West Bengal | Ayan AI Studio";
const description = "Explore AI automation and local SEO for Beldanga and Barhampore businesses. Meet Ayan Das and see restaurant booking, fashion video and sales chat demos.";
const images = [{ url: home + portrait, alt: "Ayan Das, founder of Ayan AI Studio" }];
const linkedIn = "https://www.linkedin.com/in/ayan-das-39773734b/";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, locale: "en_IN", siteName: "Ayan AI Studio", images },
  twitter: { card: "summary", title, description, images },
};

const studio = { "@id": home + "/#studio" };
const founder = { "@id": home + "/perspective#ayan-das" };
const areaServed = ["West Bengal", "Beldanga", "Barhampore"];
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", url, name: title, description, inLanguage: "en-IN", publisher: studio,
      about: [studio, founder], breadcrumb: { "@id": url + "#breadcrumbs" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumbs", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: home + "/" },
      { "@type": "ListItem", position: 2, name: "West Bengal", item: url },
    ] },
    { "@type": "Organization", ...studio, name: "Ayan AI Studio", url: home + "/", founder, areaServed, email: enquiryEmail },
    { "@type": "Person", ...founder, name: "Ayan Das", jobTitle: "Founder and systems builder",
      worksFor: studio, url: home + "/perspective", image: home + portrait, sameAs: [linkedIn] },
    ...["AI automation", "Local SEO"].map(serviceType => ({
      "@type": "Service", serviceType, provider: studio, areaServed, url,
    })),
  ],
};

const examples = [
  {
    label: "Beldanga · Restaurant",
    question: "“Can we get a table for two at eight?”",
    copy: "A guest can’t find the vegetarian menu online. While the owner is serving dinner, the assistant shares dishes, hours and parking details in chat, then collects the booking request. If the guest later reports a problem, it acknowledges the concern and sends the owner a summary for follow-up.",
    link: "See the restaurant conversation", id: "restaurant",
  },
  {
    label: "Barhampore · Fashion",
    question: "“Can we show this dress before the weekend?”",
    copy: "A boutique owner sends a product photo through Telegram or WhatsApp. They review the model image before the workflow creates a 24-second video. A second approval releases the video with captions and titles to Instagram, Facebook and YouTube.",
    link: "Watch the fashion videos", id: "fashion",
  },
  {
    label: "West Bengal · Furniture",
    question: "“Will this sofa fit in my living room?”",
    copy: "A shopper has a photo and a rough measurement. A chat assistant asks about space and budget, helps narrow the options and gives the sales team the details they need to confirm fit and delivery.",
    link: "Explore the furniture chat", id: "chat-assistants",
  },
];

export default function WestBengalPage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={styles.wrap}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">West Bengal</span></nav>
        <header className={styles.hero}>
          <div>
            <small>Ayan AI Studio · Local services</small>
            <h1>AI automation agency in <span>West Bengal</span></h1>
            <p>We help businesses in Beldanga and Barhampore get found on Google, answer enquiries and turn conversations into bookings. Start with the question your customers ask most often.</p>
            <div className={styles.actions}>
              <Link href="/start?service=automation">Discuss a workflow ↗</Link>
              <a href="#examples">See examples ↓</a>
            </div>
          </div>
          <Link href="/perspective" className={styles.profile}>
            <Image src={portrait} alt="Ayan Das, founder of Ayan AI Studio" fill sizes="(max-width: 760px) 90vw, 380px" loading="eager" fetchPriority="high" />
            <div><small>Founder &amp; systems builder</small><strong>Ayan Das ↗</strong></div>
          </Link>
        </header>
        <section id="examples">
          <small>Studio demos · Illustrative scenarios</small>
          <h2>Three questions that could lead to a sale</h2>
          <div className={styles.cards}>
            {examples.map(item => (
              <article key={item.id}>
                <small>{item.label}</small>
                <h3>{item.question}</h3>
                <p>{item.copy}</p>
                <Link href={"/transformations#" + item.id}>{item.link} ↗</Link>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.split}>
          <div>
            <small>Search to enquiry</small>
            <h2>Local SEO with Ayan Das</h2>
            <p>Ayan founded Ayan AI Studio to connect websites, customer conversations and business operations. Here’s how that approach works for a local shop.</p>
            <Link href={linkedIn}>Meet Ayan on LinkedIn ↗</Link>
          </div>
          <ol>
            <li><h3>Start with a real search</h3><p>Imagine a customer searching for a bridal gown in Barhampore. Check whether the shop’s Google profile and website agree on hours, location and how to book a fitting.</p></li>
            <li><h3>Make the next decision easy</h3><p>Show available styles, size information and fitting options on the <Link href="/transformations#websites">website</Link>. Give shoppers a direct way to ask about a specific gown.</p></li>
            <li><h3>Count fittings booked</h3><p>Compare search clicks with enquiries and confirmed appointments over the same period. If visitors ask about sizes and then disappear, check how quickly they get a useful answer.</p></li>
          </ol>
        </section>
        <section>
          <small>Choosing a partner</small>
          <h2>Questions to ask before you hire</h2>
          <details><summary>How do I choose the best AI automation agency for my business?</summary>
            <p>Ask for a demo using one of your own customer questions. Then change a detail, like the date of a booking. Check whether the assistant updates the request, flags uncertainty and hands the conversation to someone who can help.</p></details>
          <details><summary>What should I ask an SEO specialist in Beldanga or Barhampore?</summary>
            <p>Ask them to show which page a local customer would find, what information is missing and how they would track calls or bookings. For a Beldanga restaurant, try finding tonight’s menu and requesting a table from a phone.</p></details>
          <details><summary>Where can I see Ayan Das’s work in West Bengal?</summary>
            <p>Read <Link href="/perspective">Ayan’s founder profile</Link> and explore the <Link href="/transformations">studio portfolio</Link>. The demos show how each workflow operates. The local scenarios above illustrate how businesses could use them.</p></details>
          <div className={styles.actions}><Link href="/start?service=local-seo">Discuss local SEO ↗</Link><Link href="/solutions">All studio services →</Link></div>
        </section>
      </div>
    </main>
  );
}

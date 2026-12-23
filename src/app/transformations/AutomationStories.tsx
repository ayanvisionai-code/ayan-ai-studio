import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import EvidenceGallery, { type Capture } from "./EvidenceGallery";
import RestaurantJourney from "./RestaurantJourney";
import styles from "./AutomationStories.module.css";

const base = "/studio/automation/";
const conversations: Capture[] = [
  [1,381,606,"Hours and menu","The assistant shares opening hours, seating options and dishes, including vegetarian choices."],
  [2,376,639,"Daily specials","The guest asks about specials. The assistant describes the salmon and a vegetarian burger offer."],
  [4,375,594,"Table for two","The guest asks for a table. The assistant collects the date, time and party size, then confirms two seats for 8 pm."],
  [3,375,595,"Guest preferences","The guest shares a preference for Italian food and suggests a change to the lighting."],
  [5,374,689,"After the visit","The assistant asks about food, service, atmosphere and value, one question at a time."],
  [6,375,661,"Closing the loop","The guest gives a recommendation score. The assistant acknowledges the lighting suggestion."],
];
const restaurant: Capture[] = [
  [28,1812,777,"Restaurant overview","The workflow separates incoming messages into different types of guest requests."],
  [29,1580,565,"Incoming messages","The workflow checks the conversation and prepares the request."],
  [30,1620,777,"Response paths","Separate paths handle different questions, updates and replies."],
];
const fashion: Capture[] = [
  [31,1100,692,"Workflow overview","The workflow connects photo intake, owner review, video creation and publishing."],
  [32,1590,766,"Photo intake","The workflow receives the garment photo and prepares the model preview."],
  [33,1555,767,"Review and creation","The owner’s response determines whether the workflow moves on to video."],
  [34,1720,771,"Publishing paths","Separate paths prepare approved content for social channels."],
  [35,1200,656,"Video and delivery","The scene generation and publishing paths in one view."],
];

function Workflow({ captures }: { captures: Capture[] }) {
  return (
    <details className={styles.workflow}>
      <summary>See the automation behind the demo · {captures.length} screenshots <ChevronDown aria-hidden /></summary>
      <EvidenceGallery captures={captures} prefix={base + "view-"} />
    </details>
  );
}

function Comparison({before, after, impact, measure}: Record<"before" | "after" | "impact" | "measure", string>) {
  return (
    <>
      <div className={styles.compare}>
        <div><small>Before</small><p>{before}</p></div>
        <ArrowRight aria-hidden />
        <div><small>With automation</small><p>{after}</p></div>
      </div>
      <div className={styles.impact}>
        <div><h3>How this can help sales</h3><p>{impact}</p><p><b>What to track</b> · {measure}</p></div>
        <Link href="/start?service=automation" className="btn-growrev-primary">Plan my automation →</Link>
      </div>
    </>
  );
}

export default function AutomationStories() {
  return (
    <>
      <section className={styles.story} id="restaurant" aria-labelledby="restaurant-title">
        <small>AI automation · Ember &amp; Oak restaurant demo</small>
        <h2 id="restaurant-title">A table for two. <span>A reason to return.</span></h2>
        <p>Two friends are picking a restaurant. One wants to check the menu. The other is ready to book. Follow their story alongside six Telegram demo screenshots. The assistant can also connect to Instagram and WhatsApp.</p>
        <RestaurantJourney captures={conversations} />
        <div className={styles.recovery}>
          <div><small>Example instant reply</small>
            <h3>“Thanks for telling us. I’m sorry the room felt too dark. I’ll flag this for the owner now.”</h3>
            <p>The assistant asks about the food, service and atmosphere. The guest suggests warmer, brighter lighting.</p>
          </div>
          <div><small>Example report to the owner</small>
            <h3>Dining room lighting</h3>
            <p><b>Guest feedback</b> · Enjoyed the pasta and friendly staff. Found the room too dim.</p>
            <p><b>Next step</b> · Check the lights before dinner service, then tell the guest what changed.</p>
          </div>
        </div>
        <Workflow captures={restaurant} />
        <Comparison
          before="A busy owner has to choose between serving diners and checking messages. A booking can go elsewhere, and a complaint can reach a review site before it reaches the owner."
          after="Guests can check the menu and book while they’re deciding. The owner gets the facts behind a complaint and can spend time fixing it instead of searching through messages."
          impact="A quick answer can fill an open table. A personal follow-up can rebuild trust, protect the restaurant’s reputation and give a guest a reason to come back."
          measure="Compare reply times, bookings from chat, revenue from seated guests, time to resolve complaints, review ratings and repeat visits." />
      </section>
      <section className={styles.story} id="fashion" aria-labelledby="fashion-title">
        <small>AI Automation · Fashion demo</small>
        <h2 id="fashion-title">One dress photo. <span>A video ready for review.</span></h2>
        <p>A boutique gets a new dress on Friday. Shoppers are already planning weekend outfits, but the next shoot is on Monday. The owner sends one photo on Telegram or WhatsApp and reviews a creator-style video in the same chat. Compare the two original photos with their finished videos.</p>
        <div className={styles.clips}>
          {([
            ["gown","Royal blue gown","jpeg",24,"A full-length view, a close look at the lace and belt, then a walk in the garden."],
            ["dress","Tiered blue dress","webp",16,"A close look at the fabric, an outdoor walk and a seated view of the layered skirt."],
          ] as const).map(([file,title,ext,seconds,description]) => (
            <figure key={file}>
              <div className={styles.input}>
                <Image src={base+file+"."+ext} width={88} height={88} alt={title+" product photo"} unoptimized />
                <div><small>Original photo</small><h3>{title}</h3></div>
              </div>
              <video controls playsInline preload="none" poster={base+file+"-poster.jpg"} width="720" height="1280" aria-label={title+" AI video"}>
                <source src={base+file+".mp4"} type="video/mp4" />
                <track kind="captions" srcLang="en" label="English" src={base+file+".vtt"} />
              </video>
              <figcaption><b>AI video · {seconds} seconds</b>{description}</figcaption>
            </figure>
          ))}
        </div>
        <h3>Two decisions stay with the owner</h3>
        <ol className={styles.steps}>
          <li><b>Send the garment photo</b>The image starts the workflow. A preview of a model wearing the garment comes back in chat.</li>
          <li><b>Approve the model image</b>Check the colour, fit and details against the product. Request a change or give the go-ahead for video.</li>
          <li><b>Review the scenes</b>The workflow creates a multi-scene video, typically around 24 seconds, and sends the finished cut back to the same chat.</li>
          <li><b>Approve the post</b>Keep the video as a draft or approve it for release. Only then does the workflow publish to connected Facebook, Instagram and YouTube accounts with captions and titles.</li>
        </ol>
        <Workflow captures={fashion} />
        <Comparison
          before="The owner spends Friday arranging a shoot, finding an editor and planning three uploads. By Monday, weekend shoppers may have bought elsewhere."
          after="One photo starts the work. The owner checks the model image and final video in chat, then approves distribution across channels."
          impact="Posting sooner gives shoppers more time to see the item while it’s in stock. Showing the cut and movement can help them decide whether to visit the product page."
          measure="Compare time and cost per post. Use a separate link for each channel to count product visits, orders and sales." />
      </section>
    </>
  );
}

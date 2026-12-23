import type { Service } from "./services";

export const paths = {
  websites: {
    label: "Lakhey Lachen Homestay · Website project",
    title: "Can guests check a room and ask about dates?",
    source: "/transformations/website#blueice",
    link: "See the homestay website",
    rows: [
      ["Find a stay", "A guest asks where the house is.", "They see Munsong and nearby places on the site."],
      ["See the rooms", "The host sends photos by phone.", "The guest opens Stays and compares photos."],
      ["Plan the trip", "They ask what they can do nearby.", "They look at walks, views and local trips."],
      ["Ask about dates", "They look for the host’s number.", "They tap WhatsApp and send dates and group size."],
      ["Check space", "The host asks for any details they still need.", "The host checks the dates and replies with options."],
    ],
    measure: "Count visits to the stays page, messages with dates and stays the host confirms. A tap alone is only a sign of interest.",
  },
  automation: {
    label: "Sales enquiries · Studio demo",
    title: "Who picks up each new request?",
    source: "/transformations/automations#sales",
    link: "See the routing demo",
    rows: [
      ["New message", "A buyer asks for a quote in a shared inbox.", "Chat asks what the buyer needs."],
      ["Get details", "A teammate writes back for timing and budget.", "Chat asks when they want to start and what they can spend."],
      ["Save the request", "Someone copies the answers into a list.", "The answers go into the team’s customer records."],
      ["Pick a person", "The team reads the thread and chooses who calls.", "Rules flag a match for sales. A person checks unclear requests."],
      ["Reply", "The caller reads the thread again.", "The caller gets a short note and replies to the buyer."],
    ],
    measure: "Compare staff minutes per request, time to a personal reply and calls booked. Count automatic replies separately.",
  },
  "local-seo": {
    label: "Local SEO · Check your own listing",
    title: "Can a nearby customer call the right shop?",
    source: "/solutions#local-seo",
    link: "Explore local SEO",
    rows: [
      ["Search", "A driver searches for tyre repair nearby.", "The shop lists tyre repair among its services."],
      ["Check location", "They compare the address with the shop’s site.", "The map pin and site show the same entrance."],
      ["Check hours", "They call to ask if the shop opens on Sunday.", "The listing shows Sunday and holiday hours."],
      ["Call", "They look up the number on another page.", "They tap Call and ask if their tyre is in stock."],
      ["Book", "Staff ask how the driver found them.", "Staff record the source and confirm a fitting time."],
    ],
    measure: "Compare calls from your listing with jobs booked from those calls. Use equal weeks and note any holidays.",
  },
  "chat-assistants": {
    label: "AI chat · Test with a recent message",
    title: "What happens when someone asks after hours?",
    source: "/solutions#chat-assistants",
    link: "Explore AI chat assistants",
    rows: [
      ["Question", "A guest asks about a large table at night.", "Chat shares the restaurant’s group booking rules."],
      ["Details", "Staff ask for the date the next morning.", "Chat asks for a date, time and party size."],
      ["Special request", "The guest asks for a quiet room.", "Chat flags the room request for the manager."],
      ["Follow up", "The manager reads the full exchange.", "With permission, chat sends a contact number and the request."],
      ["Confirm", "Staff check the diary and call back.", "Staff check the diary and offer a time the guest can confirm."],
    ],
    measure: "Count evening questions, answers that match your rules, requests passed to staff and bookings confirmed by a person.",
  },
} satisfies Record<Service["id"], { label: string; title: string; source: string; link: string; rows: [string,string,string][]; measure: string }>;

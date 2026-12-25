export const services = [
  {
    id: "automation", name: "AI Automation", icon: "ai-automation", accent: "#b595ff",
    problem: "Give my team more time",
    outcome: "Spend more time with customers.",
    cause: "Each new request takes a few minutes to copy. Those minutes add up.",
    fix: "Your form saves the details and alerts the right person. Your team can reply right away.",
    checks: [
      "Time five recent enquiries from arrival to assignment.",
      "Check for duplicate records and leads without an owner.",
      "Test what happens when a message is incomplete or a tool is offline.",
    ],
    measure: "Count minutes per task and time to first reply.",
    goals: ["Reduce data entry", "Route leads faster", "Simplify client onboarding"],
    question: "Which task repeats, how often does it happen and what tools does your team use?",
    inputs: ["Tasks per day", "Minutes now", "Minutes after", "Hourly cost"],
    defaults: [24, 8, 3, 25],
  },
  {
    id: "websites", name: "High-Converting Web Development", icon: "web-dev", accent: "#66c6ff",
    problem: "Get more sales from my site",
    outcome: "Turn more visits into sales.",
    cause: "A visitor checks several pages to see your work and find your contact form.",
    fix: "Show the offer, a real example and one clear button together. Visitors can ask for a quote right on their phone.",
    checks: [
      "Open the page on a phone. Can you identify the offer and the next step before scrolling?",
      "Check how fast each page opens and where people leave.",
      "Submit the form yourself. Check that confirmation appears and the enquiry reaches the right person.",
    ],
    measure: "Track page speed, quote requests and sales on phones.",
    goals: ["Get more qualified enquiries", "Reduce form drop-off", "Improve mobile performance"],
    question: "What do you sell, who visits your site and where do people tend to leave? Share your URL if you have one.",
    inputs: ["Monthly visits", "Visitors who ask (%)", "Target rate (%)", "Requests to sales (%)", "Average sale"],
    defaults: [2000, 1, 2, 20, 500],
  },
  {
    id: "local-seo", name: "Local SEO", icon: "local-seo", accent: "#51e5ac",
    problem: "Bring in more local calls",
    outcome: "Help nearby customers call you.",
    cause: "People check your hours on one page and look for your number on another.",
    fix: "We match your website to your map listing and answer questions about hours, services and locations. Clear answers support answer engine optimization (AEO). Consistent facts give generative search tools reliable details to cite (GEO).",
    checks: [
      "Search for your service from an area you serve. Check the profile shown on Maps.",
      "Compare your listing, website and directories for inconsistent hours or phone numbers.",
      "Call from the listing and track whether that call becomes a booked job.",
    ],
    measure: "Count calls and bookings from each area you serve.",
    goals: ["Get more local calls", "Improve map visibility", "Reach a new service area"],
    question: "Which services and locations matter most? Include your listing or website and a rough monthly call count.",
    inputs: ["Local calls per month", "Target calls", "Booking rate (%)", "Average job value"],
    defaults: [30, 40, 30, 250],
  },
  {
    id: "chat-assistants", name: "AI Chat Assistants", icon: "ai-assistants", accent: "#ff86cc",
    problem: "Answer questions day and night",
    outcome: "Collect booking requests after hours.",
    cause: "A shopper asks a question at night. Your team picks it up in the morning.",
    fix: "Your chat assistant uses answers you approve. It shares the details with your team when a customer needs a person.",
    checks: [
      "Group last week’s chats by topic. Which questions come up most?",
      "Ask about prices. Then try a question that needs a person.",
      "Check that your team sees the full chat when they reply.",
    ],
    measure: "Track reply time, chats that reach your team and sales.",
    goals: ["Answer after hours", "Qualify incoming leads", "Reduce repetitive support questions"],
    question: "What questions do visitors ask most often, and when should a person take over?",
    inputs: ["Unanswered chats/month", "Share you can answer (%)", "Sales rate (%)", "Average sale"],
    defaults: [60, 50, 10, 200],
  },
] as const;

export type Service = typeof services[number];
export const serviceUrl = (service: Service) => `/solutions#${service.id}`;

export function getService(id: Service["id"]) {
  return services.find(service => service.id === id)!;
}

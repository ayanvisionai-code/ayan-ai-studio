import type { Service } from "./services";

export const guides = {
  automation: {
    title: "Who replies to a new lead?",
    test: "Open your last five quote requests. Check when each came in, who took it and when the buyer got a personal reply.",
    choices: [
      ["We copy the same details twice", "Connect the form to one customer list. Match by email and ask a person to check possible duplicates."],
      ["Requests wait for someone to pick them up", "Give each request an owner and a reply time. Send a reminder if it stays open and send unusual cases to a manager."],
    ],
    track: "Time the next five requests. Compare minutes spent copying and the wait for a personal reply.",
  },
  websites: {
    title: "Why do visits end before a quote?",
    test: "Give someone your phone. Ask them to find a service, see an example and request a quote. Watch where they pause.",
    choices: [
      ["Visitors ask what we offer", "Name the customer and the job at the top of the page. Put a matching project and a quote button beside it."],
      ["Visitors start the form and leave", "Ask for just the job and a way to reply. Test the form on a phone and show when the customer can expect an answer."],
    ],
    track: "Compare form starts, completed requests and paying customers over two equal periods. Check mobile visitors separately.",
  },
  "local-seo": {
    title: "Can nearby customers reach you?",
    test: "Search for your service and town. Compare the hours on your website and listing with an AI answer and check its sources. Fix any outdated details you control. This is one practical test for generative engine optimization (GEO).",
    choices: [
      ["People have trouble finding us", "Check your business category, service area and map pin. Show the same locations on your website and listing."],
      ["People find us but call the wrong number", "Update the phone number across the listing and website. Call it from another phone and check who answers."],
    ],
    track: "Ask callers how they found you. Compare listing calls, calls for your service area and booked jobs each week.",
  },
  "chat-assistants": {
    title: "Which questions can chat answer?",
    test: "Read last week’s evening messages. Mark questions with one reliable answer, then mark the ones that need a person.",
    choices: [
      ["We answer the same questions every day", "Start with five approved answers, such as opening times or delivery areas. Try each question in different words and check every reply."],
      ["Buyers need a person after hours", "Let chat ask for the request and a preferred time. With permission, send the team a summary. Staff confirm prices and dates."],
    ],
    track: "Review the next week’s replies for accuracy. Count requests that reach staff and how many turn into bookings.",
  },
} as const satisfies Record<Service["id"], { title:string; test:string; choices: readonly (readonly [string,string])[]; track:string }>;

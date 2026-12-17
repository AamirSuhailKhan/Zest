import type { PatternVariant } from "./landing-patterns";

export interface JourneyStage {
  id: number;
  stepNumber: string;
  label: string;
  headline: string;
  summary: string;
  engineEvent: string;
  engineOutput: string;
  badge: string;
  unread: boolean;
  assignee: string;
  tags: readonly string[];
  pipelineStage: "New enquiry" | "Qualified" | "Visit scheduled";
  pipelineValueInr: number;
  followUpStatus: string;
  followUpReady: boolean;
  inboxMessages: readonly {
    id: string;
    sender: "customer" | "agent" | "note";
    text: string;
    time: string;
  }[];
  suggestedReply: string;
}

export const HERO_CUSTOMER = {
  name: "Rohan Kulkarni",
  company: "Crestline Homes (Example)",
  phone: "+91 98XXX XX214",
  city: "Bengaluru",
  interest: "Saturday 11 AM walkthrough",
} as const;

export const JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    id: 0,
    stepNumber: "01",
    label: "Incoming message",
    headline: "New customer message arrives in your inbox",
    summary:
      "Rohan Kulkarni sends a WhatsApp message asking about a Saturday walkthrough. Your whole team can see it right away.",
    engineEvent: "New customer message received",
    engineOutput: "Reply window open (24h)",
    badge: "1 New Message",
    unread: true,
    assignee: "Needs an owner",
    tags: ["Site Visit"],
    pipelineStage: "New enquiry",
    pipelineValueInr: 48000,
    followUpStatus: "Waiting for team response",
    followUpReady: false,
    inboxMessages: [
      {
        id: "j1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM open for a walkthrough at Crestline Block B?",
        time: "10:14 AM",
      },
    ],
    suggestedReply:
      "Hi Rohan! Yes, Saturday 11 AM is available. Would you like me to reserve that slot for you?",
  },
  {
    id: 1,
    stepNumber: "02",
    label: "Assigned to team",
    headline: "Routed to the right person with a private note",
    summary:
      "Ananya Sharma takes ownership, adds a private team note the customer never sees, and sends a clear reply.",
    engineEvent: "Assigned to Ananya Sharma",
    engineOutput: "Team reply sent",
    badge: "Assigned · Ananya",
    unread: false,
    assignee: "Ananya Sharma",
    tags: ["Site Visit", "Bengaluru"],
    pipelineStage: "New enquiry",
    pipelineValueInr: 48000,
    followUpStatus: "23h left in reply window",
    followUpReady: false,
    inboxMessages: [
      {
        id: "j1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM open for a walkthrough at Crestline Block B?",
        time: "10:14 AM",
      },
      {
        id: "j2",
        sender: "note",
        text: "Team note: Ananya handles weekend visits in East Bengaluru.",
        time: "10:15 AM",
      },
      {
        id: "j3",
        sender: "agent",
        text: "Hi Rohan! Yes, Saturday 11 AM is open. Should I reserve that slot for you?",
        time: "10:16 AM",
      },
    ],
    suggestedReply:
      "Great! I have marked Saturday 11 AM under your name and can share the gate pin now.",
  },
  {
    id: 2,
    stepNumber: "03",
    label: "Customer details",
    headline: "Customer information stays saved beside the chat",
    summary:
      "Phone details, location tags, and conversation history stay together so anyone on the team knows the full story.",
    engineEvent: "Customer details updated",
    engineOutput: "Profile organized",
    badge: "Profile Synced",
    unread: false,
    assignee: "Ananya Sharma",
    tags: ["Site Visit", "Bengaluru", "Priority"],
    pipelineStage: "Qualified",
    pipelineValueInr: 48000,
    followUpStatus: "Customer confirmed visit slot",
    followUpReady: false,
    inboxMessages: [
      {
        id: "j1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM open for a walkthrough at Crestline Block B?",
        time: "10:14 AM",
      },
      {
        id: "j3",
        sender: "agent",
        text: "Hi Rohan! Yes, Saturday 11 AM is open. Should I reserve that slot for you?",
        time: "10:16 AM",
      },
      {
        id: "j4",
        sender: "customer",
        text: "Yes please confirm 11 AM and send the parking entrance directions.",
        time: "10:17 AM",
      },
    ],
    suggestedReply:
      "Confirmed for Saturday 11 AM, Rohan. Sending the Crestline Block B East Gate map now.",
  },
  {
    id: 3,
    stepNumber: "04",
    label: "Sales pipeline",
    headline: "Opportunity moves forward cleanly on your board",
    summary:
      "Rohan's request updates to a Qualified deal with a clear stage total—no separate spreadsheet needed.",
    engineEvent: "Automatic action completed",
    engineOutput: "Deal moved to Qualified",
    badge: "Qualified Deal",
    unread: false,
    assignee: "Ananya Sharma",
    tags: ["Site Visit", "Bengaluru", "Priority"],
    pipelineStage: "Qualified",
    pipelineValueInr: 120000,
    followUpStatus: "Deal stage updated",
    followUpReady: false,
    inboxMessages: [
      {
        id: "j3",
        sender: "agent",
        text: "Hi Rohan! Yes, Saturday 11 AM is open. Should I reserve that slot for you?",
        time: "10:16 AM",
      },
      {
        id: "j4",
        sender: "customer",
        text: "Yes please confirm 11 AM and send the parking entrance directions.",
        time: "10:17 AM",
      },
    ],
    suggestedReply:
      "Confirmed for Saturday 11 AM, Rohan. Sending the Crestline Block B East Gate map now.",
  },
  {
    id: 4,
    stepNumber: "05",
    label: "Follow-up ready",
    headline: "Follow-up reminder queued with customer permission",
    summary:
      "Zest checks if the message can be sent and schedules a clear Saturday morning reminder for Ananya to send or review.",
    engineEvent: "Checked reply window & permission",
    engineOutput: "Follow-up ready",
    badge: "Follow-up Ready",
    unread: false,
    assignee: "Ananya Sharma",
    tags: ["Site Visit", "Bengaluru", "Priority"],
    pipelineStage: "Visit scheduled",
    pipelineValueInr: 120000,
    followUpStatus: "Follow-up prepared · Permission verified",
    followUpReady: true,
    inboxMessages: [
      {
        id: "j5",
        sender: "agent",
        text: "All confirmed for Saturday at 11 AM, Rohan. Here is the parking location and brochure.",
        time: "10:18 AM",
      },
    ],
    suggestedReply:
      "Reminder draft: Looking forward to seeing you at 11 AM today! Call if you need directions.",
  },
] as const;

export const STORY_CHAPTERS = [
  {
    id: "connect",
    stepNumber: "01",
    eyebrow: "Shared inbox",
    headline: "All your messages. One place.",
    copy: "Stop sharing one unlocked phone across your office. Every customer enquiry lands in a team inbox with clear ownership and private notes.",
  },
  {
    id: "organize",
    stepNumber: "02",
    eyebrow: "Customer management",
    headline: "Know every customer.",
    copy: "See contact details, conversation history, tags, and customer preferences right beside every chat so anyone can help without repeating questions.",
  },
  {
    id: "convert",
    stepNumber: "03",
    eyebrow: "Sales pipeline",
    headline: "Never lose track of a deal.",
    copy: "Organize enquiries across clear deal stages—from new questions to scheduled visits and closed orders—with zero messy spreadsheets.",
  },
  {
    id: "automate",
    stepNumber: "04",
    eyebrow: "Automation",
    headline: "Less manual work. More time for customers.",
    copy: "Assign new chats automatically, choose what happens next based on reply windows, and keep follow-ups compliant with customer consent.",
  },
] as const;

export interface IndustryShowcase {
  slug: string;
  label: string;
  headline: string;
  description: string;
  customerName: string;
  customerContext: string;
  customerTag: string;
  sampleQuestion: string;
  sampleReply: string;
  outcomeLabel: string;
  ctaLabel: string;
  pattern: PatternVariant;
  visualType: "property" | "admissions" | "agency" | "orders" | "appointments";
  visualRows: readonly { title: string; meta: string; status: string }[];
  steps: readonly { title: string; note: string }[];
}

export const INDUSTRY_SHOWCASES: readonly IndustryShowcase[] = [
  {
    slug: "real-estate",
    label: "Real estate",
    headline: "Turn property enquiries into confirmed site visits.",
    description:
      "Send incoming buyer questions to the right local advisor immediately, attach project preferences, and keep weekend walkthroughs on schedule.",
    customerName: "Rohan Kulkarni",
    customerContext: "3BHK Whitefield · Weekend visit",
    customerTag: "Site Visit",
    sampleQuestion: "Is the 3BHK sample flat open for a viewing this Saturday at 11 AM?",
    sampleReply: "Confirmed for Saturday 11 AM with Ananya. Sending gate location now.",
    outcomeLabel: "Example outcome: Weekend walkthrough scheduled & buyer assigned",
    ctaLabel: "See real estate workflow",
    pattern: "industry-real-estate",
    visualType: "property",
    visualRows: [
      { title: "Saturday 11:00 AM · Crestline 3BHK", meta: "Advisor: Ananya S.", status: "Visit confirmed" },
      { title: "Budget tag · ₹1.2Cr – ₹1.4Cr", meta: "East Gate preference", status: "Saved to profile" },
    ],
    steps: [
      { title: "Buyer enquires", note: "Message opens in Shared Inbox" },
      { title: "Advisor assigned", note: "Area specialist picks up chat" },
      { title: "Preference saved", note: "Budget and flat size tagged" },
      { title: "Visit scheduled", note: "Move to Site Visit + reminder" },
    ],
  },
  {
    slug: "coaching",
    label: "Coaching institutes",
    headline: "Reply fast while parents compare admissions.",
    description:
      "Keep fee questions, batch timings, student details, and counselling calls organized in one place during peak admission weeks.",
    customerName: "Meera Nair",
    customerContext: "Parent · Evening foundation batch",
    customerTag: "Admissions",
    sampleQuestion: "Could you share evening batch timings and next counselling dates?",
    sampleReply: "Our evening batch starts Monday at 6 PM. Can we book a 15-min call today?",
    outcomeLabel: "Example outcome: Parent booked for counselling call & demo class",
    ctaLabel: "See coaching institute setup",
    pattern: "industry-coaching",
    visualType: "admissions",
    visualRows: [
      { title: "Foundation Batch · Class 11–12", meta: "Counsellor: Vikram R.", status: "Demo scheduled" },
      { title: "Timing preference · Evening 6 PM", meta: "Fee brochure shared", status: "Follow-up set" },
    ],
    steps: [
      { title: "Fee question", note: "Parent asks for batch timings" },
      { title: "Counsellor takes over", note: "Routed cleanly to admissions desk" },
      { title: "Demo booked", note: "Student grade saved to profile" },
      { title: "Seat reminder", note: "Follow-up queued cleanly" },
    ],
  },
  {
    slug: "agencies",
    label: "Marketing agencies",
    headline: "Keep new client briefs and active accounts clear.",
    description:
      "Give account managers and new-business leads a clean view of incoming client enquiries, project scopes, and proposal stages.",
    customerName: "Vikram Menon",
    customerContext: "D2C Skincare · Q2 Retainer brief",
    customerTag: "Retainer Lead",
    sampleQuestion: "We are launching three new products next month—can we discuss monthly campaigns?",
    sampleReply: "Happy to review! We tagged your launch scope and shared Friday slots.",
    outcomeLabel: "Example outcome: Scope organized & proposal stage updated",
    ctaLabel: "See agency workflow",
    pattern: "industry-agencies",
    visualType: "agency",
    visualRows: [
      { title: "Q2 Launch Retainer · Discovery", meta: "Lead: Kabir V.", status: "Proposal stage" },
      { title: "Scope · Search + WhatsApp updates", meta: "Private brief notes saved", status: "Team aligned" },
    ],
    steps: [
      { title: "Client brief arrives", note: "Separate from support chats" },
      { title: "Account lead added", note: "Discovery call owner chosen" },
      { title: "Scope tagged", note: "Goals and timeline saved" },
      { title: "Proposal tracked", note: "Visible progress on deal board" },
    ],
  },
  {
    slug: "ecommerce",
    label: "E-commerce",
    headline: "Answer order questions before buyers drop off.",
    description:
      "Confirm stock, bulk pricing, and delivery cutoffs directly in chat, and keep customers updated using approved WhatsApp order notices.",
    customerName: "Neha Kapoor",
    customerContext: "Corporate order · 40 gift boxes",
    customerTag: "Bulk Order",
    sampleQuestion: "Can you deliver 40 corporate gift boxes to Pune before Tuesday morning?",
    sampleReply: "Yes, dispatch leaves tomorrow morning. Confirming bulk invoice details here.",
    outcomeLabel: "Example outcome: Bulk order quoted & dispatch update queued",
    ctaLabel: "See online store setup",
    pattern: "industry-ecommerce",
    visualType: "orders",
    visualRows: [
      { title: "40x Gift Box Quote · Pune", meta: "Dispatch cutoff verified", status: "Order confirmed" },
      { title: "Dispatch Notice Template", meta: "Approved utility message", status: "Ready after ship" },
    ],
    steps: [
      { title: "Order question", note: "Buyer checks city delivery cutoff" },
      { title: "Team confirms stock", note: "Fast human answer inside 24h window" },
      { title: "Quote approved", note: "Order logged on sales board" },
      { title: "Shipping update", note: "Approved delivery alert sent" },
    ],
  },
  {
    slug: "local-businesses",
    label: "Local businesses",
    headline: "Keep daily appointments calm and on time.",
    description:
      "Help clinics, salons, and repair studios confirm bookings, handle reschedules, and send helpful day-before reminders from any screen.",
    customerName: "Priya Deshmukh",
    customerContext: "Indiranagar Clinic · Regular visit",
    customerTag: "Appointment",
    sampleQuestion: "Hi, can I move my check-up slot tomorrow from 4 PM to 5:30 PM?",
    sampleReply: "No problem, Priya! Updated your slot to 5:30 PM tomorrow.",
    outcomeLabel: "Example outcome: Appointment rescheduled & next-day reminder ready",
    ctaLabel: "See local business setup",
    pattern: "industry-local-businesses",
    visualType: "appointments",
    visualRows: [
      { title: "Dental Check-up · Tomorrow 5:30 PM", meta: "Desk: Asha K.", status: "Slot updated" },
      { title: "Previous preference saved", meta: "Evening slots preferred", status: "Profile synced" },
    ],
    steps: [
      { title: "Booking request", note: "Customer writes directly on WhatsApp" },
      { title: "Desk confirms time", note: "Updated cleanly in Shared Inbox" },
      { title: "Preference saved", note: "Customer history ready next visit" },
      { title: "Helpful reminder", note: "Gentle check-in queued if opted in" },
    ],
  },
] as const;

export const VERIFIED_FAQS = [
  {
    id: "waba-account",
    question: "Do I need a WhatsApp Business account before I start exploring?",
    answer:
      "Yes, live customer messaging requires connecting an official WhatsApp Business account through Meta. Before connecting your number, you can explore the interactive demo, organize contacts, and test workflows freely.",
  },
  {
    id: "meta-pricing",
    question: "How does WhatsApp message billing work, and are Meta charges included?",
    answer:
      "Your Zest subscription covers your team workspace software. Effective July 1, 2025, Meta charges businesses directly per delivered template message (Marketing, Utility, or Authentication) based on the customer's country. Replies inside an active 24-hour customer service window and eligible Click-to-WhatsApp Ad entry windows follow Meta's rules. Zest adds zero markup on WhatsApp messaging fees.",
  },
  {
    id: "optin-window",
    question: "How do customer permission and the 24-hour reply window work?",
    answer:
      "You should only message customers who have clearly given permission (opt-in) to hear from your business. Whenever a customer messages you, a 24-hour reply window opens where you can chat freely. Once 24 hours pass, Zest switches you to approved WhatsApp message templates so your account stays protected.",
  },
  {
    id: "existing-number",
    question: "Can I use my existing business phone number?",
    answer:
      "Yes. You can connect a fresh business number in Meta or move an existing WhatsApp Business number onto the official Cloud API by following our step-by-step setup guide.",
  },
  {
    id: "optional-ai",
    question: "Do I have to pay for AI or use AI replies?",
    answer:
      "No. Shared inbox, customer profiles, sales pipelines, campaigns, and automatic follow-ups all work completely without AI. If you want optional reply suggestions, you can connect your own AI account (like OpenAI or Anthropic) inside Settings.",
  },
  {
    id: "team-collab",
    question: "Can my whole team reply from the same WhatsApp number?",
    answer:
      "Yes. Invite salespeople, support staff, and managers with clear permission levels (Owner, Admin, Agent, Viewer), assign chats to specific teammates, and leave private internal notes customers never see.",
  },
  {
    id: "data-cancellation",
    question: "How is my customer data protected, and can I cancel anytime?",
    answer:
      "Your customer list, chats, and credentials stay encrypted inside your dedicated workspace database. Early-access validation does not charge live cards yet; when paid plans go live, you can export your contacts via CSV and cancel before renewal anytime.",
  },
] as const;

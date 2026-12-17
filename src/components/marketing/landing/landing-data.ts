export interface HeroStep {
  id: number;
  label: string;
  headline: string;
  summary: string;
  badge: string;
  inboxMessages: {
    id: string;
    sender: "customer" | "agent" | "note";
    text: string;
    time: string;
  }[];
  unread: boolean;
  assignee: string;
  tags: string[];
  pipelineStage: "New Enquiry" | "Qualified" | "Visit Scheduled";
  pipelineValueInr: number;
  followUpStatus: string;
}

export const HERO_CUSTOMER = {
  name: "Rohan Kulkarni",
  company: "Crestline Homes (Sample)",
  phone: "+91 98XXX XX214",
  city: "Bengaluru",
  interest: "Saturday 11 AM project walkthrough",
} as const;

export const HERO_SEQUENCE: readonly HeroStep[] = [
  {
    id: 0,
    label: "Incoming message",
    headline: "1. Enquiry arrives",
    summary: "Rohan Kulkarni messages your WhatsApp business number about a Saturday walkthrough.",
    badge: "Unread in Shared Inbox",
    inboxMessages: [
      {
        id: "h1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM available for a site walkthrough at Crestline Block B?",
        time: "10:14 AM",
      },
    ],
    unread: true,
    assignee: "Unassigned",
    tags: ["Site Visit"],
    pipelineStage: "New Enquiry",
    pipelineValueInr: 48000,
    followUpStatus: "Waiting for team response",
  },
  {
    id: 1,
    label: "Assigned to team",
    headline: "2. Teammate replies",
    summary: "Assigned to Ananya Sharma with a private team note inside the same conversation.",
    badge: "Assigned · Ananya Sharma",
    inboxMessages: [
      {
        id: "h1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM available for a site walkthrough at Crestline Block B?",
        time: "10:14 AM",
      },
      {
        id: "h2",
        sender: "note",
        text: "Private note: Ananya handling South Bengaluru visits this weekend.",
        time: "10:15 AM",
      },
      {
        id: "h3",
        sender: "agent",
        text: "Hi Rohan! Yes, Saturday 11 AM is open. Would you like us to reserve your slot?",
        time: "10:16 AM",
      },
    ],
    unread: false,
    assignee: "Ananya Sharma",
    tags: ["Site Visit"],
    pipelineStage: "New Enquiry",
    pipelineValueInr: 48000,
    followUpStatus: "23h left in reply window",
  },
  {
    id: 2,
    label: "Profile updated",
    headline: "3. Profile organized",
    summary: "Tags, location context, and ownership attach automatically to Rohan's profile.",
    badge: "Profile Synced",
    inboxMessages: [
      {
        id: "h1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM available for a site walkthrough at Crestline Block B?",
        time: "10:14 AM",
      },
      {
        id: "h3",
        sender: "agent",
        text: "Hi Rohan! Yes, Saturday 11 AM is open. Would you like us to reserve your slot?",
        time: "10:16 AM",
      },
      {
        id: "h4",
        sender: "customer",
        text: "Yes please, confirm 11 AM and share the parking location.",
        time: "10:17 AM",
      },
    ],
    unread: false,
    assignee: "Ananya Sharma",
    tags: ["Site Visit", "Bengaluru", "Priority"],
    pipelineStage: "New Enquiry",
    pipelineValueInr: 48000,
    followUpStatus: "Customer confirmed slot",
  },
  {
    id: 3,
    label: "Deal tracked",
    headline: "4. Pipeline updated",
    summary: "Opportunity advances to Qualified with clear ownership and fictional estimate value.",
    badge: "Stage · Qualified",
    inboxMessages: [
      {
        id: "h1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM available for a site walkthrough at Crestline Block B?",
        time: "10:14 AM",
      },
      {
        id: "h3",
        sender: "agent",
        text: "Hi Rohan! Yes, Saturday 11 AM is open. Would you like us to reserve your slot?",
        time: "10:16 AM",
      },
      {
        id: "h4",
        sender: "customer",
        text: "Yes please, confirm 11 AM and share the parking location.",
        time: "10:17 AM",
      },
    ],
    unread: false,
    assignee: "Ananya Sharma",
    tags: ["Site Visit", "Bengaluru", "Priority"],
    pipelineStage: "Qualified",
    pipelineValueInr: 120000,
    followUpStatus: "Opportunity value tracked",
  },
  {
    id: 4,
    label: "Follow-up ready",
    headline: "5. Follow-up prepared",
    summary: "Consent and service window verified; visit confirmation reminder queues for team review.",
    badge: "Follow-up Ready",
    inboxMessages: [
      {
        id: "h3",
        sender: "agent",
        text: "Confirmed for Saturday 11 AM, Rohan. Sending directions and brochure now.",
        time: "10:18 AM",
      },
    ],
    unread: false,
    assignee: "Ananya Sharma",
    tags: ["Site Visit", "Bengaluru", "Priority"],
    pipelineStage: "Visit Scheduled",
    pipelineValueInr: 120000,
    followUpStatus: "Reminder ready · Opt-in verified",
  },
] as const;

export const STORY_CHAPTERS = [
  {
    id: "connect",
    stepNumber: "01",
    eyebrow: "Shared inbox",
    headline: "Every message. One team.",
    copy: "No more passing a single business phone between desks. Every incoming WhatsApp enquiry opens in one team inbox with clear ownership and private notes.",
  },
  {
    id: "organize",
    stepNumber: "02",
    eyebrow: "Customer context",
    headline: "Customer relationships, not just contact lists.",
    copy: "Keep phone numbers, tags, previous chats, and customer interests side by side so whoever replies already knows what was discussed yesterday.",
  },
  {
    id: "convert",
    stepNumber: "03",
    eyebrow: "Sales pipeline",
    headline: "Know where every opportunity stands.",
    copy: "Group enquiries into clear stages—from first conversation to scheduled visit and closed deal—without losing track in spreadsheets.",
  },
  {
    id: "automate",
    stepNumber: "04",
    eyebrow: "Workflow & follow-up",
    headline: "Put repetitive work on autopilot.",
    copy: "Check reply-window timing, route leads to the right salesperson, and queue approved updates only when permission rules allow.",
  },
] as const;

export interface IndustryShowcase {
  slug: string;
  label: string;
  headline: string;
  description: string;
  sampleQuestion: string;
  steps: readonly { title: string; note: string }[];
}

export const INDUSTRY_SHOWCASES: readonly IndustryShowcase[] = [
  {
    slug: "real-estate",
    label: "Real estate",
    headline: "Turn portal enquiries into confirmed site visits.",
    description:
      "Route property buyers to area specialists within minutes, attach project preferences to their profile, and confirm weekend walkthroughs without dropped leads.",
    sampleQuestion: "Is the 3BHK sample flat in Whitefield open for a Saturday viewing?",
    steps: [
      { title: "Enquiry received", note: "Buyer asks about 3BHK availability" },
      { title: "Lead qualified", note: "Budget & locality tagged by agent" },
      { title: "Site visit booked", note: "Saturday 11 AM slot locked on board" },
      { title: "Location follow-up", note: "Approved template reminder queued" },
    ],
  },
  {
    slug: "coaching",
    label: "Coaching institutes",
    headline: "Respond fast during peak admission weeks.",
    description:
      "Give academic counsellors one view of batch questions, student details, counselling schedules, and seat confirmation follow-ups.",
    sampleQuestion: "Could you share fee details and evening timings for the foundation batch?",
    steps: [
      { title: "Course enquiry", note: "Parent requests evening batch dates" },
      { title: "Counsellor assigned", note: "Routed to academic advisor" },
      { title: "Counselling session", note: "Call & demo class scheduled" },
      { title: "Admission follow-up", note: "Fee deadline notice prepared" },
    ],
  },
  {
    slug: "agencies",
    label: "Marketing agencies",
    headline: "Keep client briefs and proposals moving together.",
    description:
      "Separate new business enquiries from active account threads, tag service scopes, and hand qualified briefs smoothly to account leads.",
    sampleQuestion: "We are launching a new product line next month—can we review retainers?",
    steps: [
      { title: "Brief received", note: "Prospect asks about monthly retainers" },
      { title: "Scope tagged", note: "Discovery notes stored on contact" },
      { title: "Proposal review", note: "Tracked in pipeline with target value" },
      { title: "Kickoff check-in", note: "Onboarding step assigned cleanly" },
    ],
  },
  {
    slug: "ecommerce",
    label: "E-commerce",
    headline: "Resolve product questions before carts abandon.",
    description:
      "Answer sizing, delivery timeline, and bulk quote enquiries quickly in chat, while sending order updates using approved WhatsApp utility templates.",
    sampleQuestion: "Do you deliver 30 corporate gift boxes to Pune before Tuesday?",
    steps: [
      { title: "Product question", note: "Buyer checks delivery cutoff & bulk stock" },
      { title: "Support response", note: "Team confirms courier SLA inside chat" },
      { title: "Order confirmed", note: "Quote logged under Active Orders" },
      { title: "Dispatch update", note: "Utility template sent with tracking link" },
    ],
  },
  {
    slug: "local-businesses",
    label: "Local businesses",
    headline: "Fill daily appointments without front-desk chaos.",
    description:
      "Clinics, salons, and studios manage slot bookings, reschedule requests, and next-day reminders from any desktop or phone browser.",
    sampleQuestion: "Can I book a dental consultation tomorrow around 5 PM?",
    steps: [
      { title: "Slot request", note: "Patient checks evening availability" },
      { title: "Booking confirmed", note: "Desk confirms 5:15 PM slot in chat" },
      { title: "Preference saved", note: "Visit history stored on profile" },
      { title: "Day-before reminder", note: "Simple confirmation sent safely" },
    ],
  },
] as const;

export const VERIFIED_FAQS = [
  {
    id: "waba-account",
    question: "Do I need a WhatsApp Business account before starting?",
    answer:
      "Yes, live messaging requires connecting an official Meta WhatsApp Business Account via the Cloud API. However, you can explore Zest's workspace, pipeline, and workflows here with zero setup first.",
  },
  {
    id: "meta-pricing",
    question: "How does Meta charge for messages, and are they included in Zest?",
    answer:
      "Zest's software subscription does not include Meta message fees. Effective July 1, 2025, Meta charges businesses per delivered template message (Marketing, Utility, or Authentication) based on the recipient's country, while replies inside an active 24-hour customer service window and Click-to-WhatsApp Ad 72-hour free entry points follow Meta's service messaging rules. Zest adds zero markup—you pay Meta directly.",
  },
  {
    id: "optin-window",
    question: "How do customer opt-in consent and the 24-hour window work?",
    answer:
      "Under WhatsApp Business policy, businesses must obtain clear opt-in consent before messaging customers proactively. Once a customer messages you, a 24-hour service window opens for free-form replies. After 24 hours without a customer reply, Zest switches the composer to pre-approved WhatsApp templates so your number stays compliant.",
  },
  {
    id: "existing-number",
    question: "Can I connect an existing business phone number?",
    answer:
      "Yes. You can connect a dedicated number inside Meta for Developers or migrate an existing business number to the WhatsApp Business Cloud API by following Meta's deregistration and onboarding verification steps.",
  },
  {
    id: "optional-ai",
    question: "Do I need a paid AI subscription or API key to use Zest?",
    answer:
      "No. Shared inbox, contacts, sales pipelines, campaigns, visual flows, and rule automations all run without AI. If you want optional suggested reply drafts, you connect your own OpenAI, Anthropic, or compatible provider key in settings.",
  },
  {
    id: "team-collab",
    question: "Can multiple salespeople and support agents share one inbox?",
    answer:
      "Yes. Invite team members with role permissions (Owner, Admin, Agent, Viewer), assign specific conversations, leave internal notes customers never see, and keep customer history updated in real time.",
  },
  {
    id: "data-cancellation",
    question: "How do setup, customer data control, and cancellation work?",
    answer:
      "Zest runs on an open MIT core backed by your own Supabase PostgreSQL database and encrypted credential storage. During early access, live subscription billing is disabled; when commercial billing launches, you can export contacts via CSV and cancel before renewal without lock-in.",
  },
] as const;

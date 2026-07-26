/**
 * Single source of truth for business facts, navigation and copy.
 * Everything here is taken from the material Revival publishes itself —
 * nothing is invented.
 */

export const business = {
  name: "Revival Contracting & Remodeling",
  shortName: "Revival",
  tagline: "It Starts with a Vision",
  phone: "352-720-3787",
  phoneHref: "tel:+13527203787",
  address: {
    street: "2842 County Road 523",
    unit: "Unit B06",
    city: "Wildwood",
    state: "FL",
    zip: "34785",
  },
  serviceArea: "Wildwood and The Villages, Florida",
  since: 1986,
  social: {
    facebook:
      "https://facebook.com/Revival-Contracting-Remodeling-2408792489344651",
    instagram: "https://instagram.com/revival0815",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    title: "Kitchens",
    body: "Custom-designed kitchens down to the cabinet run, the counter material and the light over the island. We handle demolition, rough-in, install and finish.",
  },
  {
    title: "Bathrooms",
    body: "Full bathroom renovations — walk-in and frameless glass showers, vanities, tile, fixtures and the plumbing behind all of it.",
  },
  {
    title: "Lanai Enclosures",
    body: "Enclosing a lanai turns a screened porch into a room you can use year round. It is the most-used square footage we add to a Florida home.",
  },
  {
    title: "Summer Kitchens",
    body: "Outdoor cooking spaces built for the Florida climate — weather-rated cabinetry, counters and appliances that live outside without complaint.",
  },
  {
    title: "Additions",
    body: "Architecturally inspired additions that read as part of the original house rather than something bolted on afterward.",
  },
  {
    title: "Flooring, Cabinets & Roofing",
    body: "The rest of the house too: replacing flooring, refacing or replacing cabinets, and roof replacement when the time comes.",
  },
] as const;

/**
 * A real sequence — this is the order the work actually happens in, which is
 * the only reason it carries numbers.
 */
export const process = [
  {
    title: "First conversation",
    body: "You call or write. We talk through what you have in mind, what the house will allow, and roughly what it costs.",
  },
  {
    title: "Free estimate",
    body: "We walk the space, take measurements and put a written estimate in your hands. No obligation, and no charge for it.",
  },
  {
    title: "Design and selections",
    body: "Cabinets, counters, tile, fixtures, paint. We sit down with you and work through every choice rather than handing you a catalog.",
  },
  {
    title: "Scheduled build",
    body: "Trades are booked through professional scheduling software, so you know which crew is arriving and on what day — not just \"sometime next week.\"",
  },
  {
    title: "Live project portal",
    body: "You get access to an online portal showing the current state of your project, updated as the work happens.",
  },
  {
    title: "Final walkthrough",
    body: "We walk the finished job together and settle anything outstanding before we call it done.",
  },
] as const;

export const reviews = [
  {
    name: "Jeff Geuder",
    project: "Bathroom renovation",
    tags: [
      "Professionalism",
      "Punctuality",
      "Quality",
      "Responsiveness",
      "Value",
    ],
    body: "We used RCR for our bathroom renovations. They were recommended by some friends. They sat down with us and helped us chose all of what we needed. The work and products were high quality. Every subcontractor was courteous and professional. We were always made aware of dates and times they were coming. Dan was very attentive and checked the work after each worker. He and Jeanette helped with ideas and paint colors and other things I hadn't considered. We will definitely be calling them again for our next renovation project.",
  },
] as const;

/** The letter of recommendation Revival publishes on its home page. */
export const recommendation = {
  name: "Rev. David H. Hornsby, Ret.",
  relationship: "Known Dan Ekberg and his family for over 30 years",
  paragraphs: [
    "I have known Dan Ekberg and his entire family for over 30 years. During that time, we have participated together in countless business dealings, financial endeavors, extensive church activities, sporting events and family activities.",
    "Dan has owned and operated his own contracting companies since 1986. He is \"old school\" when it comes to his trade; he insists on quality of workmanship and doing things right the first time. It is not coincidental that he is well known throughout the Central Florida construction industry for his superior industry knowledge, as well as for the professionalism and absolute integrity he brings to the job-site.",
    "Above all else, Dan is a \"Class A\" human being. I can unequivocally say that Dan is the epitome of integrity, consideration, honesty and professionalism. Having read his Employee's Handbook, I was fascinated to read that he operated on 4 business principles, the 4th being, \"In the end, no matter the cost, always do the right thing by the customer\". For over 30 years, that is how Dan functions in his personal and business life. Over the course of my lifetime, there are perhaps only 3 people I've ever known, for which I could write this type of letter of recommendation, and Dan Ekberg is at the top of that list.",
  ],
  pullQuote:
    "In the end, no matter the cost, always do the right thing by the customer.",
} as const;

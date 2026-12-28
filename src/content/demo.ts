// DEMO [PLACEHOLDER: email]
export const demoEmail = "hello@outgrownetworks.com";

// DEMO [PLACEHOLDER: phone, optional]
export const demoPhone = "(212) 555-0148";

// DEMO — no placeholder in docs/03; social URLs added with the demo data update
export const demoSocials = [{ label: "Facebook", href: "https://facebook.com/outgrownetworks" }, { label: "Instagram", href: "https://instagram.com/outgrownetworks" }, { label: "Twitter", href: "https://twitter.com/outgrownetworks" }] as const;

// DEMO [PLACEHOLDER: ~150-char description]
export const demoSeoDescription = "Outgrow Networks helps businesses run paid media, build fast websites and apps, and grow with search and brand systems.";

// DEMO [PLACEHOLDER: 1200x630 image]
export const demoOgImage = "/opengraph-image";

// DEMO [PLACEHOLDER: email]
export const demoContactError = `Something went wrong. Please try again or email ${demoEmail}.`;

// DEMO [PLACEHOLDER: response time]
export const demoResponseTime = "one business day";

// DEMO [PLACEHOLDER: ranges, suggested: Under $5k / $5k–$15k / $15k–$50k / $50k+]
export const demoBudgetRanges = ["Under $5k", "$5k–$15k", "$15k–$50k", "$50k+"] as const;

// DEMO [PLACEHOLDER: founder/company story]
export const demoAboutStory = "Outgrow Networks began with a simple frustration: too many advertising partners reported clicks, impressions, and platform dashboards while business owners still wanted a clearer answer. We built this agency around the opposite standard. We start with the economics of the business, agree on the numbers that matter, and build paid media around qualified leads and sales. The work is practical, direct, and measured in plain language.";

// DEMO [PLACEHOLDER: founder name, photo, short bio]
export const demoTeamCopy = "Jordan Reed is the founder of Outgrow Networks. Jordan has spent more than a decade building and managing paid media programs for high-ticket businesses, with a focus on tracking, creative testing, and decisions tied to qualified demand.";

// DEMO [PLACEHOLDER: confirm reporting cadence]
export const demoReportingNote = "Weekly optimization notes, monthly performance reviews, and quarterly strategy resets.";

// DEMO [PLACEHOLDER: privacy policy text. Use a reviewed template and have a lawyer check it.]
export const demoPrivacyIntro = `Outgrow Networks collects the information you submit through our contact form, such as your name, work email, company, website, and message. We use that information to respond to your inquiry and to provide information about our services. We do not sell or rent personal information. We may use service providers to operate our website and communications, and we keep information only as long as it is needed for business purposes. To request access, correction, or deletion, contact ${demoEmail}.`;

// DEMO +[PLACEHOLDER: XX]%
export const demoStatFigure = "+38%";

// DEMO [PLACEHOLDER: metric, e.g. qualified leads]
export const demoStatLabel = "qualified leads";

// DEMO [PLACEHOLDER: verified client result]
export const demoStatCaption = "Across a 90-day paid media engagement";

// DEMO [PLACEHOLDER: verified client testimonials with permission to publish]
export const demoTestimonials = [
  {
    quote:
      "They rebuilt our campaigns around the services we actually want to sell. The monthly report finally tells us something useful.",
    name: "Dana Whitfield",
    role: "Owner, home services company",
  },
  {
    quote:
      "The new site loads fast, reads clearly, and makes it easy for patients to book. Our front desk noticed the difference in the first week.",
    name: "Priya Raman",
    role: "Practice manager, dental clinic",
  },
  {
    quote:
      "They told us which channel not to spend on. That honesty is why we have kept working with them.",
    name: "Marcus Bell",
    role: "Founder, B2B software company",
  },
  {
    quote:
      "Clear scope, clear price, no surprises. The build landed on the date they gave us.",
    name: "Elena Sokolova",
    role: "Operations lead, professional services firm",
  },
  {
    quote:
      "Our search visibility has grown steadily, and we can see exactly which pages are doing the work.",
    name: "Tom Gallagher",
    role: "General manager, plumbing company",
  },
  {
    quote:
      "They explain design decisions in plain language and always tie them back to what customers need to do.",
    name: "Aisha Bello",
    role: "Brand manager, retail brand",
  },
] as const;

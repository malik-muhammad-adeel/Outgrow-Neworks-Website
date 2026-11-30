export type ColorSwatch = {
  token: string;
  hex: string;
  use: string;
  className: string;
  textClassName: string;
};

export type TypeSpecimen = {
  label: string;
  sample: string;
  className: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = NavItem;

export type HeadingCopy = {
  before: string;
  accent?: string;
  after?: string;
};

export type PlaceholderPageCopy = {
  h1: HeadingCopy;
  intro: string;
  seo: SeoCopy;
};

export type SeoCopy = {
  title: string;
  description: string;
};

export type CardCopy = {
  title: string;
  body: string;
};

export type NumberedCopy = CardCopy & {
  number: string;
};

export type ExpandedStepCopy = NumberedCopy & {
  details: string;
};

export type OfferingCopy = {
  title: string;
  whatItIs: string;
  bestFor: string;
  whatWeManage: string;
};

export type ReportCadenceCopy = CardCopy;

export type ContactFieldCopy = {
  id: string;
  label: string;
  type: "text" | "email" | "url" | "textarea" | "select";
  required?: boolean;
  autoComplete?: string;
  options?: readonly string[];
};

export type HomeCopy = {
  hero: {
    eyebrow: string;
    heading: HeadingCopy;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    stat: {
      figure: string;
      label: string;
      caption: string;
    };
  };
  platforms: {
    label: string;
    names: readonly string[];
  };
  philosophy: {
    eyebrow: string;
    heading: HeadingCopy;
    body: string;
    linkLabel: string;
    linkHref: string;
  };
  services: {
    eyebrow: string;
    heading: HeadingCopy;
    cards: readonly CardCopy[];
    linkLabel: string;
    linkHref: string;
  };
  approach: {
    eyebrow: string;
    heading: HeadingCopy;
    steps: readonly NumberedCopy[];
  };
  audience: {
    eyebrow: string;
    heading: HeadingCopy;
    items: readonly CardCopy[];
  };
  finalCta: {
    heading: HeadingCopy;
    body: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

export type SiteCopy = {
  global: {
    brandName: string;
    skipLink: string;
    navCta: string;
    footerLine: string;
    footerContact: {
      email: string;
      phone: string;
      socials: readonly SocialLink[];
    };
    copyright: (year: number) => string;
    seo: {
      title: string;
      description: string;
      ogImage: string;
      ogTagline: string;
    };
  };
  header: {
    primaryLabel: string;
    menuLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    nav: readonly NavItem[];
  };
  footer: {
    navLabel: string;
    contactLabel: string;
    socialLabel: string;
    privacyLabel: string;
  };
  pages: {
    services: PlaceholderPageCopy & {
      labels: {
        whatItIs: string;
        bestFor: string;
        whatWeManage: string;
      };
      offerings: readonly OfferingCopy[];
    };
    approach: PlaceholderPageCopy & {
      steps: readonly ExpandedStepCopy[];
      reporting: {
        eyebrow: string;
        heading: HeadingCopy;
        note: string;
        cadences: readonly ReportCadenceCopy[];
      };
    };
    about: PlaceholderPageCopy & {
      story: string;
      principles: {
        heading: HeadingCopy;
        items: readonly CardCopy[];
      };
      team: {
        heading: HeadingCopy;
        copy: string;
      };
    };
    contact: PlaceholderPageCopy & {
      fields: readonly ContactFieldCopy[];
      honeypotName: string;
      submitLabel: string;
      sendingLabel: string;
      success: string;
      error: string;
      privacyNote: string;
      privacyLinkLabel: string;
      privacyHref: string;
      validation: {
        required: string;
        email: string;
        tooLong: string;
        rateLimited: string;
      };
    };
    privacy: PlaceholderPageCopy;
  };
  home: HomeCopy;
  foundations: {
    eyebrow: string;
    title: string;
    intro: string;
    signature: HeadingCopy;
    palette: {
      eyebrow: string;
      title: string;
      note: string;
      swatches: readonly ColorSwatch[];
    };
    typography: {
      eyebrow: string;
      title: string;
      note: string;
      specimens: readonly TypeSpecimen[];
    };
    logo: {
      eyebrow: string;
      title: string;
      note: string;
      darkLabel: string;
      creamLabel: string;
      fullLabel: string;
      markLabel: string;
    };
    footer: string;
  };
};

export const siteCopy = {
  global: {
    brandName: "Outgrow Networks",
    skipLink: "Skip to content",
    navCta: "Book a strategy call",
    footerLine:
      "Outgrow Networks is a performance growth partner for businesses that treat advertising as an investment.",
    footerContact: {
      email: "hello@outgrownetworks.com",
      phone: "(212) 555-0148",
      socials: [
        { label: "Facebook", href: "https://facebook.com/outgrownetworks" },
        { label: "Instagram", href: "https://instagram.com/outgrownetworks" },
        { label: "Twitter", href: "https://twitter.com/outgrownetworks" },
      ],
    },
    copyright: (year: number) => `© ${year} Outgrow Networks. All rights reserved.`,
    seo: {
      title: "Outgrow Networks | Performance Growth Partner",
      description:
        "Performance advertising for established U.S. businesses. Paid media on Meta, Google, YouTube, TikTok, and LinkedIn, measured by business outcomes.",
      ogImage: "/opengraph-image",
      ogTagline: "Performance Growth Partner",
    },
  },
  header: {
    primaryLabel: "Primary navigation",
    menuLabel: "Mobile navigation",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    nav: [
      { label: "Services", href: "/services" },
      { label: "Approach", href: "/approach" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  footer: {
    navLabel: "Footer navigation",
    contactLabel: "Contact",
    socialLabel: "Follow",
    privacyLabel: "Privacy",
  },
  pages: {
    services: {
      h1: {
        before: "Paid media, run with ",
        accent: "accountability.",
      },
      intro:
        "Every campaign starts from your business objectives, audience, industry, and budget, not from a template.",
      seo: {
        title: "Services | Outgrow Networks",
        description: "Paid media across the platforms that move your buyers.",
      },
      labels: {
        whatItIs: "What it is",
        bestFor: "Best for",
        whatWeManage: "What we manage",
      },
      offerings: [
        {
          title: "Meta Ads",
          whatItIs:
            "Facebook and Instagram campaigns built around buyers, not just audiences.",
          bestFor: "Businesses with a clear customer profile and a high-value offer.",
          whatWeManage:
            "Audience strategy, creative direction, campaign structure, monitoring, and optimization.",
        },
        {
          title: "Google Search Ads",
          whatItIs:
            "Search campaigns that capture high-intent demand when prospects are looking for what you sell.",
          bestFor: "Businesses with buyers who already search for their problem or solution.",
          whatWeManage:
            "Keyword and intent research, ad copy, landing page alignment, tracking, and ongoing optimization.",
        },
        {
          title: "Google Display Ads",
          whatItIs:
            "Display campaigns that keep your brand visible while prospects consider a decision.",
          bestFor: "Businesses that need to stay present beyond active search moments.",
          whatWeManage:
            "Audience planning, creative coordination, placements, exclusions, and performance reviews.",
        },
        {
          title: "YouTube Ads",
          whatItIs: "Video campaigns that build trust before the first conversation.",
          bestFor: "Businesses with a story worth explaining and a clear next step.",
          whatWeManage:
            "Audience targeting, creative direction, campaign setup, tracking, and optimization.",
        },
        {
          title: "TikTok Ads",
          whatItIs: "Native creative that reaches new audiences on TikTok.",
          bestFor: "Businesses that can show their offer in a direct, platform-native way.",
          whatWeManage:
            "Creative planning, audience setup, campaign management, and budget optimization.",
        },
        {
          title: "LinkedIn Ads",
          whatItIs: "Campaigns that reach decision-makers by role, industry, and company.",
          bestFor: "Businesses selling to a defined professional audience.",
          whatWeManage:
            "Audience definition, message testing, lead form or landing page coordination, and optimization.",
        },
        {
          title: "Paid Media Strategy & Optimization",
          whatItIs: "Planning, monitoring, and optimization tied to business outcomes.",
          bestFor:
            "Teams that want paid media measured against qualified leads and sales, not platform metrics alone.",
          whatWeManage:
            "Channel planning, budget allocation, measurement setup, reporting, and continuous improvement.",
        },
      ],
    },
    approach: {
      h1: {
        before: "A process built around ",
        accent: "your",
        after: " numbers.",
      },
      intro: "A clear process, accountable to your numbers.",
      seo: {
        title: "Approach | Outgrow Networks",
        description: "A clear process, accountable to your numbers.",
      },
      steps: [
        {
          number: "01",
          title: "Understand",
          body: "We learn your business, margins, customers, and goals before we spend a dollar.",
          details:
            "We start by learning how your business makes money, who your buyers are, and what a good customer looks like. We review the numbers available to us and agree on what the campaigns should be measured against before any spend begins.",
        },
        {
          number: "02",
          title: "Strategize",
          body: "A channel, audience, and budget plan built around qualified leads and sales.",
          details:
            "We translate what we learn into a channel, audience, and budget plan. The plan is built around qualified leads and sales, with clear decisions about where we will and will not spend.",
        },
        {
          number: "03",
          title: "Execute",
          body: "Campaigns launch with tracking in place from day one.",
          details:
            "Campaigns launch with tracking in place from day one. Creative, landing pages, and targeting are checked against the plan before we go live.",
        },
        {
          number: "04",
          title: "Optimize",
          body: "We monitor, test, and move budget toward what performs.",
          details:
            "We monitor performance, test what matters, and move budget toward what performs. Reporting stays in plain language and ties platform activity back to your business targets.",
        },
      ],
      reporting: {
        eyebrow: "HOW WE REPORT",
        heading: {
          before: "How we report",
        },
        note: "Weekly optimization notes, monthly performance reviews, and quarterly strategy resets.",
        cadences: [
          {
            title: "Weekly",
            body: "Optimization and budget moves",
          },
          {
            title: "Monthly",
            body: "Results against your business targets in plain language",
          },
          {
            title: "Quarterly",
            body: "Strategy and budget reset",
          },
        ],
      },
    },
    about: {
      h1: {
        before: "A growth partner, not another ",
        accent: "vendor.",
      },
      intro: "A growth partner, not another vendor.",
      seo: {
        title: "About | Outgrow Networks",
        description: "A growth partner, not another vendor.",
      },
      story:
        "Outgrow Networks began with a simple frustration: too many advertising partners reported clicks, impressions, and platform dashboards while business owners still wanted a clearer answer. We built this agency around the opposite standard. We start with the economics of the business, agree on the numbers that matter, and build paid media around qualified leads and sales. The work is practical, direct, and measured in plain language.",
      principles: {
        heading: {
          before: "Principles",
        },
        items: [
          {
            title: "Accountable to outcomes",
            body: "We measure the work against your business goals, not platform vanity metrics.",
          },
          {
            title: "Clear in plain language",
            body: "You get direct explanations of what is working, what is not, and what we will do next.",
          },
          {
            title: "Strategic before tactical",
            body: "We decide why, where, and for whom before we build campaigns.",
          },
          {
            title: "Built for the long term",
            body: "We plan for sustainable growth, not a short burst of activity.",
          },
        ],
      },
      team: {
        heading: {
          before: "Team",
        },
        copy:
          "Jordan Reed is the founder of Outgrow Networks. Jordan has spent more than a decade building and managing paid media programs for high-ticket businesses, with a focus on tracking, creative testing, and decisions tied to qualified demand.",
      },
    },
    contact: {
      h1: {
        before: "Let's talk about your ",
        accent: "growth.",
      },
      intro: "Tell us about your business. We reply within one business day.",
      seo: {
        title: "Contact | Outgrow Networks",
        description: "Tell us about your business and goals.",
      },
      fields: [
        { id: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
        {
          id: "email",
          label: "Work email",
          type: "email",
          required: true,
          autoComplete: "email",
        },
        {
          id: "company",
          label: "Company",
          type: "text",
          required: true,
          autoComplete: "organization",
        },
        { id: "website", label: "Website", type: "url", autoComplete: "url" },
        {
          id: "budget",
          label: "Monthly ad budget",
          type: "select",
          options: ["Under $5k", "$5k–$15k", "$15k–$50k", "$50k+"],
        },
        {
          id: "goal",
          label: "What are you trying to achieve?",
          type: "textarea",
          required: true,
        },
      ],
      honeypotName: "company_website_confirm",
      submitLabel: "Request a strategy call",
      sendingLabel: "Sending…",
      success: "Thanks, we have your message and will be in touch shortly.",
      error: "Something went wrong. Please try again or email hello@outgrownetworks.com.",
      privacyNote: "By submitting, you agree to our Privacy Policy.",
      privacyLinkLabel: "Privacy Policy",
      privacyHref: "/privacy",
      validation: {
        required: "Please complete this field.",
        email: "Please enter a valid work email address.",
        tooLong: "This field is too long.",
        rateLimited: "Too many requests. Please try again shortly.",
      },
    },
    privacy: {
      h1: {
        before: "Privacy Policy",
      },
      intro:
        "Outgrow Networks collects the information you submit through our contact form, such as your name, work email, company, website, and message. We use that information to respond to your inquiry and to provide information about our services. We do not sell or rent personal information. We may use service providers to operate our website and communications, and we keep information only as long as it is needed for business purposes. To request access, correction, or deletion, contact hello@outgrownetworks.com.",
      seo: {
        title: "Privacy | Outgrow Networks",
        description: "Privacy Policy",
      },
    },
  },
  home: {
    hero: {
      eyebrow: "PERFORMANCE GROWTH PARTNER",
      heading: {
        before: "Advertising that turns spend into ",
        accent: "growth.",
      },
      sub:
        "We run paid media for established U.S. businesses that treat advertising as an investment, and expect it to be measured like one.",
      primaryCta: "Book a strategy call",
      secondaryCta: "Explore our approach",
      stat: {
        figure: "+38%",
        label: "qualified leads",
        caption: "Across a 90-day paid media engagement",
      },
    },
    platforms: {
      label: "Platforms we advertise on",
      names: ["Meta", "Google", "YouTube", "TikTok", "LinkedIn"],
    },
    philosophy: {
      eyebrow: "OUR PHILOSOPHY",
      heading: {
        before: "Advertising should serve a clear ",
        accent: "business purpose.",
      },
      body:
        "We are not here to chase impressions, clicks, or engagement for their own sake. We build advertising that contributes to customer acquisition, qualified leads, sales growth, better return on investment, and sustainable long-term growth.",
      linkLabel: "Our approach",
      linkHref: "/approach",
    },
    services: {
      eyebrow: "SERVICES",
      heading: {
        before: "Paid media across the platforms that move your buyers.",
      },
      cards: [
        {
          title: "Meta Ads",
          body: "Facebook and Instagram campaigns built around buyers, not just audiences.",
        },
        {
          title: "Google Search and Display",
          body: "Capture high-intent demand and stay visible while prospects decide.",
        },
        {
          title: "YouTube Ads",
          body: "Video that builds trust before the first conversation.",
        },
        {
          title: "TikTok Ads",
          body: "Native creative that reaches new audiences.",
        },
        {
          title: "LinkedIn Ads",
          body: "Reach decision-makers by role, industry, and company.",
        },
        {
          title: "Paid Media Strategy",
          body: "Planning, monitoring, and optimization tied to business outcomes.",
        },
      ],
      linkLabel: "All services",
      linkHref: "/services",
    },
    approach: {
      eyebrow: "OUR APPROACH",
      heading: {
        before: "A clear process, ",
        accent: "accountable",
        after: " to your numbers.",
      },
      steps: [
        {
          number: "01",
          title: "Understand",
          body: "We learn your business, margins, customers, and goals before we spend a dollar.",
        },
        {
          number: "02",
          title: "Strategize",
          body: "A channel, audience, and budget plan built around qualified leads and sales.",
        },
        {
          number: "03",
          title: "Execute",
          body: "Campaigns launch with tracking in place from day one.",
        },
        {
          number: "04",
          title: "Optimize",
          body: "We monitor, test, and move budget toward what performs.",
        },
      ],
    },
    audience: {
      eyebrow: "WHO WE WORK WITH",
      heading: {
        before: "Built for businesses where one customer is worth a lot.",
      },
      items: [
        {
          title: "Established",
          body: "Companies with a track record and real operations behind the ads.",
        },
        {
          title: "High-ticket",
          body: "Products and services where a single client changes the month.",
        },
        {
          title: "Investment mindset",
          body: "Leaders who see advertising as growth capital, not an expense.",
        },
        {
          title: "Ready to scale",
          body: "Teams that want a partner they can hold to the numbers.",
        },
      ],
    },
    finalCta: {
      heading: {
        before: "Ready to treat advertising as an ",
        accent: "investment?",
      },
      body:
        "Tell us about your business and goals. We will tell you honestly whether paid advertising can deliver.",
      ctaLabel: "Book a strategy call",
      ctaHref: "/contact",
    },
  },
  foundations: {
    eyebrow: "TEMPORARY FOUNDATIONS REVIEW",
    title: "Foundations",
    intro: "Temporary review page for palette, typography, and logo treatments.",
    signature: {
      before: "Advertising that turns spend into ",
      accent: "growth.",
    },
    palette: {
      eyebrow: "COLOR TOKENS",
      title: "Palette",
      note: "Tokens are defined in globals.css and exposed to Tailwind.",
      swatches: [
        {
          token: "ink-950",
          hex: "#07100B",
          use: "Dark page background",
          className: "bg-ink-950",
          textClassName: "text-cream-100",
        },
        {
          token: "green-950",
          hex: "#012815",
          use: "Deepest green, cursor fill, text on cream",
          className: "bg-green-950",
          textClassName: "text-cream-100",
        },
        {
          token: "green-900",
          hex: "#053422",
          use: "Brand/logo green, cards on dark, buttons on cream",
          className: "bg-green-900",
          textClassName: "text-cream-100",
        },
        {
          token: "green-800",
          hex: "#0B4A31",
          use: "Derived: borders, hover on dark surfaces, hero shapes",
          className: "bg-green-800",
          textClassName: "text-cream-100",
        },
        {
          token: "sage-300",
          hex: "#B2D0B2",
          use: "Accent: primary button on dark, italic accent word, highlights",
          className: "bg-sage-300",
          textClassName: "text-green-950",
        },
        {
          token: "sage-200",
          hex: "#CBE0CB",
          use: "Derived: accent hover",
          className: "bg-sage-200",
          textClassName: "text-green-950",
        },
        {
          token: "cream-100",
          hex: "#FCF4E3",
          use: "Light sections, text on dark, logo on dark",
          className: "bg-cream-100",
          textClassName: "text-green-950",
        },
        {
          token: "cream-200",
          hex: "#F1E8D2",
          use: "Derived: alt surface and borders on cream",
          className: "bg-cream-200",
          textClassName: "text-green-950",
        },
      ],
    },
    typography: {
      eyebrow: "TYPE SCALE",
      title: "Typography",
      note: "Instrument Serif for display; Geist for text and UI.",
      specimens: [
        {
          label: "H1 / Instrument Serif",
          sample: "Advertising that turns spend into growth.",
          className: "font-serif text-h1",
        },
        {
          label: "H2 / Instrument Serif",
          sample: "A clear process, accountable to your numbers.",
          className: "font-serif text-h2",
        },
        {
          label: "H3 / Geist 500",
          sample: "Strategic before tactical",
          className: "font-sans text-h3 font-medium",
        },
        {
          label: "Body / Geist 400",
          sample:
            "We build advertising that contributes to customer acquisition, qualified leads, sales growth, better return on investment, and sustainable long-term growth.",
          className: "font-sans text-body",
        },
        {
          label: "Eyebrow / Geist 500",
          sample: "PERFORMANCE GROWTH PARTNER",
          className: "font-sans text-eyebrow font-medium uppercase",
        },
      ],
    },
    logo: {
      eyebrow: "BRAND MARK",
      title: "Logo",
      note: "Mark and wordmark inherit currentColor.",
      darkLabel: "On dark",
      creamLabel: "On cream",
      fullLabel: "Mark + wordmark",
      markLabel: "Mark only",
    },
    footer: "Temporary foundations review page.",
  },
} satisfies SiteCopy;

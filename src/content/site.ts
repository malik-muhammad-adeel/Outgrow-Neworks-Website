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

export type HeadingCopy = {
  before: string;
  accent?: string;
  after?: string;
};

export type PlaceholderPageCopy = {
  h1: HeadingCopy;
  intro: string;
};

export type CardCopy = {
  title: string;
  body: string;
};

export type NumberedCopy = CardCopy & {
  number: string;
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
    };
    copyright: (year: number) => string;
    seo: {
      title: string;
      description: string;
      ogImage: string;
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
    privacyLabel: string;
  };
  pages: {
    services: PlaceholderPageCopy;
    approach: PlaceholderPageCopy;
    about: PlaceholderPageCopy;
    contact: PlaceholderPageCopy;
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
      email: "[PLACEHOLDER: email]",
      phone: "[PLACEHOLDER: phone, optional]",
    },
    copyright: (year: number) => `© ${year} Outgrow Networks. All rights reserved.`,
    seo: {
      title: "Outgrow Networks | Performance Growth Partner",
      description: "[PLACEHOLDER: ~150-char description]",
      ogImage: "[PLACEHOLDER: 1200x630 image]",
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
    },
    approach: {
      h1: {
        before: "A process built around ",
        accent: "your",
        after: " numbers.",
      },
      intro:
        "A clear process, accountable to your numbers. [PLACEHOLDER: confirm reporting cadence]",
    },
    about: {
      h1: {
        before: "A growth partner, not another ",
        accent: "vendor.",
      },
      intro: "[PLACEHOLDER: founder/company story]",
    },
    contact: {
      h1: {
        before: "Let's talk about your ",
        accent: "growth.",
      },
      intro: "Tell us about your business. We reply within [PLACEHOLDER: response time].",
    },
    privacy: {
      h1: {
        before: "Privacy Policy",
      },
      intro:
        "[PLACEHOLDER: privacy policy text. Use a reviewed template and have a lawyer check it.]",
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
        figure: "+[PLACEHOLDER: XX]%",
        label: "[PLACEHOLDER: metric, e.g. qualified leads]",
        caption: "[PLACEHOLDER: verified client result]",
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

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

export type SiteCopy = {
  global: {
    brandName: string;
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
  foundations: {
    skipLink: string;
    eyebrow: string;
    title: string;
    intro: string;
    signature: {
      before: string;
      accent: string;
    };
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
  foundations: {
    skipLink: "Skip to content",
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
    footer: "Temporary foundations review page. Replace with the home page in Phase 1.",
  },
} satisfies SiteCopy;

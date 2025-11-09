const baseURL = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "http://localhost:3000";

// Import and set font for each variant
import { Geist } from "next/font/google";
import { Geist_Mono } from "next/font/google";

const heading = Geist({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const label = Geist({
  variable: "--font-label",
  subsets: ["latin"],
  display: "swap",
});

const code = Geist_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

const fonts = {
  heading: heading,
  body: body,
  label: label,
  code: code,
};

// default customization applied to the HTML in the main layout.tsx
const style = {
  theme: "dark", // dark | light | system
  neutral: "slate", // sand | gray | slate
  brand: "violet", // blue | indigo | violet | magenta | pink | red | orange | yellow | moss | green | emerald | aqua | cyan
  accent: "blue", // blue | indigo | violet | magenta | pink | red | orange | yellow | moss | green | emerald | aqua | cyan
  solid: "contrast", // color | contrast | inverse
  solidStyle: "flat", // flat | plastic
  border: "playful", // rounded | playful | conservative
  surface: "translucent", // filled | translucent
  transition: "all", // all | micro | macro
  scaling: "100", // 90 | 95 | 100 | 105 | 110
};

const dataStyle = {
  variant: "gradient", // flat | gradient | outline
  mode: "categorical", // categorical | divergent | sequential
  height: 24, // default chart height
  axis: {
    stroke: "var(--neutral-alpha-weak)",
  },
  tick: {
    fill: "var(--neutral-on-background-weak)",
    fontSize: 11,
    line: false
  },
};

const effects = {
  mask: {
    cursor: true,
    x: 50,
    y: 0,
    radius: 160,
  },
  gradient: {
    display: true,
    x: 50,
    y: 10,
    width: 120,
    height: 120,
    tilt: 8,
    colorStart: "brand-background-strong",
    colorEnd: "static-transparent",
    opacity: 80,
  },
  dots: {
    display: true,
    size: "2",
    color: "brand-on-background-weak",
    opacity: 30,
  },
  lines: {
    display: false,
    color: "neutral-alpha-weak",
    opacity: 100,
    thickness: 1,
    angle: 45,
    size: "8",
  },
  grid: {
    display: false,
    color: "neutral-alpha-weak",
    opacity: 100,
    width: "2",
    height: "2",
  },
};

// metadata for pages
const meta = {
  home: {
    path: "/",
    title: "Once UI Admin",
    description:
      "Manage every Once UI starter, sync configs, and push content changes from a single authenticated dashboard.",
    image: "/images/og/home.jpg",
    canonical: baseURL,
    robots: "noindex,nofollow",
    alternates: [{ href: baseURL, hrefLang: "en" }],
  },
  dashboard: {
    path: "/dashboard",
    title: "Dashboard – Once UI Admin",
    description: "Authenticated control center for Magic Bio, Magic Docs, Magic Portfolio and more.",
    image: "/images/og/dashboard.jpg",
    canonical: `${baseURL}/dashboard`,
    robots: "noindex,nofollow",
    alternates: [{ href: `${baseURL}/dashboard`, hrefLang: "en" }],
  },
  login: {
    path: "/login",
    title: "Sign in – Once UI Admin",
    description: "Authenticate to access the Once UI management console.",
    image: "/images/og/home.jpg",
    canonical: `${baseURL}/login`,
    robots: "noindex,nofollow",
    alternates: [{ href: `${baseURL}/login`, hrefLang: "en" }],
  },
};

// default schema data
const schema = {
  logo: "",
  type: "Organization",
  name: "Once UI Admin",
  description: meta.home.description,
  email: "ops@once-ui.com",
};

// social links
const social = {
  twitter: "https://www.twitter.com/_onceui",
  linkedin: "https://www.linkedin.com/company/once-ui/",
  discord: "https://discord.com/invite/5EyAQ4eNdS",
  github: "https://github.com/once-ui-system",
};

export { baseURL, fonts, style, meta, schema, social, effects, dataStyle };

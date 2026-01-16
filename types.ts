export interface HeroConfig {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface FeatureConfig {
  icon: string;
  title: string;
  desc: string;
}

export interface ProductConfig {
  id: string;
  name: string;
  segment: string;
  description: string;
  image: string;
  specs: Record<string, string>;
}

export interface FlauntConfig {
  tag: string;
  headline: string;
  content: string;
  pride_statement: string;
  stats: { label: string; value: number; suffix: string }[];
  machineStatus: { title: string; subtitle: string };
}

export interface SiteConfig {
  meta: { title: string };
  core: { brandName: string; logoText: string };
  partner: { name: string; slug: string; partnershipType: string; contact: string };
  theme: { primaryColor: string; secondaryColor: string; fontFamily: string; borderRadius: string };
  navigation: { links: string[]; portalButton: string };
  hero: HeroConfig;
  flaunt: FlauntConfig;
  features: FeatureConfig[];
  products: { title: string; subtitle: string; items: ProductConfig[] };
  footer: {
    ctaTitle: string;
    ctaButton: string;
    contactLabel: string;
    bigText: string;
    copyright: string;
    links: string[];
  };
}

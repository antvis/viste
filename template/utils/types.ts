export interface Link {
  label: string;
  href: string;
}

export interface Image {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Card {
  title: string;
  description: string;
  href?: string;
  image?: Image;
}

export interface Section {
  title: string;
  description: string;
}

export interface Home extends Section {
  release?: Link;
  version?: string;
  slogan?: string;
  headline: string;
  actions: [Link, Link?];
  artwork?: Image;
  artworkCredit?: Link;
  demoModule?: string;
  facts?: { label: string; value: string; href?: string }[];
  features?: { title: string; cards: Card[] };
  ecosystem?: Section & { links: Link[]; guide?: Link };
  quickstart?: Section & { link: Link; install?: string; filename: string; code: string; language?: string };
}

export interface Article extends Section {
  id: string;
  path: string;
  source: string;
  kind: 'doc' | 'example' | 'page';
  group?: string;
  image?: Image;
  demo?: Link;
}

export interface Labels {
  home: string;
  skip: string;
  navigation: string;
  menu: string;
  languages: string;
  source: string;
  onThisPage: string;
  browse: string;
  copy: string;
  copied: string;
  copyPage: string;
  previous: string;
  next: string;
  all: string;
  categories: string;
  backToExamples: string;
}

export interface Locale {
  lang: string;
  prefix: string;
  label: string;
  labels?: Partial<Labels>;
  home: Home;
  navigation: Link[];
  footer?: { title: string; links: Link[] }[];
  gallery?: Section;
  articles: Article[];
}

export interface Site {
  name: string;
  siteUrl?: string;
  repository?: Link;
  versionLink?: Link;
  logo?: Image;
  socialImage?: Image;
  locales: [Locale, ...Locale[]];
}

export type Page = Section & {
  id: string;
  href: string;
  locale: Locale;
} & ({ kind: 'home' } | { kind: 'gallery' } | { kind: 'article'; article: Article });

export interface SiteContext {
  site: Site;
  url?: URL;
  base: string;
  pages: Page[];
}

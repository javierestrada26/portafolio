export type Locale = "es" | "en";

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type FeaturedProject = {
  category: LocalizedText;
  title: string;
  description: LocalizedText;
  technologies: string;
  repositoryUrl: string;
  stars?: number;
};

export type ProjectCategory =
  'web-platform' | 'real-estate-website' | 'academic-desktop-application';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  liveUrl?: string;
  title: string;
  shortDescription: string;
  context: string;
  need: string;
  category: ProjectCategory;
  featured: boolean;
  role: string;
  coverImage: ProjectImage;
  gallery?: readonly ProjectImage[];
  technologies: readonly string[];
  contributions: readonly string[];
}

export interface SupportMission {
  id: string;
  coverImage?: ProjectImage;
  title: string;
  type: string;
  description: string;
  role: string;
  technologies: readonly string[];
  contributions: readonly string[];
}

export type GraphicWorkCategory =
  'Identité visuelle' | 'Identité de marque' | 'Supports de communication';

export interface GraphicWork {
  id: string;
  title: string;
  category: GraphicWorkCategory;
  shortDescription: string;
  thumbnailImage: ProjectImage;
  coverImage: ProjectImage;
  featured: boolean;
}

export const PROJECT_CATEGORY_LABELS: Readonly<Record<ProjectCategory, string>> = {
  'web-platform': 'Plateforme web',
  'real-estate-website': 'Site web immobilier',
  'academic-desktop-application': 'Application desktop académique',
};

export type ProjectCategory =
  'web-platform' | 'real-estate-website' | 'academic-desktop-application';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  hasDetailPage: true;
  liveUrl?: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  featured: boolean;
  role: string;
  coverImage: string;
  coverImageAlt: string;
  gallery: readonly ProjectImage[];
  technologies: readonly string[];
  contributions: readonly string[];
}

export interface SupportMission {
  id: string;
  hasDetailPage: false;
  liveUrl: string;
  coverImage: string;
  coverImageAlt: string;
  title: string;
  type: string;
  description: string;
  role: string;
  technologies: readonly string[];
  contributions: readonly string[];
}

export interface GraphicWork {
  id: string;
  title: string;
  type: string;
  description: string;
  coverImage: string;
  coverImageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export const PROJECT_CATEGORY_LABELS: Readonly<Record<ProjectCategory, string>> = {
  'web-platform': 'Plateforme web',
  'real-estate-website': 'Site web immobilier',
  'academic-desktop-application': 'Application desktop académique',
};

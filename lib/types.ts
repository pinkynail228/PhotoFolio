export interface ProjectMeta {
    title: string;
    slug?: string;
    date: string; // YYYY-MM
    category: string;
    description: string;
    coverImage: string;
    layoutType?: 'masonry' | 'grid' | 'cinematic';
    hidden?: boolean;
    tags?: string[];
    externalImages?: string[]; // For demo/prototyping with Unsplash
}

export interface Project extends ProjectMeta {
    slug: string;
    images: string[]; // List of absolute URLs to images (e.g. /content/projects/slug/image.jpg)
}

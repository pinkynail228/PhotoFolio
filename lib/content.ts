import fs from 'fs';
import path from 'path';
import { Project, ProjectMeta } from './types';

const CONTENT_DIR = path.join(process.cwd(), 'public', 'content', 'projects');

export async function getAllProjects(): Promise<Project[]> {
    try {
        if (!fs.existsSync(CONTENT_DIR)) {
            console.warn(`Content directory not found: ${CONTENT_DIR}`);
            return [];
        }

        const folders = fs.readdirSync(CONTENT_DIR).filter((file) => {
            return fs.statSync(path.join(CONTENT_DIR, file)).isDirectory();
        });

        const projects = folders
            .map((folder) => {
                const projectPath = path.join(CONTENT_DIR, folder);
                const metaPath = path.join(projectPath, 'meta.json');

                if (!fs.existsSync(metaPath)) {
                    return null;
                }

                try {
                    const metaContent = fs.readFileSync(metaPath, 'utf8');
                    const meta = JSON.parse(metaContent) as ProjectMeta;

                    if (meta.hidden) return null;

                    // Resolve images: Use external URLs if provided, otherwise scan folder
                    let images: string[] = [];

                    if (meta.externalImages && meta.externalImages.length > 0) {
                        images = meta.externalImages;
                    } else {
                        // Auto-discover local images
                        const files = fs.readdirSync(projectPath);
                        images = files
                            .filter((file) => {
                                const ext = path.extname(file).toLowerCase();
                                return ['.jpg', '.jpeg', '.png', '.webp', '.avif'].includes(ext) && file !== meta.coverImage;
                            })
                            // Sort images alphabetically
                            .sort((a, b) => a.localeCompare(b))
                            .map((file) => `/content/projects/${folder}/${file}`);
                    }

                    return {
                        ...meta,
                        slug: meta.slug || folder,
                        // Ensure coverImage path is absolute from public IF it's not a URL
                        coverImage: meta.coverImage.startsWith('http')
                            ? meta.coverImage
                            : `/content/projects/${folder}/${meta.coverImage}`,
                        images,
                    } as Project;
                } catch (error) {
                    console.error(`Error parsing project ${folder}:`, error);
                    return null;
                }
            })
            .filter((p): p is Project => p !== null)
            // Sort by date descending
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        return projects;
    } catch (error) {
        console.error('Error scanning projects:', error);
        return [];
    }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
    const allProjects = await getAllProjects();
    return allProjects.find((p) => p.slug === slug) || null;
}

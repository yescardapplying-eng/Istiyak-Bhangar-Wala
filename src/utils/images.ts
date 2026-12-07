import type { ImageMetadata } from 'astro';

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true }
);

export function getGeneratedImage(key: string): ImageMetadata | null {
  const extensions = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
  for (const ext of extensions) {
    const fullPath = `/src/assets/images/${key}.${ext}`;
    if (imageModules[fullPath]) {
      return imageModules[fullPath].default;
    }
  }
  return null;
}

export function listGeneratedImageKeys(): string[] {
  return Object.keys(imageModules).map((p) =>
    p.replace('/src/assets/images/', '').replace(/\.(jpg|jpeg|png|webp|avif)$/i, '')
  );
}

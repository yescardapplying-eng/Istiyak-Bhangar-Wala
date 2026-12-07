import { BLOGS_PART_1, type BlogPost } from './blogsPart1';
import { BLOGS_PART_2 } from './blogsPart2';

export type { BlogPost, BlogSection } from './blogsPart1';

export const ALL_BLOGS: BlogPost[] = [...BLOGS_PART_1, ...BLOGS_PART_2];

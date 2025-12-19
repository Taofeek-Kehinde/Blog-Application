export interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  excerpt: string;
}

export type BlogPosts = BlogPost[];
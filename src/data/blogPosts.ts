import type { BlogPosts } from '../types/types';

export const blogPosts: BlogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    content: "React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small, isolated pieces of code called components. In this post, we'll explore the basics of React components, JSX, and state management.",
    author: "Alex Johnson",
    date: "2024-01-15",
    tags: ["React", "JavaScript", "Frontend"],
    excerpt: "Learn the fundamentals of React and how to build your first component."
  },
  {
    id: 2,
    title: "TypeScript for React Developers",
    content: "TypeScript adds static typing to JavaScript, making your React applications more robust and maintainable. With TypeScript, you can catch errors early, improve code documentation, and enhance developer experience through better IDE support.",
    author: "Maria Chen",
    date: "2024-01-22",
    tags: ["TypeScript", "React", "Development"],
    excerpt: "Discover how TypeScript can improve your React development workflow."
  },
  {
  id: 3,
  title: "Building a Blog Without a Database",
  content: "Sometimes you don't need a full database for your blog. Static blogs are fast, secure, and easy to deploy. In this approach, blog posts are stored as files in your project and rendered using React components.",
  author: "Sam Wilson",
  date: "2024-01-28",
  tags: ["Blog", "Static", "React"], 
  excerpt: "Learn how to create a simple blog application without any backend or database."
},
  {
    id: 4,
    title: "Vite: The Next Generation Frontend Tool",
    content: "Vite is a build tool that aims to provide a faster and leaner development experience for modern web projects. It consists of two major parts: a dev server that provides rich feature enhancements over native ES modules, and a build command that bundles your code with Rollup.",
    author: "Jamie Rivera",
    date: "2024-02-05",
    tags: ["Vite", "Tooling", "Frontend"],
    excerpt: "Explore Vite and how it improves the development experience for React apps."
  }
];
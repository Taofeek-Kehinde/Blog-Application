import { useState } from 'react';
import BlogPost from './BlogPost';
import type { BlogPosts } from '../types/types';

interface BlogListProps {
  posts: BlogPosts;
  onReadMore: (id: number) => void;
}

const BlogList: React.FC<BlogListProps> = ({ posts, onReadMore }) => {
  const [filter, setFilter] = useState<string>('all');
  

  const allTags = Array.from(new Set(posts.flatMap(post => post.tags)));
  
  const filteredPosts = filter === 'all' 
    ? posts 
    : posts.filter(post => post.tags.includes(filter));
  
  return (
    <div className="blog-list">
      <div className="filters-section">
        <h2 className="section-title">Filter by Tags</h2>
        <div className="filters-row">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Posts
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              className={`filter-btn ${filter === tag ? 'active' : ''}`}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
      
      <div className="divider"></div>
      
      <div className="posts-container">
        {filteredPosts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-wrapper">
              <BlogPost post={post} onReadMore={() => onReadMore(post.id)} />
            </div>
            <div className="post-divider"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
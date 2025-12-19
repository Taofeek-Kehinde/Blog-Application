import type { BlogPost as BlogPostType } from '../types/types';

interface BlogPostProps {
  post: BlogPostType;
  isDetail?: boolean;
  onReadMore?: () => void;
}

const BlogPost: React.FC<BlogPostProps> = ({ post, isDetail = false, onReadMore }) => {
  return (
    <article className="blog-post">
      <h2 className="post-title">{post.title}</h2>
      
      <div className="post-meta">
        <div className="meta-line">
          <span className="author">By {post.author}</span>
          <span className="separator">•</span>
          <span className="date">{post.date}</span>
        </div>
        
        <div className="tags-container">
          {post.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
      
      {isDetail ? (
        <div className="post-content">
          <p>{post.content}</p>
        </div>
      ) : (
        <div className="post-preview">
          <p className="excerpt">{post.excerpt}</p>
          <button className="read-more-btn" onClick={onReadMore}>
            Read More →
          </button>
        </div>
      )}
    </article>
  );
};

export default BlogPost;
import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BlogList from './components/BlogList';
import BlogPost from './components/BlogPost';
import { blogPosts } from './data/blogPosts';
import './App.css';

function App() {
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  
  const selectedPost = selectedPostId 
    ? blogPosts.find(post => post.id === selectedPostId) 
    : null;

  const handleReadMore = (id: number) => {
    setSelectedPostId(id);
  };

  const handleBackToList = () => {
    setSelectedPostId(null);
  };
  
  return (
    <div className="app">
      <Header />
      
      <main className="main-content container">
        {selectedPost ? (
          <div className="post-detail">
            <button onClick={handleBackToList} className="back-button">
              ← Back to All Posts
            </button>
            <BlogPost post={selectedPost} isDetail={true} />
          </div>
        ) : (
          <BlogList posts={blogPosts} onReadMore={handleReadMore} />
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
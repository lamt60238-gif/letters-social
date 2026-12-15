import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  console.log("Render App");

  function handleLike(id) {
    setPosts(prev => prev.map(post => {
      if (post.id !== id) return post;
      const nextLiked = !post.liked;
      return {
        ...post,
        liked: nextLiked,
        likes: nextLiked ? post.likes + 1 : post.likes - 1
      };
    }));
  }

  function handleAddComment(postId, text) {
    const newComment = {
      id: Date.now(),
      author: "Bạn",
      time: "Vừa xong",
      text
    };
    setPosts(prev => prev.map(post =>
      post.id === postId
        ? { ...post, comments: [...post.comments, newComment] }
        : post
    ));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = posts.reduce((sum, post) => sum + post.comments.length, 0);

  return (
    <div className="app-shell">
      <Header />
      <main className="page">
        <div className="toolbar">
          <div className="toolbar-stats">
            <span><strong>{posts.length}</strong> bài viết</span>
            <span aria-hidden="true">•</span>
            <span><strong>{totalLikes}</strong> lượt thích</span>
            <span aria-hidden="true">•</span>
            <span><strong>{totalComments}</strong> bình luận</span>
          </div>
          <button
            type="button"
            className="toggle-feed-btn"
            onClick={() => setShowFeed(prev => !prev)}
          >
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        </div>

        {showFeed ? (
          <NewsFeed
            posts={posts}
            onLike={handleLike}
            onAddComment={handleAddComment}
          />
        ) : (
          <div className="empty-feed">
            <p>Bảng tin đang được ẩn. Nhấn <strong>Hiện bảng tin</strong> để xem lại các bài viết.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
export default App;

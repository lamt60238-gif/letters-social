import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  totalPosts,
  onLike,
  onAddComment,
  onToggleSave,
  onShare,
  onDeletePost,
  onResetFilters
}) {
  console.log("Render NewsFeed");
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed">
      <div className="feed-header">
        <h2>Bảng tin ({posts.length}/{totalPosts} bài viết)</h2>
        <span className="feed-subtitle">Cập nhật theo thời gian thực</span>
      </div>

      {posts.length === 0 ? (
        <div className="card empty-feed">
          <p>Không tìm thấy bài viết phù hợp với bộ lọc hiện tại.</p>
          <button type="button" className="toggle-feed-btn" onClick={onResetFilters}>
            Xem tất cả bài viết
          </button>
        </div>
      ) : (
        posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            onLike={onLike}
            onAddComment={onAddComment}
            onToggleSave={onToggleSave}
            onShare={onShare}
            onDeletePost={onDeletePost}
          />
        ))
      )}
    </section>
  );
}
export default NewsFeed;

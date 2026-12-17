import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  totalPosts,
  currentUser,
  onLike,
  onAddComment,
  onToggleSave,
  onShare,
  onDeletePost,
  onViewProfile,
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
            currentUser={currentUser}
            onLike={onLike}
            onAddComment={onAddComment}
            onToggleSave={onToggleSave}
            onShare={onShare}
            onDeletePost={onDeletePost}
            onViewProfile={onViewProfile}
          />
        ))
      )}
    </section>
  );
}
export default NewsFeed;

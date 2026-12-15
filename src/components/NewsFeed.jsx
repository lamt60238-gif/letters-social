import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike, onAddComment }) {
  console.log("Render NewsFeed");
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed">
      <div className="feed-header">
        <h2>Bảng tin ({posts.length} bài viết)</h2>
        <span className="feed-subtitle">Cập nhật mới nhất</span>
      </div>
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          onLike={onLike}
          onAddComment={onAddComment}
        />
      ))}
    </section>
  );
}
export default NewsFeed;

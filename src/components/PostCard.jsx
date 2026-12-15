import { useRef, useState } from "react";

const AVATAR_COLORS = [
  "#2563eb",
  "#7c3aed",
  "#0891b2",
  "#db2777",
  "#059669",
  "#d97706"
];

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function PostCard({ post, onLike, onAddComment }) {
  console.log("Render PostCard:", post.id);
  const [commentText, setCommentText] = useState("");
  const inputRef = useRef(null);

  function handleSubmitComment(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText("");
  }

  return (
    <article className="post-card">
      <div className="post-header">
        <div className="post-author">
          <div
            className="avatar"
            style={{ backgroundColor: getAvatarColor(post.author) }}
            aria-hidden="true"
          >
            {getInitials(post.author)}
          </div>
          <div>
            <div className="author-row">
              <strong>{post.author}</strong>
              {post.handle && <span className="author-handle">{post.handle}</span>}
            </div>
            <div className="post-meta">
              <span>{post.time}</span>
              <span aria-hidden="true">•</span>
              <span>Công khai</span>
            </div>
          </div>
        </div>
        {post.tag && <span className="post-tag">{post.tag}</span>}
      </div>

      <p className="post-content">{post.content}</p>

      <div className="post-stats">
        <span className="likes-summary">
          <span className="like-badge" aria-hidden="true">👍</span>
          {post.likes} lượt thích
        </span>
        <span className="comments-summary">
          {post.comments.length} bình luận
        </span>
      </div>

      <div className="post-actions">
        <button
          type="button"
          className={`action-btn ${post.liked ? "is-liked" : ""}`}
          onClick={() => onLike(post.id)}
          aria-pressed={post.liked}
        >
          <span aria-hidden="true">{post.liked ? "💙" : "👍"}</span>
          <span>{post.liked ? "Đã thích" : "Thích"}</span>
        </button>

        <button
          type="button"
          className="action-btn"
          onClick={() => inputRef.current?.focus()}
        >
          <span aria-hidden="true">💬</span>
          <span>Bình luận</span>
        </button>
      </div>

      <div className="comments-section">
        {post.comments.length > 0 && (
          <ul className="comment-list">
            {post.comments.map(comment => (
              <li key={comment.id} className="comment-item">
                <div
                  className="avatar avatar-sm"
                  style={{ backgroundColor: getAvatarColor(comment.author) }}
                  aria-hidden="true"
                >
                  {getInitials(comment.author)}
                </div>
                <div className="comment-body">
                  <div className="comment-bubble">
                    <span className="comment-author">{comment.author}</span>
                    <p className="comment-text">{comment.text}</p>
                  </div>
                  <span className="comment-time">{comment.time}</span>
                </div>
              </li>
            ))}
          </ul>
        )}

        <form className="comment-form" onSubmit={handleSubmitComment}>
          <div
            className="avatar avatar-sm"
            style={{ backgroundColor: "#2563eb" }}
            aria-hidden="true"
          >
            B
          </div>
          <input
            ref={inputRef}
            type="text"
            className="comment-input"
            placeholder="Viết bình luận..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            aria-label={`Viết bình luận cho bài viết của ${post.author}`}
          />
          <button
            type="submit"
            className="comment-submit"
            disabled={!commentText.trim()}
          >
            Gửi
          </button>
        </form>
      </div>
    </article>
  );
}
export default PostCard;

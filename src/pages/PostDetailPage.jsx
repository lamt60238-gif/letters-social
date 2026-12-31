import { Link, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";

function PostDetailPage(props) {
  const { postId } = useParams();
  const post = props.posts.find(item => String(item.id) === postId);

  if (!post) {
    return (
      <section className="card empty-feed">
        <h2>Không tìm thấy bài viết</h2>
        <p>Bài viết có thể đã bị xóa hoặc đường dẫn không chính xác.</p>
        <Link className="route-back-link" to="/">Về bảng tin</Link>
      </section>
    );
  }

  return (
    <>
      <div className="route-page-heading">
        <h2>Chi tiết bài viết</h2>
        <Link className="route-back-link" to="/">Về bảng tin</Link>
      </div>
      <PostCard
        post={post}
        currentUser={props.currentUser}
        onLike={props.onLike}
        onAddComment={props.onAddComment}
        onToggleSave={props.onToggleSave}
        onShare={props.onShare}
        onDeletePost={props.onDeletePost}
        onViewProfile={props.onViewProfile}
        showDetailLink={false}
      />
    </>
  );
}

export default PostDetailPage;

import { Link } from "react-router-dom";
import CreatePost from "../components/CreatePost";

function CreatePostPage({
  currentUser,
  selectedLocation,
  onCreatePost,
  onClearSelectedLocation,
  onOpenMap
}) {
  return (
    <>
      <div className="route-page-heading">
        <div>
          <h2>Tạo bài viết</h2>
          <p>Chia sẻ suy nghĩ, hình ảnh hoặc một địa điểm với mọi người.</p>
        </div>
        <Link className="route-back-link" to="/">Về bảng tin</Link>
      </div>
      <CreatePost
        currentUser={currentUser}
        onCreatePost={onCreatePost}
        selectedLocation={selectedLocation}
        onClearSelectedLocation={onClearSelectedLocation}
        onOpenMap={onOpenMap}
      />
    </>
  );
}

export default CreatePostPage;

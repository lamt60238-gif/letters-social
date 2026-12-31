import { lazy, Suspense } from "react";
import CreatePost from "../components/CreatePost";
import NewsFeed from "../components/NewsFeed";
import ApiWidgets from "../components/ApiWidgets";
import SocialPages from "../components/SocialPages";
import { CONTACTS } from "../data/chat";

const MapView = lazy(() => import("../components/MapView"));

function HomePage({
  activeTab,
  currentUser,
  posts,
  filteredPosts,
  paginatedPosts,
  totalPages,
  safeCurrentPage,
  selectedTag,
  searchQuery,
  sortBy,
  selectedLocation,
  incomingLiveShareId,
  showMap,
  showFeed,
  onCreatePost,
  onClearSelectedLocation,
  onOpenMap,
  onMapSelectionChange,
  onUseLocation,
  onToggleMap,
  onToggleFeed,
  onChangeSort,
  onChangePage,
  onOpenChat,
  onShareQuote,
  onLike,
  onAddComment,
  onToggleSave,
  onShare,
  onDeletePost,
  onViewProfile,
  onResetFilters
}) {
  if (activeTab === "api") {
    return <ApiWidgets mode="page" onShareQuote={onShareQuote} />;
  }

  if (["friends", "groups", "events"].includes(activeTab)) {
    return (
      <SocialPages
        activePage={activeTab}
        contacts={CONTACTS}
        onOpenChat={onOpenChat}
        onViewProfile={onViewProfile}
      />
    );
  }

  return (
    <>
      <section className="card stories-strip" aria-label="Bạn bè đang hoạt động">
        <div className="stories-label">Hoạt động gần đây</div>
        <div className="stories-row">
          {CONTACTS.map(contact => (
            <button
              key={contact.id}
              type="button"
              className="story-chip"
              onClick={() => onOpenChat(contact.id)}
              title={`Nhắn tin với ${contact.name}`}
            >
              <span className={`story-dot ${contact.online ? "is-online" : ""}`}></span>
              <span>{contact.name}</span>
            </button>
          ))}
        </div>
      </section>

      <CreatePost
        currentUser={currentUser}
        onCreatePost={onCreatePost}
        selectedLocation={selectedLocation}
        onClearSelectedLocation={onClearSelectedLocation}
        onOpenMap={onOpenMap}
      />

      <div className="toolbar">
        <div className="toolbar-left">
          <select
            className="sort-select"
            value={sortBy}
            onChange={event => onChangeSort(event.target.value)}
            aria-label="Sắp xếp bài viết"
          >
            <option value="newest">Mới nhất</option>
            <option value="likes">Nhiều lượt thích nhất</option>
          </select>
          {(selectedTag !== "Tất cả" || searchQuery || activeTab !== "feed") && (
            <button type="button" className="reset-filter-btn" onClick={onResetFilters}>
              Xóa lọc ✕
            </button>
          )}
        </div>

        <div className="toolbar-right">
          {filteredPosts.length > 0 && (
            <nav className="pagination toolbar-pagination" aria-label="Phân trang bảng tin">
              <button
                type="button"
                onClick={() => onChangePage(Math.max(1, safeCurrentPage - 1))}
                disabled={safeCurrentPage === 1}
                title="Trang trước"
              >
                ←
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(page => (
                <button
                  type="button"
                  key={page}
                  className={page === safeCurrentPage ? "is-active" : ""}
                  onClick={() => onChangePage(page)}
                  aria-current={page === safeCurrentPage ? "page" : undefined}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onChangePage(Math.min(totalPages, safeCurrentPage + 1))}
                disabled={safeCurrentPage === totalPages}
                title="Trang sau"
              >
                →
              </button>
            </nav>
          )}
          <button
            type="button"
            className="toggle-feed-btn"
            aria-expanded={showMap}
            onClick={onToggleMap}
          >
            {showMap ? "Ẩn bản đồ" : "🗺️ Chọn vị trí"}
          </button>
          <button type="button" className="toggle-feed-btn" onClick={onToggleFeed}>
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        </div>
      </div>

      {showMap && (
        <Suspense fallback={<div className="card map-panel">Đang tải bản đồ...</div>}>
          <MapView
            incomingShareId={incomingLiveShareId}
            onLocationChange={onMapSelectionChange}
            onUseLocation={onUseLocation}
          />
        </Suspense>
      )}

      {showFeed ? (
        <NewsFeed
          posts={paginatedPosts}
          totalPosts={posts.length}
          currentUser={currentUser}
          onLike={onLike}
          onAddComment={onAddComment}
          onToggleSave={onToggleSave}
          onShare={onShare}
          onDeletePost={onDeletePost}
          onViewProfile={onViewProfile}
          onResetFilters={onResetFilters}
        />
      ) : (
        <div className="card empty-feed">
          <p>Bảng tin đang được ẩn. Nhấn <strong>Hiện bảng tin</strong> để xem lại các bài viết.</p>
        </div>
      )}
    </>
  );
}

export default HomePage;

import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import SidebarLeft from "./components/SidebarLeft";
import CreatePost from "./components/CreatePost";
import NewsFeed from "./components/NewsFeed";
import ProfilePage from "./components/ProfilePage";
import SidebarRight from "./components/SidebarRight";
import ChatWidget from "./components/ChatWidget";
import Snowfall from "./components/Snowfall";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import { DEFAULT_CURRENT_USER } from "./data/profiles";
import {
  CONTACTS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_UNREAD,
  buildAutoReply
} from "./data/chat";
import { formatDateTime } from "./utils/dateTime";

function App() {
  const [currentUser, setCurrentUser] = useState(DEFAULT_CURRENT_USER);
  const [viewedProfileKey, setViewedProfileKey] = useState("me");
  const [snowEnabled, setSnowEnabled] = useState(true);

  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("Tất cả");
  const [activeTab, setActiveTab] = useState("feed");
  const [sortBy, setSortBy] = useState("newest");

  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [activeChatId, setActiveChatId] = useState(CONTACTS[0].id);
  const [messagesByContact, setMessagesByContact] = useState(INITIAL_MESSAGES);
  const [unreadByContact, setUnreadByContact] = useState(INITIAL_UNREAD);

  const [toast, setToast] = useState("");
  const replyTimeoutRef = useRef(null);
  const toastTimeoutRef = useRef(null);

  console.log("Render App");

  useEffect(() => {
    document.title = `🎄 Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  function showToast(message) {
    setToast(message);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToast(""), 2600);
  }

  function pushNotification(text) {
    setNotifications(prev => [
      { id: Date.now(), text, time: formatDateTime(), read: false },
      ...prev
    ]);
  }

  function handleViewProfile(profileKey = "me") {
    setViewedProfileKey(profileKey);
    setActiveTab("profile");
  }

  function handleUpdateProfile(updatedUser) {
    setCurrentUser(updatedUser);
    showToast("Đã cập nhật thông tin trang cá nhân!");
  }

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

  function handleAddComment(postId, { text, image }) {
    const newComment = {
      id: Date.now(),
      isOwn: true,
      author: currentUser.displayName,
      time: formatDateTime(),
      text,
      image
    };
    setPosts(prev => prev.map(post =>
      post.id === postId
        ? { ...post, comments: [...post.comments, newComment] }
        : post
    ));
    showToast("Đã thêm bình luận mới.");
  }

  function handleCreatePost({ content, tag, image }) {
    const newPost = {
      id: Date.now(),
      isOwn: true,
      author: currentUser.displayName,
      handle: currentUser.handle,
      time: formatDateTime(),
      tag,
      content,
      image,
      likes: 0,
      liked: false,
      saved: false,
      shares: 0,
      comments: []
    };
    setPosts(prev => [newPost, ...prev]);
    if (activeTab !== "profile") {
      setActiveTab("feed");
    }
    setSelectedTag("Tất cả");
    setShowFeed(true);
    pushNotification(`Bạn vừa đăng bài viết mới trong chủ đề #${tag}.`);
    showToast("Đăng bài viết thành công!");
  }

  function handleToggleSave(postId) {
    let savedNow = false;
    setPosts(prev => prev.map(post => {
      if (post.id !== postId) return post;
      savedNow = !post.saved;
      return { ...post, saved: savedNow };
    }));
    showToast(savedNow ? "Đã lưu bài viết vào mục Đã lưu." : "Đã bỏ lưu bài viết.");
  }

  function handleShare(postId) {
    setPosts(prev => prev.map(post =>
      post.id === postId ? { ...post, shares: (post.shares || 0) + 1 } : post
    ));
    showToast("Đã chia sẻ bài viết lên dòng thời gian!");
  }

  function handleDeletePost(postId) {
    setPosts(prev => prev.filter(post => post.id !== postId));
    showToast("Đã xóa bài viết.");
  }

  function handleSelectContact(contactId) {
    setActiveChatId(contactId);
    setChatOpen(true);
    setUnreadByContact(prev => ({ ...prev, [contactId]: 0 }));
  }

  function handleSendMessage(contactId, text) {
    const time = formatDateTime();
    const userMessage = { id: Date.now(), sender: "me", text, time };
    setMessagesByContact(prev => ({
      ...prev,
      [contactId]: [...(prev[contactId] || []), userMessage]
    }));

    if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    replyTimeoutRef.current = setTimeout(() => {
      const replyMessage = {
        id: Date.now() + 1,
        sender: "them",
        text: buildAutoReply(text),
        time: formatDateTime()
      };
      setMessagesByContact(prev => ({
        ...prev,
        [contactId]: [...(prev[contactId] || []), replyMessage]
      }));
      const contact = CONTACTS.find(c => c.id === contactId);
      if (contact) {
        pushNotification(`${contact.name} đã trả lời tin nhắn của bạn.`);
      }
    }, 700);
  }

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedTag("Tất cả");
    setActiveTab("feed");
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = posts
    .filter(post => {
      if (activeTab === "saved" && !post.saved) return false;
      if (activeTab === "popular" && post.likes < 10) return false;
      if (selectedTag !== "Tất cả" && post.tag !== selectedTag) return false;
      if (!normalizedQuery) return true;
      const authorText = (post.isOwn ? currentUser.displayName : post.author).toLowerCase();
      return (
        post.content.toLowerCase().includes(normalizedQuery) ||
        authorText.includes(normalizedQuery) ||
        (post.tag && post.tag.toLowerCase().includes(normalizedQuery))
      );
    })
    .sort((a, b) => {
      if (sortBy === "likes") return b.likes - a.likes;
      return b.id - a.id;
    });

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const savedCount = posts.filter(post => post.saved).length;
  const unreadNotifs = notifications.filter(n => !n.read).length;
  const totalUnreadChat = Object.values(unreadByContact).reduce((sum, n) => sum + n, 0);

  return (
    <div className="app-shell christmas-theme">
      <Snowfall enabled={snowEnabled} />
      <Header
        currentUser={currentUser}
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          if (activeTab === "profile" && value.trim()) {
            setActiveTab("feed");
          }
        }}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenOwnProfile={() => handleViewProfile("me")}
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled(prev => !prev)}
        unreadNotifs={unreadNotifs}
        notifications={notifications}
        isNotifOpen={isNotifOpen}
        onToggleNotif={() => setIsNotifOpen(prev => !prev)}
        onMarkAllNotifRead={() =>
          setNotifications(prev => prev.map(item => ({ ...item, read: true })))
        }
        totalUnreadChat={totalUnreadChat}
        onToggleChat={() => {
          setChatOpen(prev => {
            const next = !prev;
            if (next) {
              setUnreadByContact(u => ({ ...u, [activeChatId]: 0 }));
            }
            return next;
          });
        }}
      />

      <div className="layout">
        <SidebarLeft
          currentUser={currentUser}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onOpenOwnProfile={() => handleViewProfile("me")}
          selectedTag={selectedTag}
          onSelectTag={(tag) => {
            setSelectedTag(tag);
            if (activeTab === "profile") setActiveTab("feed");
          }}
          postsCount={posts.length}
          savedCount={savedCount}
          totalLikes={totalLikes}
        />

        <main className="main-feed">
          {activeTab === "profile" ? (
            <ProfilePage
              key={viewedProfileKey}
              currentUser={currentUser}
              viewedProfileKey={viewedProfileKey}
              posts={posts}
              contacts={CONTACTS}
              onUpdateProfile={handleUpdateProfile}
              onCreatePost={handleCreatePost}
              onLike={handleLike}
              onAddComment={handleAddComment}
              onToggleSave={handleToggleSave}
              onShare={handleShare}
              onDeletePost={handleDeletePost}
              onViewProfile={handleViewProfile}
              onOpenChat={handleSelectContact}
              onBackToFeed={() => setActiveTab("feed")}
            />
          ) : (
            <>
              <section className="card stories-strip" aria-label="Bạn bè đang hoạt động">
                <div className="stories-label">Hoạt động gần đây</div>
                <div className="stories-row">
                  {CONTACTS.map(contact => (
                    <button
                      key={contact.id}
                      type="button"
                      className="story-chip"
                      onClick={() => handleSelectContact(contact.id)}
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
                onCreatePost={handleCreatePost}
              />

              <div className="toolbar">
                <div className="toolbar-left">
                  <select
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sắp xếp bài viết"
                  >
                    <option value="newest">Mới nhất</option>
                    <option value="likes">Nhiều lượt thích nhất</option>
                  </select>
                  {(selectedTag !== "Tất cả" || searchQuery || activeTab !== "feed") && (
                    <button type="button" className="reset-filter-btn" onClick={handleResetFilters}>
                      Xóa lọc ✕
                    </button>
                  )}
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
                  posts={filteredPosts}
                  totalPosts={posts.length}
                  currentUser={currentUser}
                  onLike={handleLike}
                  onAddComment={handleAddComment}
                  onToggleSave={handleToggleSave}
                  onShare={handleShare}
                  onDeletePost={handleDeletePost}
                  onViewProfile={handleViewProfile}
                  onResetFilters={handleResetFilters}
                />
              ) : (
                <div className="card empty-feed">
                  <p>Bảng tin đang được ẩn. Nhấn <strong>Hiện bảng tin</strong> để xem lại các bài viết.</p>
                </div>
              )}
            </>
          )}

          <Footer />
        </main>

        <SidebarRight
          posts={posts}
          contacts={CONTACTS}
          unreadByContact={unreadByContact}
          onSelectContact={handleSelectContact}
          onSelectTag={(tag) => {
            setSelectedTag(tag);
            setActiveTab("feed");
          }}
        />
      </div>

      <ChatWidget
        isOpen={chatOpen}
        contacts={CONTACTS}
        activeContactId={activeChatId}
        messagesByContact={messagesByContact}
        unreadByContact={unreadByContact}
        onSelectContact={handleSelectContact}
        onSendMessage={handleSendMessage}
        onClose={() => setChatOpen(false)}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
export default App;

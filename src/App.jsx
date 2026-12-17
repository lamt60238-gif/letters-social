import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import SidebarLeft from "./components/SidebarLeft";
import CreatePost from "./components/CreatePost";
import NewsFeed from "./components/NewsFeed";
import SidebarRight from "./components/SidebarRight";
import ChatWidget from "./components/ChatWidget";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import {
  CONTACTS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_UNREAD,
  buildAutoReply
} from "./data/chat";

function getCurrentTimeLabel() {
  const now = new Date();
  return now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

function App() {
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
    document.title = `Letters Social - ${posts.length} bài viết`;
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
      { id: Date.now(), text, time: "Vừa xong", read: false },
      ...prev
    ]);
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
    showToast("Đã thêm bình luận mới.");
  }

  function handleCreatePost({ content, tag, image }) {
    const newPost = {
      id: Date.now(),
      author: "Bạn",
      handle: "@ban.dev",
      time: `${getCurrentTimeLabel()} • Vừa xong`,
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
    setActiveTab("feed");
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
    const time = getCurrentTimeLabel();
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
        time: getCurrentTimeLabel()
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
      return (
        post.content.toLowerCase().includes(normalizedQuery) ||
        post.author.toLowerCase().includes(normalizedQuery) ||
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
    <div className="app-shell">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={setActiveTab}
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
          activeTab={activeTab}
          onTabChange={setActiveTab}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
          postsCount={posts.length}
          savedCount={savedCount}
          totalLikes={totalLikes}
        />

        <main className="main-feed">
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

          <CreatePost onCreatePost={handleCreatePost} />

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
              onLike={handleLike}
              onAddComment={handleAddComment}
              onToggleSave={handleToggleSave}
              onShare={handleShare}
              onDeletePost={handleDeletePost}
              onResetFilters={handleResetFilters}
            />
          ) : (
            <div className="card empty-feed">
              <p>Bảng tin đang được ẩn. Nhấn <strong>Hiện bảng tin</strong> để xem lại các bài viết.</p>
            </div>
          )}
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

      <Footer />
    </div>
  );
}
export default App;

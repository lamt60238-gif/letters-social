import { useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import SidebarLeft from "./components/SidebarLeft";
import ProfilePage from "./pages/ProfilePage";
import SidebarRight from "./components/SidebarRight";
import ChatWidget from "./components/ChatWidget";
import Footer from "./components/Footer";
import AuthScreen from "./components/AuthScreen";
import HomePage from "./pages/HomePage";
import CreatePostPage from "./pages/CreatePostPage";
import MapPage from "./pages/MapPage";
import AboutPage from "./pages/AboutPage";
import PostDetailPage from "./pages/PostDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { initialPosts } from "./data/posts";
import { DEFAULT_CURRENT_USER } from "./data/profiles";
import { THEMES } from "./data/themes";
import {
  CONTACTS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_UNREAD,
  buildAutoReply
} from "./data/chat";
import { formatDateTime } from "./utils/dateTime";

const DEMO_ACCOUNT = {
  displayName: "Bạn (Sinh viên)",
  email: "demo@letters.dev",
  password: "123456"
};

const THEME_FALLING_PARTICLES = {
  tet: "🧧",
  christmas: "❄",
  love: "💗"
};

function loadStoredAccounts() {
  try {
    const parsed = JSON.parse(localStorage.getItem("letters-social-accounts"));
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(account =>
        account &&
        typeof account.email === "string" &&
        typeof account.password === "string"
      )
      .map(account => ({
        ...account,
        email: account.email.trim().toLowerCase()
      }));
  } catch {
    return [];
  }
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function App() {
  const navigate = useNavigate();
  const routerLocation = useLocation();
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("letters-social-session")) || null;
    } catch {
      return null;
    }
  });
  const [authError, setAuthError] = useState("");
  const [themeId, setThemeId] = useState(() => {
    const saved = localStorage.getItem("letters-social-theme");
    return THEMES.some(t => t.id === saved) ? saved : "dark";
  });
  const [currentUser, setCurrentUser] = useState(DEFAULT_CURRENT_USER);
  const [viewedProfileKey, setViewedProfileKey] = useState("me");
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [mapSelection, setMapSelection] = useState(null);
  const incomingLiveShareId = new URLSearchParams(routerLocation.search).get("liveLocation");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("Tất cả");
  const requestedTab = new URLSearchParams(routerLocation.search).get("view");
  const homeTabs = ["feed", "saved", "popular", "friends", "groups", "events", "api"];
  const activeTab = routerLocation.pathname === "/map"
    ? "map"
    : routerLocation.pathname === "/profile"
      ? "profile"
      : routerLocation.pathname === "/"
        ? (homeTabs.includes(requestedTab) ? requestedTab : "feed")
        : "feed";
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 3;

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
    document.documentElement.dataset.theme = themeId;
    localStorage.setItem("letters-social-theme", themeId);
  }, [themeId]);

  useEffect(() => {
    if (routerLocation.pathname === "/" && incomingLiveShareId) {
      navigate({ pathname: "/map", search: routerLocation.search }, { replace: true });
    }
  }, [incomingLiveShareId, routerLocation.pathname, routerLocation.search, navigate]);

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
    navigate("/profile");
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

  function handleCreatePost({ content, tag, image, location }) {
    const newPost = {
      id: Date.now(),
      isOwn: true,
      author: currentUser.displayName,
      handle: currentUser.handle,
      time: formatDateTime(),
      tag,
      content,
      image,
      ...(location ? { location } : {}),
      likes: 0,
      liked: false,
      saved: false,
      shares: 0,
      comments: []
    };
    setPosts(prev => [newPost, ...prev]);
    setSelectedTag("Tất cả");
    setShowFeed(true);
    if (location) {
      setSelectedLocation(null);
      setMapSelection(null);
    }
    if (routerLocation.pathname === "/" && routerLocation.search) {
      navigate("/", { replace: true });
    }
    pushNotification(`Bạn vừa đăng bài viết mới trong chủ đề #${tag}.`);
    showToast("Đăng bài viết thành công!");
  }

  function handleUseMapLocation(location = mapSelection) {
    if (!location) return;
    setSelectedLocation(location);
    setMapSelection(null);
    setShowMap(false);
    navigate("/create");
    showToast("Đã chọn vị trí cho bài đăng.");
  }

  function handleOpenPostMap() {
    navigate("/map");
  }

  function handleTabChange(tab) {
    setCurrentPage(1);
    if (tab === "map") {
      navigate("/map");
    } else if (tab === "profile") {
      navigate("/profile");
    } else {
      navigate(tab === "feed" ? "/" : `/?view=${encodeURIComponent(tab)}`);
    }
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
    setCurrentPage(1);
    navigate("/");
  }

  function handleRegister({ displayName, email, password }) {
    const accounts = loadStoredAccounts();
    const normalizedEmail = normalizeEmail(email);

    if (
      normalizedEmail === DEMO_ACCOUNT.email ||
      accounts.some(account => normalizeEmail(account.email) === normalizedEmail)
    ) {
      setAuthError("Email này đã được đăng ký.");
      return;
    }

    const account = { displayName, email: normalizedEmail, password };
    const nextAccounts = [...accounts, account];

    try {
      localStorage.setItem("letters-social-accounts", JSON.stringify(nextAccounts));
      const nextSession = { email: normalizedEmail, displayName };
      localStorage.setItem("letters-social-session", JSON.stringify(nextSession));

      setCurrentUser(prev => ({ ...prev, displayName, handle: `@${normalizedEmail.split("@")[0]}` }));
      setAuthError("");
      setSession(nextSession);
    } catch {
      setAuthError("Không thể lưu tài khoản trên trình duyệt. Hãy kiểm tra quyền lưu dữ liệu.");
    }
  }

  function handleLogin({ email, password }) {
    const accounts = loadStoredAccounts();
    const normalizedEmail = normalizeEmail(email);
    const allAccounts = [DEMO_ACCOUNT, ...accounts];

    const account = allAccounts.find(
      item =>
        normalizeEmail(item.email) === normalizedEmail &&
        String(item.password) === password
    );
    if (!account) {
      setAuthError("Email hoặc mật khẩu không đúng. Hãy thử tạo tài khoản hoặc dùng tài khoản demo.");
      return;
    }

    const nextSession = { email: account.email, displayName: account.displayName };
    try {
      localStorage.setItem("letters-social-session", JSON.stringify(nextSession));
      setCurrentUser(prev => ({
        ...prev,
        displayName: account.displayName,
        handle: `@${normalizeEmail(account.email).split("@")[0]}`
      }));
      setAuthError("");
      setSession(nextSession);
    } catch {
      setAuthError("Không thể lưu phiên đăng nhập trên trình duyệt.");
    }
  }

  function handleLogout() {
    localStorage.removeItem("letters-social-session");
    setSession(null);
    setChatOpen(false);
    navigate("/");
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

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safeCurrentPage - 1) * postsPerPage,
    safeCurrentPage * postsPerPage
  );

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const savedCount = posts.filter(post => post.saved).length;
  const unreadNotifs = notifications.filter(n => !n.read).length;
  const totalUnreadChat = Object.values(unreadByContact).reduce((sum, n) => sum + n, 0);

  if (!session) {
    if (incomingLiveShareId) {
      return (
        <>
          <div className="aurora-bg" aria-hidden="true" />
          <main className="map-share-page">
            <header className="map-share-heading">
              <strong>Letters Social</strong>
              <span>Vị trí được chia sẻ trực tiếp</span>
            </header>
            <MapPage incomingLiveShareId={incomingLiveShareId} />
          </main>
        </>
      );
    }

    return (
      <AuthScreen
        onLogin={handleLogin}
        onRegister={handleRegister}
        onClearError={() => setAuthError("")}
        authError={authError}
      />
    );
  }

  return (
    <>
      <div className="aurora-bg" aria-hidden="true" />
      {THEME_FALLING_PARTICLES[themeId] && (
        <div className={`theme-fall theme-fall-${themeId}`} aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => (
            <span
              key={index}
              style={{
                "--fall-left": `${(index * 37) % 100}%`,
                "--fall-delay": `${-((index * 1.7) % 18)}s`,
                "--fall-duration": `${14 + (index % 8)}s`
              }}
            >
              {THEME_FALLING_PARTICLES[themeId]}
            </span>
          ))}
        </div>
      )}
      <div className="app-shell">
      <Header
        currentUser={currentUser}
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          setCurrentPage(1);
          if (value.trim() && routerLocation.pathname !== "/") handleTabChange("feed");
        }}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onOpenOwnProfile={() => handleViewProfile("me")}
        unreadNotifs={unreadNotifs}
        notifications={notifications}
        isNotifOpen={isNotifOpen}
        onToggleNotif={() => setIsNotifOpen(prev => !prev)}
        onMarkAllNotifRead={() =>
          setNotifications(prev => prev.map(item => ({ ...item, read: true })))
        }
        totalUnreadChat={totalUnreadChat}
        themeId={themeId}
        onChangeTheme={(nextTheme) => {
          setThemeId(nextTheme);
          const found = THEMES.find(t => t.id === nextTheme);
          if (found) showToast(`Đã đổi giao diện: ${found.name}`);
        }}
        onToggleChat={() => {
          setChatOpen(prev => {
            const next = !prev;
            if (next) {
              setUnreadByContact(u => ({ ...u, [activeChatId]: 0 }));
            }
            return next;
          });
        }}
        onLogout={handleLogout}
      />

      <Navigation />

      <div className="layout">
        <SidebarLeft
          currentUser={currentUser}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onOpenOwnProfile={() => handleViewProfile("me")}
          selectedTag={selectedTag}
          onSelectTag={(tag) => {
            setSelectedTag(tag);
            setCurrentPage(1);
            if (routerLocation.pathname !== "/") handleTabChange("feed");
          }}
          postsCount={posts.length}
          savedCount={savedCount}
          totalLikes={totalLikes}
        />

        <main className="main-feed">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  activeTab={activeTab}
                  currentUser={currentUser}
                  posts={posts}
                  filteredPosts={filteredPosts}
                  paginatedPosts={paginatedPosts}
                  totalPages={totalPages}
                  safeCurrentPage={safeCurrentPage}
                  selectedTag={selectedTag}
                  searchQuery={searchQuery}
                  sortBy={sortBy}
                  selectedLocation={selectedLocation}
                  incomingLiveShareId={incomingLiveShareId}
                  showMap={showMap}
                  showFeed={showFeed}
                  onCreatePost={handleCreatePost}
                  onClearSelectedLocation={() => setSelectedLocation(null)}
                  onOpenMap={handleOpenPostMap}
                  onMapSelectionChange={setMapSelection}
                  onUseLocation={handleUseMapLocation}
                  onToggleMap={() => setShowMap(prev => !prev)}
                  onToggleFeed={() => setShowFeed(prev => !prev)}
                  onChangeSort={value => {
                    setSortBy(value);
                    setCurrentPage(1);
                  }}
                  onChangePage={setCurrentPage}
                  onOpenChat={handleSelectContact}
                  onShareQuote={quoteText => {
                    handleCreatePost({ content: quoteText, tag: "Thảo luận", image: "" });
                    handleTabChange("feed");
                  }}
                  onLike={handleLike}
                  onAddComment={handleAddComment}
                  onToggleSave={handleToggleSave}
                  onShare={handleShare}
                  onDeletePost={handleDeletePost}
                  onViewProfile={handleViewProfile}
                  onResetFilters={handleResetFilters}
                />
              }
            />
            <Route
              path="/create"
              element={
                <CreatePostPage
                  currentUser={currentUser}
                  selectedLocation={selectedLocation}
                  onClearSelectedLocation={() => setSelectedLocation(null)}
                  onOpenMap={handleOpenPostMap}
                  onCreatePost={post => {
                    handleCreatePost(post);
                    navigate("/");
                  }}
                />
              }
            />
            <Route
              path="/map"
              element={
                <MapPage
                  incomingLiveShareId={incomingLiveShareId}
                  onLocationChange={setMapSelection}
                  onUseLocation={handleUseMapLocation}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  key={viewedProfileKey}
                  currentUser={currentUser}
                  viewedProfileKey={viewedProfileKey}
                  posts={posts}
                  contacts={CONTACTS}
                  selectedLocation={selectedLocation}
                  onClearSelectedLocation={() => setSelectedLocation(null)}
                  onOpenMap={handleOpenPostMap}
                  onUpdateProfile={handleUpdateProfile}
                  onCreatePost={handleCreatePost}
                  onLike={handleLike}
                  onAddComment={handleAddComment}
                  onToggleSave={handleToggleSave}
                  onShare={handleShare}
                  onDeletePost={handleDeletePost}
                  onViewProfile={handleViewProfile}
                  onOpenChat={handleSelectContact}
                  onBackToFeed={() => handleTabChange("feed")}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/post/:postId"
              element={
                <PostDetailPage
                  posts={posts}
                  currentUser={currentUser}
                  onLike={handleLike}
                  onAddComment={handleAddComment}
                  onToggleSave={handleToggleSave}
                  onShare={handleShare}
                  onDeletePost={handleDeletePost}
                  onViewProfile={handleViewProfile}
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
        </main>

        <SidebarRight
          posts={posts}
          contacts={CONTACTS}
          unreadByContact={unreadByContact}
          onSelectContact={handleSelectContact}
          onSelectTag={(tag) => {
            setSelectedTag(tag);
            setCurrentPage(1);
            handleTabChange("feed");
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
    </>
  );
}
export default App;

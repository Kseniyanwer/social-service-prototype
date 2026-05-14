import { useState } from "react";

const screens = {
  login: "login",
  register: "register",
  feed: "feed",
  createPost: "createPost",
  uploadMedia: "uploadMedia",
  preview: "preview",
  success: "success",
  profile: "profile",
  messages: "messages",
  community: "community",
  settings: "settings",
};

const mockPosts = [
  {
    id: 1,
    author: "Алексей К.",
    text: "Сегодня прекрасная погода в Минске!",
    likes: 12,
    comments: 3,
    time: "2 часа назад",
    avatar: "А",
  },
  {
    id: 2,
    author: "Марина С.",
    text: "Кто хочет присоединиться к книжному клубу? Читаем белорусскую литературу.",
    likes: 28,
    comments: 7,
    time: "4 часа назад",
    avatar: "М",
  },
  {
    id: 3,
    author: "Дмитрий П.",
    text: "Фото с выходных на Нарочи",
    likes: 45,
    comments: 11,
    time: "Вчера",
    avatar: "Д",
    hasImage: true,
  },
];

export default function SocialServicePrototype() {
  const [screen, setScreen] = useState(screens.login);
  const [postText, setPostText] = useState("");
  const [postVisibility, setPostVisibility] = useState("all");
  const [mediaAttached, setMediaAttached] = useState(false);
  const [pollAdded, setPollAdded] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [history, setHistory] = useState([]);
  const [activeNav, setActiveNav] = useState("feed");
  const [posts, setPosts] = useState(mockPosts);
  const [likedPosts, setLikedPosts] = useState({});
  const [joinedCommunities, setJoinedCommunities] = useState({});
  const [selectedChat, setSelectedChat] = useState(null);
  const [pollOptions, setPollOptions] = useState(["Вариант 1", "Вариант 2"]);

  const navigateTo = (s, nav) => {
    setHistory((h) => [...h, screen]);
    setScreen(s);
    if (nav) setActiveNav(nav);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setScreen(prev);
    }
  };

  const resetPost = () => {
    setPostText("");
    setPostVisibility("all");
    setMediaAttached(false);
    setPollAdded(false);
    setPollOptions(["Вариант 1", "Вариант 2"]);
  };

  const toggleLike = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, likes: p.likes + (likedPosts[postId] ? -1 : 1) }
          : p
      )
    );
  };

  const addNewPost = () => {
    const newPost = {
      id: posts.length + 1,
      author: "Вы",
      text: postText,
      likes: 0,
      comments: 0,
      time: "Только что",
      avatar: "Я",
      hasImage: mediaAttached,
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const toggleCommunityJoin = (communityName) => {
    setJoinedCommunities((prev) => ({
      ...prev,
      [communityName]: !prev[communityName],
    }));
  };

  const navItems = [
    { id: "feed", label: "Лента", icon: "📰" },
    { id: "messages", label: "Сообщения", icon: "💬" },
    { id: "community", label: "Сообщества", icon: "👥" },
    { id: "profile", label: "Профиль", icon: "👤" },
    { id: "settings", label: "Настройки", icon: "⚙️" },
  ];

  const BottomNav = () => (
    <div
      style={{
        display: "flex",
        borderTop: "2px solid #e0e4ea",
        background: "#f8f9fb",
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
      }}
    >
      {navItems.map((n) => (
        <button
          key={n.id}
          onClick={() => navigateTo(screens[n.id] || screens.feed, n.id)}
          style={{
            flex: 1,
            padding: "10px 0 8px",
            border: "none",
            background: "none",
            cursor: "pointer",
            color: activeNav === n.id ? "#2B579A" : "#999",
            fontWeight: activeNav === n.id ? 700 : 400,
            fontSize: 11,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            fontFamily: "inherit",
          }}
        >
          <span style={{ fontSize: 20 }}>{n.icon}</span>
          {n.label}
        </button>
      ))}
    </div>
  );

  const Header = ({ title, showBack, right }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "14px 16px",
        borderBottom: "2px solid #e0e4ea",
        background: "#2B579A",
        color: "#fff",
      }}
    >
      {showBack && (
        <button
          onClick={goBack}
          style={{
            border: "none",
            background: "none",
            color: "#fff",
            fontSize: 20,
            cursor: "pointer",
            marginRight: 8,
            fontFamily: "inherit",
          }}
        >
          ←
        </button>
      )}
      <span
        style={{ flex: 1, fontWeight: 700, fontSize: 16, letterSpacing: 0.3 }}
      >
        {title}
      </span>
      {right}
    </div>
  );

  const Phone = ({ children }) => (
    <div
      style={{
        width: 375,
        height: 720,
        border: "3px solid #2B579A",
        borderRadius: 32,
        overflow: "hidden",
        background: "#fff",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 8px 40px rgba(43,87,154,0.18)",
      }}
    >
      <div
        style={{
          height: 28,
          background: "#1a3c5e",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 80,
            height: 6,
            borderRadius: 3,
            background: "#2B579A",
          }}
        />
      </div>
      <div
        style={{
          flex: 1,
          overflow: "auto",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  );

  const ScreenLabel = ({ num, name }) => (
    <div
      style={{
        textAlign: "center",
        marginBottom: 6,
        color: "#2B579A",
        fontWeight: 700,
        fontSize: 13,
        letterSpacing: 0.5,
      }}
    >
      Экран {num}: {name}
    </div>
  );

  const renderLogin = () => (
    <>
      <ScreenLabel num="1" name="Авторизация" />
      <Phone>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: 32,
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #2B579A, #4a90d9)",
                margin: "0 auto 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              S
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#1a3c5e",
                letterSpacing: 1,
              }}
            >
              СоцСервис
            </div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
              Социальная платформа РБ
            </div>
          </div>
          <input
            placeholder="Email или телефон"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            style={{
              padding: "12px 14px",
              borderRadius: 10,
              border: "2px solid #d0d7e2",
              marginBottom: 12,
              fontSize: 14,
              outline: "none",
              fontFamily: "inherit",
            }}
          />
          <input
            placeholder="Пароль"
            type="password"
            value={loginPass}
            onChange={(e) => setLoginPass(e.target.value)}
            style={{
              padding: "12px 14px",
              borderRadius: 10,
              border: "2px solid #d0d7e2",
              marginBottom: 6,
              fontSize: 14,
              outline: "none",
              fontFamily: "inherit",
            }}
          />
          <button
            style={{
              background: "none",
              border: "none",
              color: "#2B579A",
              fontSize: 12,
              textAlign: "right",
              cursor: "pointer",
              marginBottom: 20,
              fontFamily: "inherit",
            }}
          >
            Забыли пароль?
          </button>
          <button
            onClick={() => navigateTo(screens.feed, "feed")}
            style={{
              padding: "14px",
              borderRadius: 12,
              border: "none",
              background: "linear-gradient(135deg, #2B579A, #4a90d9)",
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              marginBottom: 16,
              fontFamily: "inherit",
            }}
          >
            Войти
          </button>
          <button
            onClick={() => navigateTo(screens.register)}
            style={{
              padding: "12px",
              borderRadius: 12,
              border: "2px solid #2B579A",
              background: "none",
              color: "#2B579A",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Создать аккаунт
          </button>
        </div>
      </Phone>
    </>
  );

  const renderRegister = () => (
    <>
      <ScreenLabel num="2" name="Регистрация" />
      <Phone>
        <Header title="Регистрация" showBack />
        <div style={{ flex: 1, padding: 24 }}>
          <div
            style={{
              fontSize: 13,
              color: "#666",
              marginBottom: 20,
              lineHeight: 1.5,
            }}
          >
            Создайте аккаунт, чтобы общаться и делиться контентом
          </div>
          {[
            "Имя",
            "Фамилия",
            "Email или телефон",
            "Пароль",
            "Повторите пароль",
          ].map((ph) => (
            <input
              key={ph}
              placeholder={ph}
              type={ph.includes("ароль") ? "password" : "text"}
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "2px solid #d0d7e2",
                marginBottom: 10,
                fontSize: 14,
                outline: "none",
                boxSizing: "border-box",
                fontFamily: "inherit",
              }}
            />
          ))}
          <div style={{ display: "flex", gap: 8, margin: "8px 0 16px" }}>
            <span style={{ fontSize: 12, color: "#666" }}>Язык:</span>
            <button
              style={{
                padding: "4px 12px",
                borderRadius: 6,
                border: "2px solid #2B579A",
                background: "#2B579A",
                color: "#fff",
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Русский
            </button>
            <button
              style={{
                padding: "4px 12px",
                borderRadius: 6,
                border: "2px solid #d0d7e2",
                background: "none",
                color: "#666",
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Беларуская
            </button>
          </div>
          <button
            onClick={() => navigateTo(screens.feed, "feed")}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 12,
              border: "none",
              background: "linear-gradient(135deg, #2B579A, #4a90d9)",
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Зарегистрироваться
          </button>
        </div>
      </Phone>
    </>
  );

  const renderFeed = () => (
    <>
      <ScreenLabel num="3" name="Лента новостей" />
      <Phone>
        <Header
          title="СоцСервис"
          right={
            <button
              onClick={() => {
                resetPost();
                navigateTo(screens.createPost);
              }}
              style={{
                border: "none",
                background: "#fff",
                color: "#2B579A",
                borderRadius: 8,
                padding: "6px 14px",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              + Запись
            </button>
          }
        />
        <div
          style={{ flex: 1, padding: 12, paddingBottom: 70, overflow: "auto" }}
        >
          {posts.map((p) => (
            <div
              key={p.id}
              style={{
                background: "#f8f9fb",
                borderRadius: 14,
                padding: 14,
                marginBottom: 10,
                border: "1px solid #e8ecf2",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "#2B579A",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  {p.avatar}
                </div>
                <div>
                  <div
                    style={{ fontWeight: 700, fontSize: 13, color: "#1a3c5e" }}
                  >
                    {p.author}
                  </div>
                  <div style={{ fontSize: 11, color: "#999" }}>{p.time}</div>
                </div>
              </div>
              <div
                style={{
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: "#333",
                  marginBottom: 8,
                }}
              >
                {p.text}
              </div>
              {p.hasImage && (
                <div
                  style={{
                    background: "#d0d7e2",
                    height: 120,
                    borderRadius: 10,
                    marginBottom: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#888",
                    fontSize: 12,
                  }}
                >
                  📷 Фото
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  fontSize: 12,
                }}
              >
                <button
                  onClick={() => toggleLike(p.id)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: likedPosts[p.id] ? "#e74c3c" : "#888",
                    fontWeight: likedPosts[p.id] ? 700 : 400,
                    fontSize: 12,
                    fontFamily: "inherit",
                  }}
                >
                  {likedPosts[p.id] ? "❤️" : "🤍"} {p.likes}
                </button>
                <span style={{ color: "#888" }}>💬 {p.comments}</span>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#888",
                    fontSize: 12,
                    fontFamily: "inherit",
                  }}
                >
                  🔄 Репост
                </button>
              </div>
            </div>
          ))}
        </div>
        <BottomNav />
      </Phone>
    </>
  );

  const renderCreatePost = () => (
    <>
      <ScreenLabel num="4" name="Создание записи" />
      <Phone>
        <Header
          title="Новая запись"
          showBack
          right={
            <button
              onClick={() => navigateTo(screens.preview)}
              style={{
                border: "none",
                background: postText.trim() ? "#fff" : "#5a84b8",
                color: postText.trim() ? "#2B579A" : "#8aadd4",
                borderRadius: 8,
                padding: "6px 12px",
                fontWeight: 700,
                fontSize: 13,
                cursor: postText.trim() ? "pointer" : "default",
                fontFamily: "inherit",
              }}
            >
              Далее
            </button>
          }
        />
        <div style={{ flex: 1, padding: 16 }}>
          <textarea
            placeholder="Что у вас нового?"
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            style={{
              width: "100%",
              height: 140,
              padding: 14,
              borderRadius: 12,
              border: "2px solid #d0d7e2",
              fontSize: 14,
              resize: "none",
              outline: "none",
              boxSizing: "border-box",
              fontFamily: "inherit",
              lineHeight: 1.6,
            }}
          />
          <div
            style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}
          >
            <button
              onClick={() => navigateTo(screens.uploadMedia)}
              style={{
                padding: "10px 16px",
                borderRadius: 10,
                border: "2px solid #d0d7e2",
                background: mediaAttached ? "#d5e8d4" : "#fff",
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              {mediaAttached ? "✅ Фото прикреплено" : "📷 Фото"}
            </button>
            <button
              onClick={() => navigateTo(screens.uploadMedia)}
              style={{
                padding: "10px 16px",
                borderRadius: 10,
                border: "2px solid #d0d7e2",
                background: "#fff",
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              🎥 Видео
            </button>
            <button
              onClick={() => setPollAdded(!pollAdded)}
              style={{
                padding: "10px 16px",
                borderRadius: 10,
                border: "2px solid #d0d7e2",
                background: pollAdded ? "#d5e8d4" : "#fff",
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              {pollAdded ? "✅ Опрос добавлен" : "📊 Опрос"}
            </button>
          </div>
          {pollAdded && (
            <div
              style={{
                marginTop: 12,
                padding: 12,
                borderRadius: 10,
                border: "2px solid #e0e4ea",
                background: "#f8f9fb",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#2B579A",
                  marginBottom: 8,
                }}
              >
                Варианты опроса:
              </div>
              {pollOptions.map((opt, i) => (
                <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                  <input
                    value={opt}
                    onChange={(e) => {
                      const newOpts = [...pollOptions];
                      newOpts[i] = e.target.value;
                      setPollOptions(newOpts);
                    }}
                    style={{
                      flex: 1,
                      padding: 8,
                      borderRadius: 6,
                      border: "1px solid #d0d7e2",
                      fontSize: 13,
                      boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                  />
                  {pollOptions.length > 2 && (
                    <button
                      onClick={() =>
                        setPollOptions(pollOptions.filter((_, idx) => idx !== i))
                      }
                      style={{
                        padding: "6px 10px",
                        borderRadius: 6,
                        border: "1px solid #d0d7e2",
                        background: "#fff",
                        color: "#e74c3c",
                        fontSize: 12,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => setPollOptions([...pollOptions, "Вариант 3"])}
                style={{
                  fontSize: 12,
                  color: "#2B579A",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontWeight: 600,
                }}
              >
                + Добавить вариант
              </button>
            </div>
          )}
          <div style={{ marginTop: 16 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#666",
                marginBottom: 6,
              }}
            >
              Кто увидит запись:
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {[
                ["all", "🌍 Все"],
                ["friends", "👥 Друзья"],
                ["me", "🔒 Только я"],
              ].map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => setPostVisibility(v)}
                  style={{
                    flex: 1,
                    padding: "10px 8px",
                    borderRadius: 10,
                    border:
                      postVisibility === v
                        ? "2px solid #2B579A"
                        : "2px solid #d0d7e2",
                    background: postVisibility === v ? "#e8eff8" : "#fff",
                    fontSize: 12,
                    fontWeight: postVisibility === v ? 700 : 400,
                    color: postVisibility === v ? "#2B579A" : "#666",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Phone>
    </>
  );

  const renderUploadMedia = () => (
    <>
      <ScreenLabel num="5" name="Загрузка медиа" />
      <Phone>
        <Header title="Загрузка файлов" showBack />
        <div style={{ flex: 1, padding: 20 }}>
          <div
            style={{
              border: "3px dashed #2B579A",
              borderRadius: 16,
              padding: 40,
              textAlign: "center",
              background: "#f0f4fa",
              marginBottom: 16,
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 12 }}>📁</div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#2B579A",
                marginBottom: 6,
              }}
            >
              Перетащите файлы сюда
            </div>
            <div style={{ fontSize: 12, color: "#888" }}>
              или нажмите для выбора
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: "#999",
              textAlign: "center",
              marginBottom: 20,
              lineHeight: 1.6,
            }}
          >
            Макс. размер: 50 МБ
            <br />
            Форматы: JPEG, PNG, GIF, MP4, MOV
          </div>
          <button
            onClick={() => {
              setMediaAttached(true);
              goBack();
            }}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 12,
              border: "none",
              background: "linear-gradient(135deg, #2B579A, #4a90d9)",
              color: "#fff",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Прикрепить файл (демо)
          </button>
        </div>
      </Phone>
    </>
  );

  const renderPreview = () => (
    <>
      <ScreenLabel num="6" name="Предпросмотр" />
      <Phone>
        <Header title="Предпросмотр" showBack />
        <div style={{ flex: 1, padding: 16 }}>
          <div
            style={{
              background: "#f8f9fb",
              borderRadius: 14,
              padding: 16,
              border: "1px solid #e0e4ea",
              marginBottom: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#2B579A",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                Я
              </div>
              <div>
                <div
                  style={{ fontWeight: 700, fontSize: 14, color: "#1a3c5e" }}
                >
                  Вы
                </div>
                <div style={{ fontSize: 11, color: "#999" }}>Только что</div>
              </div>
              <div
                style={{
                  marginLeft: "auto",
                  fontSize: 11,
                  color: "#2B579A",
                  background: "#e8eff8",
                  padding: "3px 8px",
                  borderRadius: 6,
                }}
              >
                {postVisibility === "all"
                  ? "🌍 Все"
                  : postVisibility === "friends"
                    ? "👥 Друзья"
                    : "🔒 Только я"}
              </div>
            </div>
            <div
              style={{
                fontSize: 14,
                lineHeight: 1.6,
                color: "#333",
                marginBottom: 10,
              }}
            >
              {postText || "Текст записи..."}
            </div>
            {mediaAttached && (
              <div
                style={{
                  background: "#d0d7e2",
                  height: 100,
                  borderRadius: 10,
                  marginBottom: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#666",
                  fontSize: 12,
                }}
              >
                📷 Прикреплённое фото
              </div>
            )}
            {pollAdded && (
              <div
                style={{
                  border: "1px solid #d0d7e2",
                  borderRadius: 10,
                  padding: 10,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#2B579A",
                    marginBottom: 6,
                  }}
                >
                  📊 Опрос
                </div>
                {pollOptions.map((opt, i) => (
                  <div
                    key={i}
                    style={{
                      fontSize: 12,
                      color: "#666",
                      padding: "6px 0",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <input
                      type="radio"
                      name="poll"
                      style={{ cursor: "pointer" }}
                    />
                    {opt}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={goBack}
              style={{
                flex: 1,
                padding: "13px",
                borderRadius: 12,
                border: "2px solid #d0d7e2",
                background: "#fff",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                color: "#666",
                fontFamily: "inherit",
              }}
            >
              Назад
            </button>
            <button
              onClick={() => {
                addNewPost();
                resetPost();
                navigateTo(screens.success);
              }}
              style={{
                flex: 2,
                padding: "13px",
                borderRadius: 12,
                border: "none",
                background: "linear-gradient(135deg, #27ae60, #2ecc71)",
                color: "#fff",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Опубликовать
            </button>
          </div>
        </div>
      </Phone>
    </>
  );

  const renderSuccess = () => (
    <>
      <ScreenLabel num="7" name="Успешная публикация" />
      <Phone>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 32,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #27ae60, #2ecc71)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              marginBottom: 20,
            }}
          >
            ✓
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: "#1a3c5e",
              marginBottom: 8,
            }}
          >
            Опубликовано!
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#888",
              textAlign: "center",
              marginBottom: 30,
              lineHeight: 1.6,
            }}
          >
            Ваша запись появилась в ленте
            <br />и видна вашим друзьям
          </div>
          <button
            onClick={() => navigateTo(screens.feed, "feed")}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: 12,
              border: "none",
              background: "linear-gradient(135deg, #2B579A, #4a90d9)",
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              marginBottom: 10,
              fontFamily: "inherit",
            }}
          >
            На главную
          </button>
        </div>
      </Phone>
    </>
  );

  const renderProfile = () => (
    <>
      <ScreenLabel num="8" name="Профиль" />
      <Phone>
        <Header title="Профиль" />
        <div style={{ flex: 1, padding: 16, paddingBottom: 70 }}>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #2B579A, #4a90d9)",
                margin: "0 auto 10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              Я
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#1a3c5e" }}>
              Иван Иванов
            </div>
            <div style={{ fontSize: 12, color: "#888" }}>ivan@example.by</div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            {[
              ["42", "Записи"],
              ["128", "Друзья"],
              ["5", "Сообщества"],
            ].map(([n, l]) => (
              <div
                key={l}
                style={{
                  flex: 1,
                  background: "#f0f4fa",
                  borderRadius: 12,
                  padding: "12px 8px",
                }}
              >
                <div
                  style={{ fontSize: 18, fontWeight: 800, color: "#2B579A" }}
                >
                  {n}
                </div>
                <div style={{ fontSize: 11, color: "#888" }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}>
            Привет! Живу в Минске. Увлекаюсь фотографией и путешествиями по
            Беларуси.
          </div>
        </div>
        <BottomNav />
      </Phone>
    </>
  );

  const renderMessages = () => {
    const chatList = [
      ["Алексей К.", "Привет! Как дела?", "14:20", "А"],
      ["Марина С.", "Увидимся завтра!", "12:05", "М"],
      ["Книжный клуб", "Новая встреча в субботу", "Вчера", "📚"],
    ];

    return (
      <>
        <ScreenLabel num="9" name="Сообщения" />
        <Phone>
          <Header title="Сообщения" />
          {!selectedChat ? (
            <div style={{ flex: 1, padding: 12, paddingBottom: 70 }}>
              {chatList.map(([name, msg, time, av]) => (
                <div
                  key={name}
                  onClick={() => setSelectedChat(name)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 8px",
                    borderBottom: "1px solid #f0f0f0",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "#2B579A",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: 16,
                      flexShrink: 0,
                    }}
                  >
                    {av}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{ fontWeight: 700, fontSize: 14, color: "#1a3c5e" }}
                    >
                      {name}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#888",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {msg}
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: "#aaa", flexShrink: 0 }}>
                    {time}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <div style={{ flex: 1, padding: 12, overflow: "auto" }}>
                <div
                  style={{
                    marginBottom: 12,
                    textAlign: "center",
                    color: "#999",
                    fontSize: 12,
                  }}
                >
                  Начало чата с {selectedChat}
                </div>
                <div style={{ marginBottom: 12 }}>
                  <div
                    style={{
                      background: "#e8eff8",
                      padding: "10px 12px",
                      borderRadius: 10,
                      maxWidth: "80%",
                      fontSize: 13,
                      color: "#333",
                    }}
                  >
                    Привет! Как дела?
                  </div>
                </div>
                <div style={{ marginBottom: 12, textAlign: "right" }}>
                  <div
                    style={{
                      background: "#2B579A",
                      color: "#fff",
                      padding: "10px 12px",
                      borderRadius: 10,
                      maxWidth: "80%",
                      marginLeft: "auto",
                      fontSize: 13,
                    }}
                  >
                    Хорошо! А ты?
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  padding: "12px",
                  borderTop: "1px solid #e0e4ea",
                }}
              >
                <input
                  placeholder="Сообщение..."
                  style={{
                    flex: 1,
                    padding: "10px 12px",
                    borderRadius: 20,
                    border: "1px solid #d0d7e2",
                    fontSize: 13,
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
                <button
                  onClick={() => setSelectedChat(null)}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 20,
                    border: "none",
                    background: "#2B579A",
                    color: "#fff",
                    cursor: "pointer",
                    fontSize: 12,
                    fontFamily: "inherit",
                  }}
                >
                  ←
                </button>
              </div>
            </div>
          )}
          <BottomNav />
        </Phone>
      </>
    );
  };

  const renderCommunity = () => (
    <>
      <ScreenLabel num="10" name="Сообщества" />
      <Phone>
        <Header title="Сообщества" />
        <div style={{ flex: 1, padding: 12, paddingBottom: 70 }}>
          {[
            ["Фотографы Минска", "1.2K участников", "📷"],
            ["Книжный клуб РБ", "340 участников", "📚"],
            ["IT Беларусь", "5.6K участников", "💻"],
            ["Путешествия по РБ", "890 участников", "🏕️"],
          ].map(([name, members, icon]) => (
            <div
              key={name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 8px",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: "#f0f4fa",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  flexShrink: 0,
                }}
              >
                {icon}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{ fontWeight: 700, fontSize: 14, color: "#1a3c5e" }}
                >
                  {name}
                </div>
                <div style={{ fontSize: 12, color: "#888" }}>{members}</div>
              </div>
              <button
                onClick={() => toggleCommunityJoin(name)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  border: "2px solid #2B579A",
                  background: joinedCommunities[name] ? "#2B579A" : "none",
                  color: joinedCommunities[name] ? "#fff" : "#2B579A",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                {joinedCommunities[name] ? "✓ Член" : "Присоединиться"}
              </button>
            </div>
          ))}
        </div>
        <BottomNav />
      </Phone>
    </>
  );

  const renderSettings = () => (
    <>
      <ScreenLabel num="11" name="Настройки" />
      <Phone>
        <Header title="Настройки" />
        <div style={{ flex: 1, padding: 16, paddingBottom: 70 }}>
          {[
            ["🔒", "Приватность", "Видимость профиля и записей"],
            ["🔔", "Уведомления", "Push и email"],
            ["🌐", "Язык", "Русский"],
            ["🎨", "Оформление", "Светлая тема"],
            ["📱", "Безопасность", "2FA, смена пароля"],
            ["❓", "Помощь", "FAQ и поддержка"],
          ].map(([icon, title, sub]) => (
            <div
              key={title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 4px",
                borderBottom: "1px solid #f0f0f0",
                cursor: "pointer",
              }}
            >
              <span style={{ fontSize: 22 }}>{icon}</span>
              <div style={{ flex: 1 }}>
                <div
                  style={{ fontWeight: 600, fontSize: 14, color: "#1a3c5e" }}
                >
                  {title}
                </div>
                <div style={{ fontSize: 12, color: "#999" }}>{sub}</div>
              </div>
              <span style={{ color: "#ccc", fontSize: 18 }}>›</span>
            </div>
          ))}
        </div>
        <BottomNav />
      </Phone>
    </>
  );

  const renderScreen = () => {
    switch (screen) {
      case screens.login:
        return renderLogin();
      case screens.register:
        return renderRegister();
      case screens.feed:
        return renderFeed();
      case screens.createPost:
        return renderCreatePost();
      case screens.uploadMedia:
        return renderUploadMedia();
      case screens.preview:
        return renderPreview();
      case screens.success:
        return renderSuccess();
      case screens.profile:
        return renderProfile();
      case screens.messages:
        return renderMessages();
      case screens.community:
        return renderCommunity();
      case screens.settings:
        return renderSettings();
      default:
        return renderLogin();
    }
  };

  const allScreens = [
    [screens.login, "1. Авторизация"],
    [screens.register, "2. Регистрация"],
    [screens.feed, "3. Лента"],
    [screens.createPost, "4. Создание записи"],
    [screens.uploadMedia, "5. Загрузка медиа"],
    [screens.preview, "6. Предпросмотр"],
    [screens.success, "7. Успех"],
    [screens.profile, "8. Профиль"],
    [screens.messages, "9. Сообщения"],
    [screens.community, "10. Сообщества"],
    [screens.settings, "11. Настройки"],
  ];

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', -apple-system, sans-serif",
        minHeight: "100vh",
        background: "#f0f2f5",
      }}
    >
      <div style={{ textAlign: "center", padding: "20px 16px 10px" }}>
        <h1
          style={{ margin: 0, fontSize: 22, color: "#1a3c5e", fontWeight: 800 }}
        >
          Прототип: Социальный сервис (Вариант 9)
        </h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#888" }}>
          Screenflow + Wireframe + Интерактивный прототип
        </p>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 6,
          padding: "0 16px 16px",
        }}
      >
        {allScreens.map(([s, label]) => (
          <button
            key={s}
            onClick={() => {
              setHistory([]);
              setScreen(s);
              if (
                [
                  "feed",
                  "messages",
                  "community",
                  "profile",
                  "settings",
                ].includes(s)
              )
                setActiveNav(s);
            }}
            style={{
              padding: "7px 14px",
              borderRadius: 8,
              border: screen === s ? "2px solid #2B579A" : "2px solid #d0d7e2",
              background: screen === s ? "#2B579A" : "#fff",
              color: screen === s ? "#fff" : "#666",
              fontSize: 12,
              fontWeight: screen === s ? 700 : 400,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "0 16px 40px",
        }}
      >
        {renderScreen()}
      </div>
    </div>
  );
}

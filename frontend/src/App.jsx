
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BookOpen, PenSquare, Search, LogOut, Plus,
  Edit3, Trash2, X, ArrowLeft, User, Clock
} from 'lucide-react';
import './App.css';

const API = 'http://localhost:5000/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('blog-token') || '');
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('blog-user') || 'null')
  );

  const [page, setPage] = useState('home');
  const [authMode, setAuthMode] = useState('login');
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [image, setImage] = useState('');

  const authHeaders = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const loadBlogs = async () => {
    try {
      const response = await axios.get(`${API}/blogs`);
      setBlogs(response.data);
    } catch (error) {
      setMessage('Unable to load blogs. Please try again.');
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const endpoint = authMode === 'login' ? 'login' : 'register';

      const data = authMode === 'login'
        ? { email, password }
        : { name, email, password };

      const response = await axios.post(`${API}/auth/${endpoint}`, data);

      if (authMode === 'register') {
        setMessage('Account created! Please log in.');
        setAuthMode('login');
        setPassword('');
      } else {
        const { token: newToken, user: newUser } = response.data;

        localStorage.setItem('blog-token', newToken);
        localStorage.setItem('blog-user', JSON.stringify(newUser));

        setToken(newToken);
        setUser(newUser);
        setPage('home');
        setMessage('');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('blog-token');
    localStorage.removeItem('blog-user');
    setToken('');
    setUser(null);
    setSelectedBlog(null);
    setPage('home');
    setMessage('');
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setCategory('General');
    setImage('');
    setEditingId(null);
  };

  const openEditor = (blog = null) => {
    if (blog) {
      setEditingId(blog._id);
      setTitle(blog.title);
      setContent(blog.content);
      setCategory(blog.category || 'General');
      setImage(blog.image || '');
    } else {
      resetForm();
    }

    setSelectedBlog(null);
    setPage('editor');
    setMessage('');
  };

  const saveBlog = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const data = { title, content, category, image };

      if (editingId) {
        await axios.put(
          `${API}/blogs/${editingId}`,
          data,
          authHeaders
        );
      } else {
        await axios.post(`${API}/blogs`, data, authHeaders);
      }

      resetForm();
      await loadBlogs();
      setPage('home');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to save blog.');
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) {
      return;
    }

    try {
      await axios.delete(`${API}/blogs/${id}`, authHeaders);
      setSelectedBlog(null);
      await loadBlogs();
      setMessage('Blog deleted successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to delete blog.');
    }
  };

  const filteredBlogs = blogs.filter(blog =>
    `${blog.title} ${blog.content} ${blog.category} ${blog.author?.name || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const isOwner = (blog) =>
    user && blog.author?._id === user.id;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

  if (!token || !user) {
    return (
      <div className="auth-page">
        <div className="auth-decoration decoration-one"></div>
        <div className="auth-decoration decoration-two"></div>

        <div className="auth-card">
          <div className="brand-mark">
            <BookOpen size={28} />
          </div>

          <h1>Ink & Ideas</h1>
          <p className="auth-subtitle">
            A little space for your big ideas.
          </p>

          <div className="auth-tabs">
            <button
              className={authMode === 'login' ? 'active' : ''}
              onClick={() => {
                setAuthMode('login');
                setMessage('');
              }}
            >
              Login
            </button>

            <button
              className={authMode === 'register' ? 'active' : ''}
              onClick={() => {
                setAuthMode('register');
                setMessage('');
              }}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleAuth}>
            {authMode === 'register' && (
              <label>
                Full Name
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </label>
            )}

            <label>
              Email Address
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={e => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </label>

            {message && <p className="message">{message}</p>}

            <button className="primary-button full-button" disabled={loading}>
              {loading
                ? 'Please wait...'
                : authMode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
            </button>
          </form>

          <p className="auth-footer">
            Your thoughts deserve a place to live.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="nav-brand">
          <div className="brand-mark small">
            <BookOpen size={21} />
          </div>
          <span>Ink & Ideas</span>
        </div>

        <div className="nav-actions">
          <span className="welcome-user">
            Hello, {user.name}
          </span>
          <button className="logout-button" onClick={logout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <main className="main-content">
        {page === 'home' && (
          <>
            <section className="hero-section">
              <div>
                <p className="eyebrow">YOUR CREATIVE CORNER</p>
                <h1>Stories worth <span>sharing.</span></h1>
                <p className="hero-description">
                  Explore ideas, share your thoughts and let your
                  words find their audience.
                </p>

                <button
                  className="primary-button"
                  onClick={() => openEditor()}
                >
                  <Plus size={18} />
                  Write a Story
                </button>
              </div>

              <div className="hero-illustration">
                <BookOpen size={100} strokeWidth={1} />
                <span>Write your world.</span>
              </div>
            </section>

            <section className="blog-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">THE COMMUNITY</p>
                  <h2>Latest Stories</h2>
                </div>

                <div className="search-box">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Search stories..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>
              </div>

              {message && <p className="message">{message}</p>}

              {filteredBlogs.length === 0 ? (
                <div className="empty-state">
                  <BookOpen size={42} />
                  <h3>No stories found</h3>
                  <p>Be the first to share something wonderful.</p>
                </div>
              ) : (
                <div className="blog-grid">
                  {filteredBlogs.map(blog => (
                    <article className="blog-card" key={blog._id}>
                      {blog.image && (
                        <img
                          className="blog-image"
                          src={blog.image}
                          alt={blog.title}
                          onError={e => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      )}

                      <div className="blog-card-body">
                        <span className="category-tag">
                          {blog.category || 'General'}
                        </span>

                        <h3>{blog.title}</h3>

                        <p className="blog-excerpt">
                          {blog.content.slice(0, 150)}
                          {blog.content.length > 150 ? '...' : ''}
                        </p>

                        <div className="blog-meta">
                          <span>
                            <User size={14} />
                            {blog.author?.name || 'Unknown'}
                          </span>
                          <span>
                            <Clock size={14} />
                            {formatDate(blog.createdAt)}
                          </span>
                        </div>

                        <div className="card-actions">
                          <button
                            className="read-button"
                            onClick={() => {
                              setSelectedBlog(blog);
                              setPage('detail');
                            }}
                          >
                            Read Story →
                          </button>

                          {isOwner(blog) && (
                            <div className="owner-actions">
                              <button
                                title="Edit"
                                onClick={() => openEditor(blog)}
                              >
                                <Edit3 size={16} />
                              </button>

                              <button
                                title="Delete"
                                onClick={() => deleteBlog(blog._id)}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {page === 'editor' && (
          <section className="editor-section">
            <button className="back-button" onClick={() => {
              resetForm();
              setPage('home');
            }}>
              <ArrowLeft size={17} /> Back to stories
            </button>

            <div className="editor-card">
              <p className="eyebrow">YOUR NEXT MASTERPIECE</p>
              <h2>{editingId ? 'Edit your story' : 'Write a new story'}</h2>

              <form onSubmit={saveBlog}>
                <label>
                  Blog Title
                  <input
                    type="text"
                    placeholder="Give your story a title..."
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                  />
                </label>

                <label>
                  Category
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                  >
                    <option>General</option>
                    <option>Technology</option>
                    <option>Lifestyle</option>
                    <option>Education</option>
                    <option>Travel</option>
                    <option>Personal</option>
                    <option>Creativity</option>
                  </select>
                </label>

                <label>
                  Cover Image URL (optional)
                  <input
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={image}
                    onChange={e => setImage(e.target.value)}
                  />
                </label>

                <label>
                  Your Story
                  <textarea
                    rows="12"
                    placeholder="Start writing your thoughts here..."
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    required
                  />
                </label>

                {message && <p className="message">{message}</p>}

                <button className="primary-button" disabled={loading}>
                  <PenSquare size={17} />
                  {loading
                    ? 'Saving...'
                    : editingId
                      ? 'Update Story'
                      : 'Publish Story'}
                </button>
              </form>
            </div>
          </section>
        )}

        {page === 'detail' && selectedBlog && (
          <section className="detail-section">
            <button
              className="back-button"
              onClick={() => setPage('home')}
            >
              <ArrowLeft size={17} /> Back to stories
            </button>

            <article className="detail-card">
              {selectedBlog.image && (
                <img
                  className="detail-image"
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                />
              )}

              <span className="category-tag">
                {selectedBlog.category || 'General'}
              </span>

              <h1>{selectedBlog.title}</h1>

              <div className="detail-meta">
                <span><User size={16} /> {selectedBlog.author?.name}</span>
                <span><Clock size={16} /> {formatDate(selectedBlog.createdAt)}</span>
              </div>

              <div className="detail-content">
                {selectedBlog.content}
              </div>

              {isOwner(selectedBlog) && (
                <div className="detail-actions">
                  <button
                    className="primary-button"
                    onClick={() => openEditor(selectedBlog)}
                  >
                    <Edit3 size={17} /> Edit Story
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => deleteBlog(selectedBlog._id)}
                  >
                    <Trash2 size={17} /> Delete Story
                  </button>
                </div>
              )}
            </article>
          </section>
        )}
      </main>

      <footer className="footer">
        <BookOpen size={18} />
        <span>Ink & Ideas — Every story begins with a thought.</span>
      </footer>
    </div>
  );
}

export default App;

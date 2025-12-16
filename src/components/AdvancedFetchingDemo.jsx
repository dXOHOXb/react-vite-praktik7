// File: AdvancedFetchingDemo.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Import Axios

const AdvancedFetchingDemo = () => {
  // State untuk data users dan selected user ID
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  
  // State untuk data posts user yang dipilih
  const [userPosts, setUserPosts] = useState([]);
  
  // State untuk loading (dibuat objek karena ada 2 fetch)
  const [loading, setLoading] = useState({
    users: true,
    posts: false,
  });
  
  // State untuk error dan search
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Fetch semua users menggunakan Axios (Run once on mount)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(prev => ({ ...prev, users: true }));
        setError(null);

        console.log('Fetching users...');
        
        // Axios otomatis handle JSON parsing dan error status
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');

        console.log('Users berhasil diambil:', response.data);
        setUsers(response.data);

      } catch (err) {
        console.error('Error fetching users:', err);
        setError(`Gagal mengambil data users: ${err.message}`);
      } finally {
        setLoading(prev => ({ ...prev, users: false }));
      }
    };

    fetchUsers();
  }, []); // Empty dependency array - run sekali saat mount

  // 2. Fetch posts berdasarkan user ID (Dependent fetching)
  useEffect(() => {
    // Jika tidak ada user yang dipilih, hentikan fetching posts
    if (!selectedUserId) {
      setUserPosts([]);
      return;
    }

    const fetchUserPosts = async () => {
      try {
        setLoading(prev => ({ ...prev, posts: true }));
        setError(null);

        console.log(`Fetching posts untuk user ${selectedUserId}...`);

        // Menggunakan Axios dengan error handling built-in
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}`
        );

        console.log('Posts berhasil diambil:', response.data);
        setUserPosts(response.data);
      } catch (err) {
        console.error('Error fetching posts:', err);
        setError(`Gagal mengambil posts: ${err.message}`);
      } finally {
        setLoading(prev => ({ ...prev, posts: false }));
      }
    };

    fetchUserPosts();
    // Dependency: re-fetch ketika selectedUserId berubah
  }, [selectedUserId]);

  // 3. Filter users berdasarkan search term (Local processing)
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 4. Reset selection and search
  const resetSelection = () => {
    setSelectedUserId('');
    setUserPosts([]);
    setSearchTerm('');
  };

  // 5. Render
  const selectedUser = users.find(u => u.id.toString() === selectedUserId);

  return (
    <div className="advanced-fetching-demo">
      <h2>Advanced Data Fetching Demo</h2>
      <p>Dependent fetching, search, dan optimisasi dengan Axios</p>

      {/* Search Box */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Cari user berdasarkan nama atau email..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button onClick={resetSelection} className="btn btn-secondary">
          Reset
        </button>
      </div>

      {/* Main Grid: Users List & User Posts */}
      <div className="fetching-main-grid">
        
        {/* Users List */}
        <div className="users-section">
          <h3>Daftar Users</h3>
          {loading.users ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Memuat daftar users...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <p>{error}</p>
            </div>
          ) : (
            <div className="users-grid">
              {filteredUsers.map(user => (
                <div
                  key={user.id}
                  className={`user-card ${selectedUserId === user.id.toString() ? 'active' : ''}`}
                  onClick={() => setSelectedUserId(user.id.toString())}
                >
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                  <p>{user.company.name}</p>
                  <p>{user.website}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User Posts */}
        <div className="posts-section">
          <h3>
            Posts dari User ({selectedUser ? selectedUser.name : 'Pilih User'})
            {loading.posts && <span className="loading-badge">Loading...</span>}
          </h3>
          
          {selectedUserId && (
            loading.posts ? (
              <div className="loading-state small-loading">
                <div className="spinner"></div>
                <p>Memuat posts...</p>
              </div>
            ) : error ? (
              <div className="error-state small-error">
                <p>{error}</p>
              </div>
            ) : userPosts.length === 0 ? (
              <div className="empty-state">
                <p>User ini belum membuat posts</p>
              </div>
            ) : (
              <div className="posts-list">
                {userPosts.map(post => (
                  <div key={post.id} className="post-item">
                    <h4>{post.title}</h4>
                    <p>{post.body}</p>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
      
      {/* Statistics */}
      <div className="stats-section">
        <h4>Statistics:</h4>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">{users.length}</span>
            <span className="stat-label">Total Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{filteredUsers.length}</span>
            <span className="stat-label">Filtered Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{userPosts.length}</span>
            <span className="stat-label">User Posts</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{selectedUserId ? 'Ya' : 'Tidak'}</span>
            <span className="stat-label">User Selected?</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFetchingDemo;
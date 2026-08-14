import React, { useState } from 'react';

export default function TableData({ posts, users, onEdit, onDelete }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editPostId, setEditPostId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [editUserId, setEditUserId] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterUserId, setFilterUserId] = useState('');

  const handleEditClick = (postId, title, body, userId) => {
    setIsEditOpen(true);
    setEditPostId(postId);
    setEditTitle(title);
    setEditBody(body);
    setEditUserId(userId);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const selectedUserId = e.target.elements.user.value; 
    const updatedPost = {
      id: editPostId,
      title: editTitle,
      body: editBody,
      userId: parseInt(selectedUserId, 10),
    };
    onEdit(updatedPost);
    setIsEditOpen(false);
  };

  const handleDeleteClick = (postId) => {
    onDelete(postId);
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearchTerm = post.title.includes(searchTerm) || post.body.includes(searchTerm);
    const matchesUser = filterUserId ? post.userId === parseInt(filterUserId, 10) : true;
    return matchesSearchTerm && matchesUser;
  });

  const userIdsInPosts = new Set(posts.map(post => post.userId));
  const filteredUsers = users.filter(user => userIdsInPosts.has(user.id));

  return (
    <div>
      <div className="filter-container">
        <input
          type="text"
          placeholder="Search by title or body"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={filterUserId} onChange={(e) => setFilterUserId(e.target.value)}>
          <option value="">Filter by user</option>
          {filteredUsers.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>User</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredPosts.map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>{users.find((user) => user.id === post.userId)?.name || "No User Found"}</td>
              <td>
                <button onClick={() => handleEditClick(post.id, post.title, post.body, post.userId)} className='edit-btn'>Edit</button>
                <button onClick={() => handleDeleteClick(post.id)} className='delete-btn'>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isEditOpen && (
        <div className="edit-modal">
          <h2>Edit Post</h2>
          <form onSubmit={handleEditSubmit}>
            <label>
              <span>Edit Title:</span>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                required
              />
            </label>
            <label>
            <span>Edit Body:</span>     
              <textarea
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
                required
              />
            </label>
            <label>
            <span>Edit User:</span>     
              <select value={editUserId} onChange={(e) => setEditUserId(e.target.value)}>
                <option value="">Select a user</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </label>
            <button className='save-btn' type="submit">Save Changes</button>
            <button className="cancel-btn" onClick={() => setIsEditOpen(false)}>Cancel</button>
          </form>
        </div>
      )}
    </div>
  );
}

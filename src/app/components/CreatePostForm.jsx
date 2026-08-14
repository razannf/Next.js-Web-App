"use client";

import { useState, useEffect } from "react";

export default function CreatePostForm({ onCreate, editPostId}) {
  const [users, setUsers] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState(null); 
  const handleUserChange = (e) => {
    setUserId(parseInt(e.target.value, 10));
  };
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsers(data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate({
      title,
      body,
      userId: parseInt(userId, 10),
    });
   
    setTitle("");
    setBody("");
    setUserId("");
  };

  const handleEditSubmit = (e) =>{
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
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <label>
          <span>Enter a Title:</span>
          <input
            required
            type="text"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
        </label>

        <label>
          <span>Enter a Body:</span>
          <textarea
            required
            onChange={(e) => setBody(e.target.value)}
            value={body}
          />
        </label>

        <label>
          <span>Select a User:</span>
          <select value={userId} onChange={handleUserChange}>
          <option value="">Select a user</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
        </label>

        <button type="submit" className="submit-btn">
          Create Post
        </button>
      </form>
    </div>
  );
}
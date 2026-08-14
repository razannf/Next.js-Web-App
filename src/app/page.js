"use client";

import { useState, useEffect } from "react";
import CreatePostForm from "./components/CreatePostForm";
import TableData from "./components/TableData";
import "./globals.css"

export default function CreatePostPage() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [nextId, setNextId] = useState(1);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsers(data));
  }, []);

  const handleCreate = (post) => {
    setPosts([...posts, { ...post, id: nextId }]);
    setNextId(nextId + 1);
  };

  const handleEdit = (updatedPost) => {
    setPosts(posts.map(post => post.id === updatedPost.id ? updatedPost : post));
  };

  const handleDelete = (postId) => {
    setPosts(posts.filter(post => post.id !== postId));
  };

  return (
    <main>
      <h2 className="title">Add a New Post</h2>
      <CreatePostForm onCreate={handleCreate} />
      <TableData posts={posts} users={users} onEdit={handleEdit} onDelete={handleDelete} />
    </main>
  );
}

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';

const blogs = [
  { id: 1, title: 'React Basics', content: 'Learn about JSX, components, and props.' },
  { id: 2, title: 'Using useState', content: 'Manage state effectively in React.' },
  { id: 3, title: 'React Router Intro', content: 'Create multiple pages in your app.' },
];

function BlogList() {
  return (
    <div>
      <h1>Blog List</h1>
      {blogs.map(blog => (
        <div key={blog.id}>
          <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
        </div>
      ))}
    </div>
  );
}

function BlogDetail() {
  const { id } = useParams();
  const blog = blogs.find(b => b.id.toString() === id);
  return (
    <div>
      <h2>{blog?.title}</h2>
      <p>{blog?.content}</p>
      <Link to="/">Back</Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </Router>
  );
}

export default App;

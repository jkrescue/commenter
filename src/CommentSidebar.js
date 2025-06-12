import React from "react";

export default function CommentSidebar({ comments, activeId, onJump }) {
  return (
    <div className="sidebar">
      <h4>评论列表</h4>
      {comments.map(c => (
        <div key={c.id}
          onClick={() => onJump(c.id)}
          style={{
            padding: 6,
            marginBottom: 4,
            border: c.id === activeId ? '2px solid #2196F3' : '1px solid #ccc',
            background: c.id === activeId ? '#e3f2fd' : '#fff',
            cursor: 'pointer'
          }}>
          <strong style={{ color: c.stroke }}>{c.shape.type}</strong> | {c.author}<br />
          <small>{new Date(c.createdAt).toLocaleString()}</small><br />
          {c.text}
        </div>
      ))}
    </div>
  );
}

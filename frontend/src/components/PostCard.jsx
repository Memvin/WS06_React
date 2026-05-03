import { Link } from 'react-router-dom'

function PostCard({ post }) {
  const content = post.content || ''

  const date = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString('fi-FI', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'No date'

  return (
    <article className="post-card">
      <div className="post-card-meta">
        <span className="author">{post.author || 'Unknown author'}</span>
        <time>{date}</time>
      </div>

      <h2 className="post-card-title">
        <Link to={`/posts/${post._id}`}>{post.title || 'Untitled post'}</Link>
      </h2>

      <p className="post-card-excerpt">
        {content.slice(0, 160)}{content.length > 160 && '…'}
      </p>

      <Link to={`/posts/${post._id}`} className="read-more">Read more →</Link>
    </article>
  )
}

export default PostCard
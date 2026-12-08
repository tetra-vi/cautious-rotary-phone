import { Link } from "react-router";
import { formatDate, type PostMeta } from "../lib/posts";
import { getAuthor } from "../authors";

export function PostCard({ post, headingLevel = 3 }: { post: PostMeta; headingLevel?: 2 | 3 }) {
  const a = getAuthor(post.author);
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link to={`/insights/${post.slug}`} className="glass card post">
      <figure>
        <img src={post.cover} alt="" loading="lazy" />
      </figure>
      <div className="body">
        <span className="post-cat">{post.category}</span>
        <H>{post.title}</H>
        <p>{post.excerpt}</p>
        <div className="post-foot">
          {a && <img src={a.avatar} alt="" width={28} height={28} />}
          <span className="post-by">{a ? a.name : "Tetra VI Team"}</span>
          <span className="post-meta">
            {formatDate(post.date)} · {post.readMinutes} min
          </span>
        </div>
      </div>
    </Link>
  );
}

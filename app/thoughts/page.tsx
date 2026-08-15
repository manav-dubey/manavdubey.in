import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Thoughts"
};

export default function ThoughtsPage() {
  const posts = getAllPosts();

  return (
    <main className="page">
      <div className="eyebrow">Writing</div>
      <h1>Thoughts</h1>
      <p className="page-intro">
        Things I&apos;ve been thinking about, learning, questioning, or simply
        trying to understand.
      </p>

      <div className="post-list">
        {posts.map((post) => (
          <Link className="post-card" href={`/thoughts/${post.slug}`} key={post.slug}>
            <div className="post-date">{post.date}</div>
            <div>
              <div className="post-title">{post.title}</div>
              <div className="post-excerpt">{post.excerpt}</div>
            </div>
            <div className="arrow">↗</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
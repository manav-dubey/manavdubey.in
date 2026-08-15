import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <main>
      <section className="hero">
        <div className="eyebrow">A personal space on the internet</div>
        <h1>Thoughts, lessons, and things I&apos;ve learned along the way.</h1>
        <p>
          I&apos;m Manav. This is not a portfolio or a business. It&apos;s simply
          a place where I keep a few things I don&apos;t want to forget.
        </p>
      </section>

      <section>
        <div className="section-heading">
          <span>Recent thoughts</span>
          <Link href="/thoughts">View all</Link>
        </div>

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
      </section>
    </main>
  );
}
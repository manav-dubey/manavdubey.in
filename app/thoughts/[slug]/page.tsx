import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { MDXRemote } from "next-mdx-remote/rsc";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function ThoughtPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <main className="page">
      <div className="article-meta">
        {post.date} · {post.category}
      </div>
      <h1>{post.title}</h1>
      <p className="page-intro">{post.excerpt}</p>

      <article className="prose">
        <MDXRemote source={post.content} />
      </article>

      <Link className="back" href="/thoughts">
        ← All thoughts
      </Link>
    </main>
  );
}
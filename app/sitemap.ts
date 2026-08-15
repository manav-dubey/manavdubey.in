import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  return [
    {
      url: "https://manavdubey.in",
      lastModified: new Date()
    },
    {
      url: "https://manavdubey.in/about",
      lastModified: new Date()
    },
    {
      url: "https://manavdubey.in/thoughts",
      lastModified: new Date()
    },
    ...posts.map((post) => ({
      url: `https://manavdubey.in/thoughts/${post.slug}`,
      lastModified: new Date(post.date)
    }))
  ];
}
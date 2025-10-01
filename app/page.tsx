import Image from "next/image";
import styles from "./page.module.css";


import { getPostsPaginated } from "../lib/wordpress";

import { PostCard } from "./components/posts/post-card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Posts",
  description: "Browse all our blog posts",
};

export const dynamic = "auto";
export const revalidate = 600;



export default async function Home({
  searchParams,
}: {
    searchParams: Promise<{
    page?: string;
  }>;
}) {

  const params = await searchParams;
  const { page: pageParam } = params;

  // Pagination
  const page = pageParam ? parseInt(pageParam, 10) : 1;
  const postsPerPage = 9;

  // Fetch all posts paginated
  const postsResponse = await getPostsPaginated(page, postsPerPage, {});
  const { data: posts, headers } = postsResponse;
  const { total } = headers;


  return (
    <div>
      <div>
        <div className="space-y-8">
          <div>
            <h2>All Posts</h2>
            <p className="text-muted-foreground">
              {total} {total === 1 ? "post" : "posts"} found
            </p>
          </div>

          {posts.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="h-24 w-full border rounded-lg bg-accent/25 flex items-center justify-center">
              <p>No posts found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

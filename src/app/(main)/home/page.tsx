"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { fetchHomeData } from "../utils/homeApi";
import PostCard from "../component/PostCard";

export default function Home() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Don't use useState for page
  const pageRef = useRef(1);

  // Prevent multiple requests
  const isFetching = useRef(false);

  const observer = useRef<IntersectionObserver | null>(null);

  const loadPosts = useCallback(async () => {
    if (isFetching.current || !hasMore) {
        return;
    }

    isFetching.current = true;
    setLoading(true);

    try {
      console.log("Fetching Page :", pageRef.current);

      const response = await fetchHomeData(pageRef.current, 5);

      if (response?.success) {
        const newPosts = response.data.data;

        // Remove duplicate posts
        setPosts((prev) => {
          const merged = [...prev, ...newPosts];

          return merged.filter(
            (post, index, self) =>
              index === self.findIndex((p) => p._id === post._id)
          );
        });

        const pagination = response.data.pagination;

        if (pageRef.current >= pagination.totalPage) {
          setHasMore(false);
        } else {
          pageRef.current += 1;
        }
      }
    } catch (err) {
      console.log(err);
    }

    isFetching.current = false;
    setLoading(false);
  }, [hasMore]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const lastPostRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore) {
            loadPosts();
          }
        },
        {
          threshold: 0.5,
        }
      );

      if (node) observer.current.observe(node);
    },
    [loading, hasMore, loadPosts]
  );

  return (
    <div className="max-w-xl mx-auto py-6 space-y-6">
      {posts.map((post, index) => {
        if (index === posts.length - 1) {
          return (
            <div key={post._id} ref={lastPostRef}>
              <PostCard post={post} />
            </div>
          );
        }

        return <PostCard key={post._id} post={post} />;
      })}

      {loading && (
        <div className="text-center py-5">
          Loading...
        </div>
      )}

      {!hasMore && (
        <div className="text-center py-5 text-gray-500">
          No more posts
        </div>
      )}
    </div>
  );
}
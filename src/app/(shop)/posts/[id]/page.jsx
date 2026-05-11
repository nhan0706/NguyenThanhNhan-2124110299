"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getPostById, getPostsByTopic } from "@/services/postService";
import Loading from "@/components/common/Loading";
import PostCard from "@/components/shop/PostCard";

export default function PostDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPostDetail = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Lấy chi tiết bài viết
        const res = await getPostById(id);
        const postData = res?.data || res;

        if (!postData) {
          setError("Không tìm thấy bài viết");
          return;
        }

        setPost(postData);

        // 2. Lấy bài viết liên quan (cùng topic)
        if (postData.topic_id) {
          try {
            const relatedRes = await getPostsByTopic(postData.topic_id, { limit: 3 });
            const relatedData = relatedRes?.data || relatedRes || [];
            // Lọc bỏ bài viết hiện tại khỏi danh sách liên quan
            const filteredRelated = (Array.isArray(relatedData) ? relatedData : (relatedData.data || []))
              .filter(p => (p.post_id || p.id) != id)
              .slice(0, 3);
            setRelatedPosts(filteredRelated);
          } catch (err) {
            console.error("Lỗi khi tải bài viết liên quan:", err);
          }
        }
      } catch (err) {
        console.error("Lỗi khi tải chi tiết bài viết:", err);
        setError("Có lỗi xảy ra khi tải bài viết. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPostDetail();
    }
  }, [id]);

  if (loading) return <Loading />;

  if (error || !post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{error || "Bài viết không tồn tại"}</h2>
        <button
          onClick={() => router.push("/posts")}
          className="px-6 py-2 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition"
        >
          Quay lại danh sách bài viết
        </button>
      </div>
    );
  }

  const title = post.title || post.post_title;
  const content = post.content || post.post_content;
  const createdAt = post.created_at || post.date;
  const topicName = post.topic_name || "Kiến thức";

  return (
    <article className="min-h-screen bg-rose-50/30 pb-20 pt-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header Section (Simple & Elegant) */}
        <div className="text-center mb-12">
          <span className="inline-block bg-pink-600 text-white text-sm font-bold px-4 py-1 rounded-full mb-4">
            {topicName}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-rose-950 mb-6 leading-tight">
            {title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-rose-600/80 font-medium">
            <span className="flex items-center gap-1">
              📅 {createdAt ? new Date(createdAt).toLocaleDateString("vi-VN") : ""}
            </span>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-rose-100">
          {/* Content */}
          <div className="prose prose-lg prose-rose max-w-none text-gray-700 leading-relaxed">
            {content?.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-6">
                {paragraph}
              </p>
            )) || <p className="italic text-gray-400">Nội dung đang được cập nhật...</p>}
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-rose-100 flex items-center justify-center">
            <Link
              href="/posts"
              className="text-pink-600 font-bold hover:text-pink-700 transition flex items-center gap-2 group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Quay lại danh sách bài viết
            </Link>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <span className="text-pink-500 text-4xl">✨</span> Bài viết liên quan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((rPost) => (
                <PostCard key={rPost.post_id || rPost.id} post={rPost} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

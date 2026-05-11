"use client";
import Link from "next/link";

export default function PostCard({ post }) {
  const truncateText = (text, maxLength) => {
    if (!text) return "";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  // Normalize field names từ API
  const postId = post.post_id || post.id;
  const postTitle = post.post_title || post.title;
  const postContent = post.post_content || post.content || "";
  const topicName = post.topic_name || "";
  const createdAt = post.created_at || post.date;

  return (
    <Link href={`/posts/${postId}`}>
      <div className="group bg-white rounded-2xl border border-gray-100/80 hover:border-rose-200 overflow-hidden transition-all duration-500 hover:shadow-[0_12px_40px_-8px_rgba(225,29,72,0.12)] hover:-translate-y-1 cursor-pointer h-full flex flex-col">
        {/* Icon Header */}
        <div className="bg-gradient-to-br from-rose-50 to-orange-50 h-36 flex items-center justify-center group-hover:from-rose-100 group-hover:to-orange-100 transition-all duration-500 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: 'radial-gradient(circle, rgba(225,29,72,0.06) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}></div>
          <span className="text-5xl group-hover:scale-110 transition-transform duration-500 relative z-10">📄</span>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          {/* Topic Badge */}
          {topicName && (
            <span className="badge-primary w-fit mb-3">
              {topicName}
            </span>
          )}

          {/* Title */}
          <h3 className="text-base font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-rose-600 transition-colors duration-300 leading-snug" style={{ fontFamily: 'var(--font-heading)' }}>
            {postTitle}
          </h3>

          {/* Excerpt */}
          <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1 leading-relaxed">
            {truncateText(postContent, 100)}
          </p>

          {/* Meta info */}
          <div className="flex items-center justify-between text-xs text-gray-300 mt-auto pt-4 border-t border-gray-50">
            <span>{createdAt ? new Date(createdAt).toLocaleDateString("vi-VN") : ""}</span>
            <span className="text-rose-400 font-semibold group-hover:translate-x-1 transition-transform duration-300">
              Đọc tiếp →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

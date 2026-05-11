"use client";
import { useState, useEffect } from "react";
import Pagination from "@/components/common/Pagination";
import TopicFilter from "@/components/shop/TopicFilter";
import PostCard from "@/components/shop/PostCard";
import Loading from "@/components/common/Loading";
import { getPosts, getPostsByTopic } from "@/services/postService";
import { getTopics } from "@/services/topicService";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const postsPerPage = 12;

  // Fetch topics khi component mount
  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const res = await getTopics({ limit: 100 });
        let topicsData = res?.data || res || [];
        
        // Xử lý wrapper object
        if (topicsData && typeof topicsData === "object" && !Array.isArray(topicsData)) {
          topicsData = topicsData.data || [];
        }
        
        setTopics(Array.isArray(topicsData) ? topicsData : []);
      } catch (err) {
        console.error("Lỗi khi tải topics:", err);
        setTopics([]);
      }
    };

    fetchTopics();
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const params = {
          limit: postsPerPage,
          page: currentPage,
        };

        let res;
        if (selectedTopic) {
          // Gọi API với topic_id trực tiếp
          res = await getPostsByTopic(selectedTopic, params);
        } else {
          // Lấy tất cả posts
          res = await getPosts(params);
        }
        
        const postsData = res?.data || res || [];
        
        // Xử lý dữ liệu trả về
        if (Array.isArray(postsData)) {
          setPosts(postsData);
          setTotalPages(1);
        } else if (postsData && typeof postsData === "object") {
          // Nếu là wrapper object
          setPosts(postsData.data || []);
          setTotalPages(postsData.totalPage || 1);
        }
      } catch (err) {
        console.error("Lỗi khi tải bài viết:", err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [selectedTopic, currentPage, topics]);

  const handleTopicSelect = (topicId) => {
    setSelectedTopic(topicId);
    setCurrentPage(1); // Reset về trang 1 khi thay đổi filter
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-warm)] bg-pattern py-10 lg:py-14 px-4">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-10 animate-fade-in-up">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Bài viết & Kiến thức
          </h1>
          <p className="text-sm text-gray-400">
            Khám phá những bài viết hữu ích về chăm sóc hoa, xu hướng hoa tươi và mẹo hay
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Sidebar - Topic Filter */}
          <div className="lg:col-span-1 animate-slide-in-left">
            <TopicFilter 
              topics={topics}
              selectedTopic={selectedTopic}
              onSelectTopic={handleTopicSelect}
            />
          </div>

          {/* Posts Grid */}
          <div className="lg:col-span-4">
            {loading ? (
              <Loading />
            ) : posts.length > 0 ? (
              <>
                <div className="mb-5">
                  <p className="text-sm text-gray-400">
                    Tìm thấy <span className="text-gray-700 font-semibold">{posts.length}</span> bài viết
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                  {posts.map((post, index) => (
                    <div 
                      key={post.post_id || post.id} 
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      <PostCard post={post} />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100 animate-fade-in-up">
                <div className="w-20 h-20 rounded-2xl bg-gray-50 flex items-center justify-center mb-5">
                  <span className="text-4xl">📭</span>
                </div>
                <p className="text-gray-700 text-lg font-semibold mb-1">Chưa có bài viết</p>
                <p className="text-gray-400 text-sm">Bài viết sẽ được cập nhật sớm</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

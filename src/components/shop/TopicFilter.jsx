"use client";

export default function TopicFilter({ topics, onSelectTopic, selectedTopic }) {
  const handleTopicClick = (topicId) => {
    onSelectTopic(topicId);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-5 lg:p-6 lg:sticky lg:top-28">
      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.15em] mb-3">Chủ đề</h2>
      <div className="flex flex-col gap-1.5">
        {/* "Tất cả" button */}
        <button
          onClick={() => handleTopicClick(null)}
          className={`text-left px-3.5 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm truncate ${
            selectedTopic === null
              ? "bg-gray-900 text-white shadow-md"
              : "text-gray-600 hover:bg-rose-50 hover:text-rose-600"
          }`}
        >
          Tất cả
        </button>

        {/* Topic buttons */}
        {topics && topics.length > 0 ? (
          topics.map((topic) => {
            const topicId = topic.topic_id || topic.id;
            const topicName = topic.topic_name || topic.name;
            
            return (
              <button
                key={topicId}
                onClick={() => handleTopicClick(topicId)}
                className={`text-left px-3.5 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm truncate ${
                  selectedTopic === topicId
                    ? "bg-gray-900 text-white shadow-md"
                    : "text-gray-600 hover:bg-rose-50 hover:text-rose-600"
                }`}
                title={topicName}
              >
                {topicName}
              </button>
            );
          })
        ) : (
          <div className="text-sm text-gray-300 py-2">Chưa có chủ đề nào</div>
        )}
      </div>
    </div>
  );
}

function SidebarOptions({ selectedCategory, setSelectedCategory }) {
  const topics = [
    { name: "History", icon: "🏛️" },
    { name: "Business", icon: "💼" },
    { name: "Psychology", icon: "🧠" },
    { name: "Music", icon: "🎵" },
    { name: "Science", icon: "🔬" },
    { name: "Health", icon: "⚕️" },
    { name: "Technology", icon: "💻" },
  ];

  return (
    <div className="bg-white rounded border border-gray-300">
      {topics.map((topic) => (
        <button
          key={topic.name}
          className={`flex items-center w-full p-2 hover:bg-gray-100 ${selectedCategory === topic.name ? 'bg-gray-200' : ''}`}
          onClick={() => setSelectedCategory(topic.name)}
        >
          <span className="text-xl w-8 text-center">{topic.icon}</span>
          <span className="text-sm text-gray-600">{topic.name}</span>
        </button>
      ))}
      <button
        className={`flex items-center w-full p-2 hover:bg-gray-100 ${selectedCategory === 'All' ? 'bg-gray-200' : ''}`}
        onClick={() => setSelectedCategory('All')}
      >
        <span className="text-xl w-8 text-center">⋯</span>
        <span className="text-sm text-gray-600">Discover Spaces</span>
      </button>
    </div>
  );
}

function App() {
  const categories = ["History", "Business", "Psychology", "Music", "Science", "Health", "Technology"];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState('');

  // Get unique topics for the selected category
  const topics = selectedCategory === 'All' 
    ? [] 
    : [...new Set(
        QUESTIONS
          .filter(q => q.category === selectedCategory)
          .map(q => q.topic)
      )];

  // Filter questions based on selected category and topic
  const filteredQuestions = selectedCategory === 'All'
    ? QUESTIONS
    : QUESTIONS.filter(
        q => q.category === selectedCategory && 
             (selectedTopic ? q.topic === selectedTopic : true)
      );

  return (
    <div className="flex font-sans">
      {/* Sidebar */}
      <div className="w-64 p-4 bg-gray-50 border-r border-gray-200">
        <SidebarOptions 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory} 
        />
      </div>

      {/* Questions Display */}
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-6 pb-4 border-b-2 border-gray-300">
          {selectedCategory === 'All' 
            ? 'All Questions' 
            : `${selectedCategory} ${selectedTopic ? `- ${selectedTopic}` : ''} Questions`}
        </h2>

        {/* Topics Submenu (only for non-All categories) */}
        {selectedCategory !== 'All' && topics.length > 0 && (
          <div className="mb-4 flex space-x-2">
            {topics.map(topic => (
              <button
                key={topic}
                className={`px-3 py-1 rounded ${
                  selectedTopic === topic 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-700'
                }`}
                onClick={() => setSelectedTopic(topic === selectedTopic ? '' : topic)}
              >
                {topic}
              </button>
            ))}
          </div>
        )}

        {/* Questions List */}
        {filteredQuestions.length > 0 ? (
          <div className="space-y-4">
            {filteredQuestions.map(q => (
              <div 
                key={q.id} 
                className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  {selectedCategory === 'All' ? `${q.category} - ${q.topic}` : q.topic}
                </h3>
                <p className="text-gray-600">{q.question}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-10">
            No questions found in this category/topic.
          </div>
        )}
      </div>
    </div>
  );
}

export default SidebarOptions;
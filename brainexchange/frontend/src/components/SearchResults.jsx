import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const SearchResults = () => {
  const [questions, setQuestions] = useState([]);
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get("query");

  useEffect(() => {
    const fetchResults = async () => {
      const response = await fetch(`/api/search?query=${searchQuery}`);
      const data = await response.json();
      setQuestions(data);
    };

    if (searchQuery) {
      fetchResults();
    }
  }, [searchQuery]);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold">Search Results for "{searchQuery}"</h2>
      <ul>
        {questions.length > 0 ? (
          questions.map((q) => (
            <li key={q._id} className="border-b py-2">{q.title}</li>
          ))
        ) : (
          <p>No results found.</p>
        )}
      </ul>
    </div>
  );
};

export default SearchResults;

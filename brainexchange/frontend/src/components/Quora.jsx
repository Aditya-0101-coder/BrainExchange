import React, { useState, useEffect } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import axios from 'axios';
import Post from './Post';
import QBox from './QBox';
import { useSelector } from "react-redux";
import { selectUser } from "../feature/userSlice";
import RainingLetters from "./ui/RainingLetters"; 

const Quora = ({ user, setFilteredQuestions, filteredQuestions }) => {
  const [questions, setQuestions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/questions");
        setQuestions(res.data);
      } catch (error) {
        console.error("Error fetching questions:", error);
      }
    };

    fetchQuestions();
  }, []);

  // Determine which questions to display: filtered or all
  const questionsToDisplay = filteredQuestions.length > 0 ? filteredQuestions : questions;
  const QBoxContent = <QBox />

  return (
    <div className="relative min-h-screen">
      {/* Raining Letters background */}
      <div className="fixed top-0 left-0 w-full h-full z-0">
        <RainingLetters />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <Header
          setFilteredQuestions={setFilteredQuestions}
          QBoxContent={QBoxContent}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="flex justify-center py-8">
          <div className="flex gap-60 px-4 max-w-7xl w-full">
            {/* Sidebar */}
            <div className="w-[160px] hidden md:block shrink-0">
              <Sidebar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </div>

            {/* Posts */}
            <div className="max-w-[900px] bg-[#f1f2f2]">
              {/* Reverse the order of posts */}
              {questionsToDisplay.slice().reverse().map((question) => (
                <Post key={question._id} post={question} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quora;

import React from "react";
import { useNavigate } from "react-router-dom";

const topics = [
  "Array", "String", "Linked-List", "Stack", "Queue",
  "Binary Search", "Recursion", "BackTracking",
  "Binary Tree", "Graph", "Sliding Window", "Dynamic Programming"
];

const Topic = () => {
  const navigate = useNavigate();

  return (
    <div className="p-40 bg-[url('../src/assets/gridBackground.png')] bg-no-repeat bg-cover bg-center">
      <div className="flex flex-col gap-2 p-8 sm:flex-row sm:gap-6 sm:py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ...">
        {topics.map((topic) => (
          <div
            key={topic}
            className="space-y-2 text-center sm:text-left bg-white border border-black p-10 rounded-[4%] hover:bg-purple-100 hover:border-black transition duration-300"
          >
            <div className="space-y-1">
              <p className="text-lg font-semibold text-black">{topic}</p>
              <p className="font-medium text-gray-500">TopicWise</p>
            </div>
            <button
              onClick={() => navigate(`/topic-questions/${topic}`)}
              className="border border-purple-200 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 rounded-full w-48 h-8"
            >
              Questions
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Topic;
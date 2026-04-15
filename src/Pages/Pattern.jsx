import React from "react";
import { useNavigate } from "react-router-dom";

const patterns = [
  "Traversal",
  "Two Pointers",
  "Rotation",
  "Sliding Window",
  "Hashing",
  "Stack",
  "String Matching",
  "Traversal & Basics",
  "Cycle Detection",
  "Rearrangement",
  "Implementation",
  "Basic Operation",
  "Expression Evaluation",
  "Monotonic Stack",
  "Circular Queue",
  "Deque",
  "BFS",
  "Binary Search Variant",
  "Simple Recursion",
  "Recursion",
  "DFS",
];

const Pattern = () => {
  const navigate = useNavigate();

  return (
    <div className="p-40 bg-[url('../src/assets/gridBackgroundpattern.svg')] bg-no-repeat bg-cover bg-center">
      <div className="flex flex-col gap-2 p-8 sm:flex-row sm:gap-6 sm:py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ...">
        {patterns.map((pattern) => (
          <div
            key={pattern}
            className="space-y-2 text-center sm:text-left bg-white border border-black p-10 rounded-[4%] hover:bg-purple-100 hover:border-black transition duration-300"
          >
            <div className="space-y-1">
              <p className="text-lg font-semibold text-black">{pattern}</p>
              <p className="font-medium text-gray-500">PatternWise</p>
            </div>
            <button
              onClick={() => navigate(`/pattern/${pattern}`)}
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

export default Pattern;
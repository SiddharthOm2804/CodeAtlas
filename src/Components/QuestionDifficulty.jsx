import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Bank } from "../assets/assets";

const diffColor = {
  Easy: "bg-green-100 text-green-600",
  Medium: "bg-orange-100 text-orange-700",
  Hard: "bg-red-100 text-red-600",
};

const QuestionsDifficulty = () => {
  const { level } = useParams();
  const navigate = useNavigate();

  const questions = Bank.filter((q) => q.difficulty === level).sort(
    (a, b) => a.order - b.order
  );

  return (
    <div className="p-20 pt-[120px] bg-[url('../src/assets/QuestionBackground.png')] bg-no-repeat bg-cover bg-center min-h-screen">

      {/* Back Button */}
      <button
        onClick={() => navigate("/difficulty")}
        className="mb-6 text-purple-600 hover:text-purple-800 font-medium"
      >
        ← Back to Difficulty
      </button>

      {/* Header */}
      <h1 className="text-2xl font-bold text-black mb-1">{level}</h1>
      <p className="text-gray-500 mb-6">{questions.length} Questions</p>

      {/* Questions List */}
      {questions.length === 0 ? (
        <p className="text-gray-400">No questions found for this difficulty.</p>
      ) : (
        questions.map((q, i) => (
          <div
            key={`${q.topic}-${q.id}`}
            className="flex items-center justify-between hover:bg-white/50 border border-gray-200 rounded-xl p-4 mb-3 hover:border-purple-300 transition duration-200"
          >
            {/* Number + Title */}
            <div className="flex items-center gap-4">
              <span className="text-gray-400 text-sm w-6">{i + 1}</span>
              <div>
                <span className="font-medium text-gray-800">{q.title}</span>
                <p className="text-xs text-gray-400">{q.topic} • {q.pattern}</p>
              </div>
            </div>

            {/* Difficulty + Links */}
            <div className="flex items-center gap-3">
            <span
                className={`text-xs font-semibold px-3 py-1 rounded-full ${diffColor[q.difficulty]}`}
            >
                {q.difficulty}
            </span>

            {q.links.leetcode && (
                <a
                href={q.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-orange-500 hover:underline"
                >
                LeetCode
                </a>
            )}

            {q.links.gfg && (
                <a
                href={q.links.gfg}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-green-600 hover:underline"
                >
                GFG
                </a>
            )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default QuestionsDifficulty;
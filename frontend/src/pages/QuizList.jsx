import { Link } from "react-router-dom";

export default function QuizList() {
  return (
    <div className="max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Available Quizzes</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="border rounded p-4 shadow">
          <h3 className="text-xl font-semibold">General Knowledge Quiz</h3>
          <p className="text-gray-600 mb-3">
            This quiz contains 15 multiple-choice questions with 4 options each.
          </p>
          <Link className="text-blue-600 underline" to="/take">
            Take Quiz
          </Link>
        </div>
      </div>
    </div>
  );
}

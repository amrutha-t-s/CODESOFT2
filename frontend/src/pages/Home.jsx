import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold mb-4">Online Quiz Maker</h1>
      <p className="text-gray-600 mb-6">
        Create quizzes, take quizzes, and see instant results.
      </p>
      <div className="flex gap-4 flex-wrap justify-center">
        <Link
          className="px-5 py-3 bg-blue-600 text-white rounded-lg"
          to="/create"
        >
          Create Quiz
        </Link>
        <Link
          className="px-5 py-3 bg-green-600 text-white rounded-lg"
          to="/quizzes"
        >
          Take Quiz
        </Link>
      </div>
    </div>
  );
}

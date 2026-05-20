import { useLocation, Link } from "react-router-dom";

export default function Results() {
  const { state } = useLocation();

  if (!state) return <div className="p-4">No results available.</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-4">Quiz Results</h2>
      <p className="text-xl mb-6">
        Score: {state.score} / {state.total}
      </p>

      <div className="space-y-4">
        {state.results.map((r, index) => (
          <div key={index} className="border rounded p-4">
            <p className="font-semibold">
              {index + 1}. {r.question}
            </p>
            <p>Your Answer: {r.selectedAnswer || "Not answered"}</p>
            <p>Correct Answer: {r.correctAnswer}</p>
            <p className={r.isCorrect ? "text-green-600" : "text-red-600"}>
              {r.isCorrect ? "Correct" : "Wrong"}
            </p>
          </div>
        ))}
      </div>

      <Link to="/quizzes" className="inline-block mt-6 text-blue-600 underline">
        Back to quizzes
      </Link>
    </div>
  );
}

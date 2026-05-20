import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CreateQuiz() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], correctAnswer: "" },
  ]);

  const updateQuestion = (index, field, value) => {
    const copy = [...questions];
    copy[index][field] = value;
    setQuestions(copy);
  };

  const updateOption = (qIndex, optIndex, value) => {
    const copy = [...questions];
    copy[qIndex].options[optIndex] = value;
    setQuestions(copy);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: "", options: ["", "", "", ""], correctAnswer: "" },
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/quizzes", { title, description, questions });
    navigate("/quizzes");
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Create Quiz</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          className="w-full border p-3 rounded"
          placeholder="Quiz Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full border p-3 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {questions.map((q, qIndex) => (
          <div key={qIndex} className="border rounded p-4 space-y-3">
            <input
              className="w-full border p-3 rounded"
              placeholder={`Question ${qIndex + 1}`}
              value={q.question}
              onChange={(e) =>
                updateQuestion(qIndex, "question", e.target.value)
              }
            />
            {q.options.map((opt, optIndex) => (
              <input
                key={optIndex}
                className="w-full border p-3 rounded"
                placeholder={`Option ${optIndex + 1}`}
                value={opt}
                onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
              />
            ))}
            <input
              className="w-full border p-3 rounded"
              placeholder="Correct Answer"
              value={q.correctAnswer}
              onChange={(e) =>
                updateQuestion(qIndex, "correctAnswer", e.target.value)
              }
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addQuestion}
          className="px-4 py-2 bg-gray-800 text-white rounded"
        >
          Add Question
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded ml-3"
        >
          Save Quiz
        </button>
      </form>
    </div>
  );
}

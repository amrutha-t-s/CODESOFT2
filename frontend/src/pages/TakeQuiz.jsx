import { useState } from "react";

export default function TakeQuiz() {
  const questions = [
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Power Unit",
        "Central Program Utility",
        "Control Processing User",
      ],
      correctAnswer: "Central Processing Unit",
    },
    {
      question: "Which language is mainly used for styling web pages?",
      options: ["HTML", "Python", "CSS", "C++"],
      correctAnswer: "CSS",
    },
    {
      question: "Which company developed Java?",
      options: ["Microsoft", "Sun Microsystems", "Apple", "Google"],
      correctAnswer: "Sun Microsystems",
    },
    {
      question: "Which data structure works on FIFO?",
      options: ["Stack", "Queue", "Tree", "Graph"],
      correctAnswer: "Queue",
    },
    {
      question: "What is the extension of a JavaScript file?",
      options: [".java", ".js", ".jsx", ".py"],
      correctAnswer: ".js",
    },
    {
      question: "Which HTML tag is used to create a hyperlink?",
      options: ["<p>", "<a>", "<link>", "<h1>"],
      correctAnswer: "<a>",
    },
    {
      question: "Which of the following is a backend framework for JavaScript?",
      options: ["React", "Bootstrap", "Express", "Tailwind"],
      correctAnswer: "Express",
    },
    {
      question: "What does RAM stand for?",
      options: [
        "Read Access Memory",
        "Random Access Memory",
        "Run Access Memory",
        "Ready Access Memory",
      ],
      correctAnswer: "Random Access Memory",
    },
    {
      question: "Which symbol is used for comments in JavaScript single line?",
      options: ["<!-- -->", "#", "//", "/* */"],
      correctAnswer: "//",
    },
    {
      question: "Which database is commonly used with the MERN stack?",
      options: ["MySQL", "MongoDB", "Oracle", "SQLite"],
      correctAnswer: "MongoDB",
    },
    {
      question: "What does URL stand for?",
      options: [
        "Uniform Resource Locator",
        "Universal Resource Link",
        "Uniform Reference Link",
        "Unified Resource Locator",
      ],
      correctAnswer: "Uniform Resource Locator",
    },
    {
      question: "Which operator is used for strict equality in JavaScript?",
      options: ["=", "==", "===", "!="],
      correctAnswer: "===",
    },
    {
      question: "Which tag is used to insert an image in HTML?",
      options: ["<image>", "<img>", "<src>", "<pic>"],
      correctAnswer: "<img>",
    },
    {
      question: "Which device is used to connect different networks together?",
      options: ["Switch", "Hub", "Router", "Monitor"],
      correctAnswer: "Router",
    },
    {
      question: "Which one is an operating system?",
      options: ["Python", "Linux", "MongoDB", "HTML"],
      correctAnswer: "Linux",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (option) => {
    if (selectedAnswers[currentQuestion]) return;

    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion]: option,
    }));

    if (option === questions[currentQuestion].correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion === questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const getOptionStyle = (option) => {
    const selected = selectedAnswers[currentQuestion];
    const correct = questions[currentQuestion].correctAnswer;

    if (!selected) {
      return "bg-white hover:bg-gray-100";
    }

    if (option === correct) {
      return "bg-green-500 text-white";
    }

    if (option === selected && option !== correct) {
      return "bg-red-500 text-white";
    }

    return "bg-gray-100";
  };

  if (showResult) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-3xl">
          <h1 className="text-3xl font-bold text-center mb-4">Quiz Finished</h1>
          <p className="text-center text-xl mb-6">
            Your Marks: <span className="font-bold text-blue-600">{score}</span>{" "}
            / 15
          </p>

          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {questions.map((q, index) => (
              <div key={index} className="border rounded-lg p-4">
                <p className="font-semibold">
                  {index + 1}. {q.question}
                </p>
                <p>
                  Your Answer:{" "}
                  <span
                    className={
                      selectedAnswers[index] === q.correctAnswer
                        ? "text-green-600 font-semibold"
                        : "text-red-600 font-semibold"
                    }
                  >
                    {selectedAnswers[index] || "Not Answered"}
                  </span>
                </p>
                <p>
                  Correct Answer:{" "}
                  <span className="text-green-600 font-semibold">
                    {q.correctAnswer}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-2">General Knowledge Quiz</h1>
        <p className="text-gray-600 mb-6">
          Question {currentQuestion + 1} of 15
        </p>

        <h2 className="text-xl font-semibold mb-6">
          {questions[currentQuestion].question}
        </h2>

        <div className="space-y-3">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionClick(option)}
              className={`w-full border rounded-lg px-4 py-3 text-left transition ${getOptionStyle(option)}`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={handleNext}
            disabled={!selectedAnswers[currentQuestion]}
            className={`px-6 py-2 rounded-lg text-white ${
              selectedAnswers[currentQuestion]
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {currentQuestion === questions.length - 1 ? "Show Result" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
